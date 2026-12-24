import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { DEMO_DATA, type Post, type Resource, type SkillPath } from './demoData';

export interface UserProfile {
  name: string;
  email: string;
}

export interface AccountRecord {
  name: string;
  email: string;
  salt: string;
  passwordHash: string;
}

type LegacyAccount = AccountRecord & { password?: string };

function makeSalt(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function hashPassword(password: string, salt: string): Promise<string> {
  try {
    if (!crypto?.subtle) throw new Error('Web Crypto unavailable');
    const data = new TextEncoder().encode(`${salt}:${password}`);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
  } catch {
    // Non-secure contexts (plain http) lack Web Crypto; fall back to a demo-grade digest.
    let h = 5381;
    const input = `${salt}:${password}`;
    for (let i = 0; i < input.length; i++) h = ((h << 5) + h + input.charCodeAt(i)) >>> 0;
    return `fallback-${h.toString(16)}`;
  }
}

interface PersistedState {
  user: UserProfile | null;
  accounts: AccountRecord[];
  bookmarks: string[];
  savedOpportunities: string[];
  completedTopics: string[];
  completedResources: string[];
  goals: { id: string; text: string; done: boolean }[];
  likedPostIds: string[];
  createdPostIds: Post[];
  demoReplies: Record<string, { author: string; text: string }[]>;
  recentlyAccessed: string[];
}

const STORAGE_KEY = 'openpath-demo-v1';

const DEFAULT_STATE: PersistedState = {
  user: null,
  accounts: [],
  bookmarks: ['r2', 'r7'],
  savedOpportunities: ['o1'],
  completedTopics: ['What is a program?', 'Variables & types', 'Conditionals'],
  completedResources: [],
  goals: [
    { id: 'g1', text: 'Finish the Programming foundations stage', done: false },
    { id: 'g2', text: 'Read one resource per week', done: true },
    { id: 'g3', text: 'Enter one competition this term', done: false },
  ],
  likedPostIds: [],
  createdPostIds: [],
  demoReplies: {},
  recentlyAccessed: ['r1', 'r4'],
};

function load(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_STATE, ...(JSON.parse(raw) as Partial<PersistedState>) };
  } catch {
    // corrupted storage falls back to defaults
  }
  return DEFAULT_STATE;
}

