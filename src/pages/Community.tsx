import { useMemo, useState } from 'react';
import { Heart, Info, MessageCircle, Send, Search } from 'lucide-react';
import { useStore } from '@/data/store';
import { Badge, DemoNotice, EmptyState, SectionHeading } from '@/components/ui';

const TAGS = ['Question', 'Resource', 'Discussion'] as const;
const TAG_TONES: Record<string, 'sage' | 'sand' | 'ink'> = {
  Question: 'sand',
  Resource: 'sage',
  Discussion: 'ink',
};

function PostCard({ id }: { id: string }) {
  const { posts, likedPostIds, toggleLikePost, addReply } = useStore();
  const post = posts.find((p) => p.id === id)!;
  const liked = likedPostIds.includes(post.id);
  const [replying, setReplying] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [replyError, setReplyError] = useState('');

  const submitReply = () => {
    const text = replyText.trim();
    if (!text) {
      setReplyError('Write something before sending.');
      return;
    }
    if (text.length > 500) {
      setReplyError('Replies are limited to 500 characters.');
      return;
    }
    addReply(post.id, text);
    setReplyText('');
    setReplyError('');
    setReplying(false);
  };

  return (
    <article className="card p-6">
      <div className="flex items-start gap-4">
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${post.avatarColor} font-display text-base font-bold text-cream`}>
          {post.author.charAt(0)}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-sm font-semibold">{post.author}</span>
            <span className="text-xs text-ink/45">{post.timeLabel}</span>
            <Badge tone={TAG_TONES[post.tag]}>{post.tag}</Badge>
          </div>
          <h3 className="mt-2 font-display text-xl font-semibold leading-snug">{post.title}</h3>
          {post.isSample && (
            <span className="mt-2 inline-block rounded-full bg-cream px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-ink/50">
              Sample post
            </span>
          )}
          <p className="mt-2 text-sm leading-relaxed text-ink/70">{post.body}</p>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => toggleLikePost(post.id)}
              aria-pressed={liked}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                liked ? 'border-transparent bg-sand text-ink' : 'border-ink/15 text-ink/70 hover:border-ink/40'
              }`}
            >
              <Heart size={13} fill={liked ? 'currentColor' : 'none'} aria-hidden />
              {post.likes + (liked ? 1 : 0)}
            </button>
            <button
              type="button"
              onClick={() => setReplying(!replying)}
              aria-expanded={replying}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-3.5 py-1.5 text-xs font-medium text-ink/70 transition hover:border-ink/40"
            >
              <MessageCircle size={13} aria-hidden />
              {post.replies.length} {post.replies.length === 1 ? 'reply' : 'replies'}
            </button>
          </div>

          {replying && (
            <div className="mt-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => {
                    setReplyText(e.target.value);
                    if (replyError) setReplyError('');
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && submitReply()}
                  placeholder="Write a reply…"
                  className="input py-2.5 text-sm"
                  aria-label="Write a reply"
                  maxLength={600}
                />
                <button type="button" onClick={submitReply} className="btn-primary shrink-0 px-4 py-2.5" aria-label="Send reply">
                  <Send size={15} aria-hidden />
                </button>
              </div>
              {replyError && <p className="mt-2 text-xs text-red-700" role="alert">{replyError}</p>}
            </div>
          )}

          {post.replies.length > 0 && (
            <ul className="mt-4 space-y-3 border-l-2 border-sage/50 pl-4">
              {post.replies.map((r, i) => (
                <li key={i} className="rounded-xl bg-cream px-4 py-3">
                  <p className="text-sm font-semibold">{r.author}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink/70">{r.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Community() {
  const { posts, addPost, user } = useStore();
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [newTag, setNewTag] = useState<(typeof TAGS)[number]>('Question');
  const [showForm, setShowForm] = useState(false);
  const [formError, setFormError] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      if (tag && p.tag !== tag) return false;
      if (q && !`${p.title} ${p.body} ${p.author}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [posts, query, tag]);

  const submitPost = () => {
    const t = title.trim();
    const b = body.trim();
    if (t.length < 3) {
      setFormError('Give your post a title of at least 3 characters.');
      return;
    }
    if (t.length > 120) {
      setFormError('Titles are limited to 120 characters.');
      return;
    }
    if (b.length < 3) {
      setFormError('Add a few details so others can help.');
      return;
    }
    if (b.length > 2000) {
      setFormError('Posts are limited to 2000 characters.');
      return;
    }
    addPost(t, b, newTag);
    setTitle('');
    setBody('');
    setFormError('');
    setShowForm(false);
  };

  return (
    <section className="mx-auto max-w-3xl px-5 py-12 lg:px-8">
      <SectionHeading
        eyebrow="Community"
        title="Ask, share, learn together"
        intro="A demonstration discussion feed. Likes, replies and new posts all work — and persist in this browser."
      />
      <div className="mt-4"><DemoNotice>Sample posts are labelled; your posts stay in this browser only.</DemoNotice></div>

      {/* New post */}
      <div className="card mt-8 p-5">
        {!showForm ? (
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="w-full rounded-xl bg-cream px-4 py-3.5 text-left text-sm text-ink/50 transition hover:bg-sage-light/60 hover:text-ink"
          >
            {user ? `Share a question or resource, ${user.name.split(' ')[0]}…` : 'Share a question or resource…'}
          </button>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); submitPost(); }}
            className="space-y-3"
          >
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Post type">
              {TAGS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setNewTag(t)}
                  role="radio"
                  aria-checked={newTag === t}
                  className={`chip transition ${newTag === t ? 'bg-ink text-cream' : 'bg-cream text-ink/70 hover:bg-sage-light'}`}
                >
                  {t}
                </button>
              ))}
            </div>
            <input
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (formError) setFormError('');
              }}
              placeholder="Post title"
              className="input"
              aria-label="Post title"
              maxLength={150}
              required
            />
            <textarea
              value={body}
              onChange={(e) => {
                setBody(e.target.value);
                if (formError) setFormError('');
              }}
              placeholder="Add details — what do you need help with, or what are you sharing?"
              rows={3}
              className="input resize-none"
              aria-label="Post body"
              maxLength={2200}
              required
            />
            {formError && <p className="text-xs text-red-700" role="alert">{formError}</p>}
            <div className="flex gap-2">
              <button type="submit" className="btn-primary px-5 py-2.5 text-sm">Post to community</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary px-5 py-2.5 text-sm">
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Search and filter */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" aria-hidden />
          <span className="sr-only">Search posts</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the feed…"
            className="input pl-11 py-2.5 text-sm"
          />
        </label>
        <div className="flex gap-2" role="radiogroup" aria-label="Filter by type">
          <button
            type="button"
            onClick={() => setTag('')}
            className={`chip transition ${tag === '' ? 'bg-ink text-cream' : 'bg-white text-ink/70 hover:bg-sage-light'}`}
          >
            All
          </button>
          {TAGS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTag(t === tag ? '' : t)}
              className={`chip transition ${tag === t ? 'bg-ink text-cream' : 'bg-white text-ink/70 hover:bg-sage-light'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Feed */}
      <p className="mt-8 flex items-start gap-2 rounded-xl bg-sand-light px-4 py-3 text-xs leading-relaxed text-ink/70">
        <Info size={14} className="mt-0.5 shrink-0" aria-hidden />
        This is a local demonstration feed — posts are saved in your browser and are not visible to
        anyone else. Public posting, moderation and reporting would require a real backend.
      </p>
      <div className="mt-4 space-y-5">
        {filtered.length === 0 ? (
          <EmptyState title="No posts match" hint="Try another search term or clear the type filter." />
        ) : (
          filtered.map((p) => <PostCard key={p.id} id={p.id} />)
        )}
      </div>
    </section>
  );
}
