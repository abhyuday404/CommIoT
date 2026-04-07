import React, { useEffect, useState } from 'react';
import './App.css';
import { Navigation } from './components/Navigation';
import { DocsPage } from './pages/DocsPage';
import { TutorialsPage } from './pages/TutorialsPage';
import { ForumPage } from './pages/ForumPage';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/docs', label: 'Docs' },
  { path: '/tutorials', label: 'Tutorials' },
  { path: '/forum', label: 'Forum' },
  { path: '/profile', label: 'Profile' },
];

function getPath() {
  const path = window.location.pathname;
  if (path === '/' || path.startsWith('/docs')) return path;
  return navItems.some((item) => item.path === path) ? path : '/';
}

function App() {
  const [path, setPath] = useState(getPath);

  useEffect(() => {
    const onPopState = () => setPath(getPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextPath) => {
    if (nextPath === path) return;
    window.history.pushState({}, '', nextPath);
    setPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      <Navigation path={path} navigate={navigate} />
      {path === '/' && <HomePage navigate={navigate} />}
      {path.startsWith('/docs') && <DocsPage path={path} navigate={navigate} />}
      {path === '/tutorials' && <TutorialsPage navigate={navigate} />}
      {path === '/forum' && <ForumPage navigate={navigate} />}
      {path === '/profile' && <ProfilePage navigate={navigate} />}
    </div>
  );
}

export default App;