interface Store extends PersistedState {
  resources: Resource[];
  opportunities: typeof DEMO_DATA.OPPORTUNITIES;
  skillPaths: SkillPath[];
  posts: Post[];
  textSize: 'normal' | 'large' | 'xlarge';
  setTextSize: (s: Store['textSize']) => void;
  accounts: AccountRecord[];
  register: (name: string, email: string, password: string) => void;
  signIn: (email: string, password: string) => Promise<string | null>;
  signOut: () => void;
  toggleBookmark: (id: string) => void;
  toggleSavedOpportunity: (id: string) => void;
  toggleTopic: (topic: string) => void;
  toggleResourceCompleted: (id: string) => void;
  toggleGoal: (id: string) => void;
  addGoal: (text: string) => void;
  removeGoal: (id: string) => void;
  toggleLikePost: (id: string) => void;
  addPost: (title: string, body: string, tag: Post['tag']) => void;
  addReply: (postId: string, text: string) => void;
  markAccessed: (id: string) => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>(load);
  const [textSize, setTextSizeState] = useState<Store['textSize']>('normal');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage full or unavailable; demo continues in memory
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.dataset.textsize = textSize;
  }, [textSize]);

  // One-time migration: replace legacy plaintext passwords with salted hashes.
  const migratedRef = useRef(false);
  useEffect(() => {
    if (migratedRef.current) return;
    migratedRef.current = true;
    if (!state.accounts.some((a) => (a as LegacyAccount).password !== undefined)) return;
    void (async () => {
      const migrated = await Promise.all(
        state.accounts.map(async (a) => {
          const legacy = a as LegacyAccount;
          if (legacy.password === undefined) return a;
          const salt = makeSalt();
          const passwordHash = await hashPassword(legacy.password, salt);
          return { name: a.name, email: a.email, salt, passwordHash };
        }),
      );
      setState((s) => ({ ...s, accounts: migrated }));
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const store = useMemo<Store>(() => {
    const update = (fn: (s: PersistedState) => PersistedState) => setState(fn);
    const toggleIn = (arr: string[], id: string) =>
      arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id];

    return {
      ...state,
      resources: DEMO_DATA.RESOURCES,
      opportunities: DEMO_DATA.OPPORTUNITIES,
      skillPaths: DEMO_DATA.SKILL_PATHS,
      posts: [...state.createdPostIds, ...DEMO_DATA.POSTS.map((p) => ({
        ...p,
        isSample: true,
        ...(state.demoReplies[p.id]
          ? { replies: [...p.replies, ...state.demoReplies[p.id]] }
          : {}),
      }))],
      textSize,
      setTextSize: setTextSizeState,
      register: (name, email, password) =>
        update((s) => {
          const emailKey = email.trim().toLowerCase();
          const account: AccountRecord = {
            name: name.trim(),
            email: emailKey,
            salt: makeSalt(),
            passwordHash: '',
          };
          // Hash asynchronously, then commit account + session together.
          void hashPassword(password, account.salt).then((passwordHash) => {
            update((cur) => {
              const exists = cur.accounts.some((a) => a.email === emailKey);
              return {
                ...cur,
                accounts: exists
                  ? cur.accounts
                  : [...cur.accounts, { ...account, passwordHash }],
                user: { name: account.name, email: emailKey },
              };
            });
          });
          // Session starts immediately; the account record lands with its hash.
          return { ...s, user: { name: account.name, email: emailKey } };
        }),
      signIn: async (email, password) => {
        const emailKey = email.trim().toLowerCase();
        const account = state.accounts.find((a) => a.email === emailKey);
        if (!account) {
          // Existing demo behaviour: unknown emails sign in with an email-derived name.
          const fallbackName = emailKey
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .trim()
            .replace(/\d+/g, '')
            .replace(/\b\w/g, (c) => c.toUpperCase())
            .trim();
          update((s) => ({
            ...s,
            user: { name: fallbackName || 'Guest student', email: emailKey },
          }));
          return null;
        }
        const legacyPassword = (account as LegacyAccount).password;
        if (legacyPassword !== undefined) {
          // Pre-hash account: verify plaintext once, then upgrade it in place.
          if (legacyPassword !== password) return 'Incorrect password for this account.';
          const salt = makeSalt();
          const passwordHash = await hashPassword(password, salt);
          update((s) => ({
            ...s,
            accounts: s.accounts.map((a) =>
              a.email === emailKey ? { name: a.name, email: a.email, salt, passwordHash } : a,
            ),
            user: { name: account.name, email: account.email },
          }));
          return null;
        }
        const hash = await hashPassword(password, account.salt);
        if (hash !== account.passwordHash) return 'Incorrect password for this account.';
        update((s) => ({
          ...s,
          user: { name: account.name, email: account.email },
        }));
        return null;
      },
      signOut: () => update((s) => ({ ...s, user: null })),
      toggleBookmark: (id) => update((s) => ({ ...s, bookmarks: toggleIn(s.bookmarks, id) })),
      toggleSavedOpportunity: (id) =>
        update((s) => ({ ...s, savedOpportunities: toggleIn(s.savedOpportunities, id) })),
      toggleTopic: (topic) =>
        update((s) => ({ ...s, completedTopics: toggleIn(s.completedTopics, topic) })),
      toggleResourceCompleted: (id) =>
        update((s) => ({ ...s, completedResources: toggleIn(s.completedResources, id) })),
      toggleGoal: (id) =>
        update((s) => ({
          ...s,
          goals: s.goals.map((g) => (g.id === id ? { ...g, done: !g.done } : g)),
        })),
      addGoal: (text) =>
        update((s) => ({
          ...s,
          goals: [...s.goals, { id: `g${Date.now()}`, text, done: false }],
        })),
      removeGoal: (id) => update((s) => ({ ...s, goals: s.goals.filter((g) => g.id !== id) })),
      toggleLikePost: (id) =>
        update((s) => ({ ...s, likedPostIds: toggleIn(s.likedPostIds, id) })),
      addPost: (title, body, tag) =>
        update((s) => ({
          ...s,
          createdPostIds: [
            {
              id: `p${Date.now()}`,
              author: s.user?.name ?? 'Guest student',
              avatarColor: 'bg-sage',
              timeLabel: 'Just now',
              tag,
              title,
              body,
              likes: 0,
              replies: [],
              isSample: false,
            },
            ...s.createdPostIds,
          ],
        })),
      addReply: (postId, text) => {
        const reply = { author: state.user?.name ?? 'Guest student', text };
        update((s) => {
          const created = s.createdPostIds.some((p) => p.id === postId);
          if (created) {
            return {
              ...s,
              createdPostIds: s.createdPostIds.map((p) =>
                p.id === postId ? { ...p, replies: [...p.replies, reply] } : p,
              ),
            };
          }
          return { ...s, demoReplies: { ...s.demoReplies, [postId]: [...(s.demoReplies[postId] ?? []), reply] } };
        });
      },
      markAccessed: (id) =>
        update((s) => ({
          ...s,
          recentlyAccessed: [id, ...s.recentlyAccessed.filter((x) => x !== id)].slice(0, 6),
        })),
      resetDemoData: () => setState(DEFAULT_STATE),
    };
  }, [state, textSize]);

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
