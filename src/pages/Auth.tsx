import { useState, type FormEvent } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { useStore } from '@/data/store';
import { DemoNotice } from '@/components/ui';
import { Logo } from '@/components/common';

function AuthShell({ children, side }: { children: React.ReactNode; side: React.ReactNode }) {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-2 lg:items-center lg:px-8">
      <div className="card order-2 p-8 md:p-10 lg:order-1">{children}</div>
      <div className="order-1 lg:order-2">{side}</div>
    </section>
  );
}

function SidePanel({ quote, attribution }: { quote: string; attribution: string }) {
  return (
    <div className="rounded-3xl bg-ink px-8 py-12 text-cream md:px-12">
      <Logo />
      <blockquote className="mt-10 font-display text-2xl font-medium italic leading-snug text-cream/90 md:text-3xl">
        "{quote}"
      </blockquote>
      <p className="mt-4 text-sm font-medium uppercase tracking-[0.15em] text-sage">{attribution}</p>
      <div className="mt-12">
        <DemoNotice>Demo authentication: any name and email will work, nothing is sent to a server.</DemoNotice>
      </div>
    </div>
  );
}

export function Login() {
  const { signIn } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address.';
    if (password.length < 6) next.password = 'Password must be at least 6 characters.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitting(true);
    void signIn(email, password).then((error) => {
      if (error) {
        setErrors({ password: error });
        setSubmitting(false);
      } else {
        window.location.hash = '#/dashboard';
      }
    });
  };

  return (
    <AuthShell
      side={<SidePanel quote="The beautiful thing about learning is that no one can take it away from you." attribution="B.B. King" />}
    >
      <h1 className="font-display text-3xl font-semibold">Welcome back</h1>
      <p className="mt-2 text-sm text-ink/60">Log in to pick up where you left off.</p>
      <form onSubmit={submit} className="mt-8 space-y-5" noValidate>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="input"
            aria-invalid={!!errors.email}
          />
          {errors.email && <span className="mt-1.5 block text-xs text-red-700">{errors.email}</span>}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            className="input"
            aria-invalid={!!errors.password}
          />
          {errors.password && <span className="mt-1.5 block text-xs text-red-700">{errors.password}</span>}
        </label>
        <button type="submit" className="btn-primary w-full" disabled={submitting}>
          {submitting ? 'Signing in…' : 'Log in'} {!submitting && <ArrowRight size={16} aria-hidden />}
        </button>
      </form>
      <p className="mt-6 text-sm text-ink/60">
        New to OpenPath?{' '}
        <a href="/#/register" className="font-medium text-sand-dark underline-offset-4 hover:underline">
          Create an account
        </a>
      </p>
      <p className="mt-6 flex items-start gap-2 rounded-xl bg-sand-light px-4 py-3 text-xs leading-relaxed text-ink/70">
        <Info size={14} className="mt-0.5 shrink-0" aria-hidden />
        Demonstration login — no real account needed. Any valid-looking email and a 6+ character password will sign you in.
      </p>
    </AuthShell>
  );
}

export function Register() {
  const { register } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; confirm?: string }>({});

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address.';
    if (password.length < 6) next.password = 'Password must be at least 6 characters.';
    if (confirm !== password) next.confirm = 'Passwords do not match.';
    setErrors(next);
    if (Object.keys(next).length === 0) {
      register(name.trim(), email, password);
      window.location.hash = '#/dashboard';
    }
  };

  const field = (label: string, props: React.InputHTMLAttributes<HTMLInputElement>, error?: string) => (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <input {...props} className="input" aria-invalid={!!error} />
      {error && <span className="mt-1.5 block text-xs text-red-700">{error}</span>}
    </label>
  );

  return (
    <AuthShell
      side={<SidePanel quote="Education is the most powerful weapon which you can use to change the world." attribution="Nelson Mandela" />}
    >
      <h1 className="font-display text-3xl font-semibold">Create your account</h1>
      <p className="mt-2 text-sm text-ink/60">A demonstration sign-up — no email or server involved.</p>
      <form onSubmit={submit} className="mt-8 space-y-5" noValidate>
        {field('Full name', {
          type: 'text', value: name, placeholder: 'Alex Morgan', onChange: (e) => setName(e.target.value),
        }, errors.name)}
        {field('Email', {
          type: 'email', value: email, placeholder: 'you@example.com', onChange: (e) => setEmail(e.target.value),
        }, errors.email)}
        {field('Password', {
          type: 'password', value: password, placeholder: 'At least 6 characters', onChange: (e) => setPassword(e.target.value),
        }, errors.password)}
        {field('Confirm password', {
          type: 'password', value: confirm, placeholder: 'Repeat your password', onChange: (e) => setConfirm(e.target.value),
        }, errors.confirm)}
        <button type="submit" className="btn-primary w-full">
          Create account <ArrowRight size={16} aria-hidden />
        </button>
      </form>
      <p className="mt-6 text-sm text-ink/60">
        Already have an account?{' '}
        <a href="/#/login" className="font-medium text-sand-dark underline-offset-4 hover:underline">
          Log in
        </a>
      </p>
    </AuthShell>
  );
}
