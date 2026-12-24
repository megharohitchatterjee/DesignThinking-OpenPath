import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { StoreProvider } from '@/data/store';
import Home from '@/pages/Home';
import Explore from '@/pages/Explore';
import Opportunities from '@/pages/Opportunities';
import SkillPaths from '@/pages/SkillPaths';
import Community from '@/pages/Community';
import Dashboard from '@/pages/Dashboard';
import { Login, Register } from '@/pages/Auth';

const PAGE_TITLES: Record<string, string> = {
  '/': 'OpenPath — Learning Without Limits',
  '/explore': 'Explore Resources — OpenPath',
  '/opportunities': 'Opportunities — OpenPath',
  '/skill-paths': 'Skill Paths — OpenPath',
  '/community': 'Community — OpenPath',
  '/dashboard': 'Dashboard — OpenPath',
  '/login': 'Log in — OpenPath',
  '/register': 'Create account — OpenPath',
};

const VALID_ROUTES = ['/', '/explore', '/opportunities', '/skill-paths', '/community', '/dashboard', '/login', '/register'];

function getRoute(): string {
  const hash = window.location.hash.replace(/^#/, '');
  return VALID_ROUTES.includes(hash) ? hash : '/';
}

function Page({ route }: { route: string }) {
  switch (route) {
    case '/':
      return <Home />;
    case '/explore':
      return <Explore />;
    case '/opportunities':
      return <Opportunities />;
    case '/skill-paths':
      return <SkillPaths />;
    case '/community':
      return <Community />;
    case '/dashboard':
      return <Dashboard />;
    case '/login':
      return <Login />;
    case '/register':
      return <Register />;
    default:
      return (
        <section className="mx-auto max-w-3xl px-5 py-20 text-center">
          <p className="eyebrow">404</p>
          <h1 className="mt-3 font-display text-4xl font-semibold">Page not found</h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/65">
            That route doesn't exist in this demonstration build. Use the navigation above to get
            back on track.
          </p>
          <a href="/#/" className="btn-primary mt-8">
            Back to home
          </a>
        </section>
      );
  }
}

export default function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    document.title = PAGE_TITLES[route] ?? 'Page not found — OpenPath';
  }, [route]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <StoreProvider>
      <div className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
        >
          Skip to content
        </a>
        <Navbar route={route} />
        <main id="main" className="flex-1">
          <div key={route} className="animate-fade-up">
            <Page route={route} />
          </div>
        </main>
        <Footer />
      </div>
    </StoreProvider>
  );
}
