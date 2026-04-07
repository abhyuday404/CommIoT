import React, { useEffect, useRef, useState } from 'react';
import { CpuIcon, LockIcon, NetworkIcon, ServerIcon, WifiIcon } from '../components/Icons';
import { useAuth } from '../context/useAuth';
import { profileApi, siteApi } from '../lib/api';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '';
const GOOGLE_SCRIPT_SRC = 'https://accounts.google.com/gsi/client';
let googleScriptPromise;

const authModes = {
  login: {
    heading: 'OPERATOR SIGN IN',
    button: 'AUTHENTICATE',
  },
  register: {
    heading: 'CREATE OPERATOR',
    button: 'REGISTER ACCOUNT',
  },
};

const moduleIcons = {
  architecture: <ServerIcon size={20} />,
  connectivity: <WifiIcon size={20} />,
  security: <LockIcon size={20} />,
  'rtos-l1': <CpuIcon size={20} />,
  topology: <NetworkIcon size={20} />,
};

const emptyAuthForms = {
  login: {
    email: '',
    password: '',
  },
  register: {
    displayName: '',
    email: '',
    password: '',
  },
};

const emptyTutorialForm = {
  title: '',
  summary: '',
  category: 'Architecture',
  level: 'Intermediate',
};

function formatDate(dateString) {
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
  }).format(new Date(dateString));
}

function loadGoogleScript() {
  if (typeof window === 'undefined') {
    return Promise.resolve(null);
  }

  if (window.google?.accounts?.id) {
    return Promise.resolve(window.google);
  }

  if (googleScriptPromise) {
    return googleScriptPromise;
  }

  googleScriptPromise = new Promise((resolve, reject) => {
    const existingScript = document.querySelector(`script[src="${GOOGLE_SCRIPT_SRC}"]`);
    if (existingScript) {
      existingScript.addEventListener('load', () => resolve(window.google), { once: true });
      existingScript.addEventListener('error', () => reject(new Error('Google Identity Services failed to load.')), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = GOOGLE_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve(window.google);
    script.onerror = () => reject(new Error('Google Identity Services failed to load.'));
    document.head.appendChild(script);
  });

  return googleScriptPromise;
}

export function ProfilePage({ navigate }) {
  const { booting, login, loginWithGoogle, logout, register, user } = useAuth();
  const [mode, setMode] = useState('login');
  const [authForm, setAuthForm] = useState(emptyAuthForms);
  const [authState, setAuthState] = useState({ busy: false, error: '' });
  const [profile, setProfile] = useState(null);
  const [profileError, setProfileError] = useState('');
  const [profileLoading, setProfileLoading] = useState(false);
  const [tutorialForm, setTutorialForm] = useState(emptyTutorialForm);
  const [tutorialState, setTutorialState] = useState({ busy: false, error: '', success: '' });
  const [health, setHealth] = useState(null);
  const [googleState, setGoogleState] = useState({
    ready: false,
    error: GOOGLE_CLIENT_ID ? '' : 'Google sign-in is unavailable until VITE_GOOGLE_CLIENT_ID is configured.',
  });
  const googleButtonRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function loadHealth() {
      try {
        const payload = await siteApi.getHealth();
        if (!cancelled) {
          setHealth(payload);
        }
      } catch {
        if (!cancelled) {
          setHealth(null);
        }
      }
    }

    loadHealth();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!user) {
      setProfile(null);
      return undefined;
    }

    let cancelled = false;

    async function loadProfile() {
      setProfileLoading(true);
      setProfileError('');

      try {
        const payload = await profileApi.getProfile();
        if (!cancelled) {
          setProfile(payload);
        }
      } catch (requestError) {
        if (!cancelled) {
          setProfileError(requestError.message);
        }
      } finally {
        if (!cancelled) {
          setProfileLoading(false);
        }
      }
    }

    loadProfile();
    return () => {
      cancelled = true;
    };
  }, [user]);

  useEffect(() => {
    const buttonElement = googleButtonRef.current;

    if (user || !GOOGLE_CLIENT_ID || !buttonElement) {
      return undefined;
    }

    let cancelled = false;

    async function initializeGoogle() {
      try {
        await loadGoogleScript();
        if (cancelled || !window.google?.accounts?.id) {
          return;
        }

        buttonElement.innerHTML = '';
        const buttonWidth = Math.max(240, Math.min(360, Math.floor(buttonElement.clientWidth || 360)));
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: async (response) => {
            if (!response.credential) {
              setAuthState({ busy: false, error: 'Google sign-in did not return a credential.' });
              return;
            }

            setAuthState({ busy: true, error: '' });

            try {
              await loginWithGoogle(response.credential);
              setAuthForm(emptyAuthForms);
              setAuthState({ busy: false, error: '' });
            } catch (requestError) {
              setAuthState({ busy: false, error: requestError.message });
            }
          },
        });
        window.google.accounts.id.renderButton(buttonElement, {
          theme: 'outline',
          size: 'large',
          width: buttonWidth,
          text: mode === 'register' ? 'signup_with' : 'signin_with',
          shape: 'rectangular',
          logo_alignment: 'left',
        });
        setGoogleState({ ready: true, error: '' });
      } catch (error) {
        if (!cancelled) {
          setGoogleState({ ready: false, error: error.message });
        }
      }
    }

    initializeGoogle();

    return () => {
      cancelled = true;
      buttonElement.innerHTML = '';
    };
  }, [loginWithGoogle, mode, user]);

  async function handleAuthSubmit(event) {
    event.preventDefault();
    setAuthState({ busy: true, error: '' });

    try {
      if (mode === 'login') {
        await login(authForm.login);
      } else {
        await register(authForm.register);
      }

      setAuthForm(emptyAuthForms);
      setAuthState({ busy: false, error: '' });
    } catch (requestError) {
      setAuthState({ busy: false, error: requestError.message });
    }
  }

  async function handleModuleToggle(moduleId) {
    setProfileLoading(true);
    setProfileError('');

    try {
      const payload = await profileApi.toggleModule(moduleId);
      setProfile(payload);
    } catch (requestError) {
      setProfileError(requestError.message);
    } finally {
      setProfileLoading(false);
    }
  }

  async function handleTutorialSubmit(event) {
    event.preventDefault();
    setTutorialState({ busy: true, error: '', success: '' });

    try {
      await profileApi.createTutorial(tutorialForm);
      const payload = await profileApi.getProfile();
      setProfile(payload);
      setTutorialForm(emptyTutorialForm);
      setTutorialState({ busy: false, error: '', success: 'Tutorial contribution stored.' });
    } catch (requestError) {
      setTutorialState({ busy: false, error: requestError.message, success: '' });
    }
  }

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  if (!user) {
    const activeForm = authForm[mode];

    return (
      <div className="main-content">
        <header className="page-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ height: '2px', width: '3rem', backgroundColor: 'var(--primary)' }} />
            <span className="page-eyebrow" style={{ marginBottom: 0 }}>
              SYS_ADMIN // ANONYMOUS
            </span>
          </div>
          <h1 className="page-title">AUTH PORTAL</h1>
          <p className="page-subtitle" style={{ maxWidth: '42rem' }}>
            Authenticate against the local CommIoT API to unlock posting, tutorial submissions, and persisted profile telemetry.
          </p>
        </header>

        <div className="profile-layout">
          <section className="auth-panel auth-panel-wide">
            <div className="auth-switches">
              <button className={`auth-tab ${mode === 'login' ? 'active' : ''}`} onClick={() => setMode('login')}>
                SIGN IN
              </button>
              <button className={`auth-tab ${mode === 'register' ? 'active' : ''}`} onClick={() => setMode('register')}>
                REGISTER
              </button>
            </div>

            <h2 className="sidebar-title">{authModes[mode].heading}</h2>
            <p className="sidebar-copy">
              Passwords are hashed server-side with scrypt and sessions are stored in an `HttpOnly` cookie scoped to this local control plane.
            </p>

            <div className="auth-divider">
              <span>GOOGLE IDENTITY</span>
            </div>
            <div className={`google-auth-shell ${authState.busy ? 'busy' : ''}`}>
              <div className="google-auth-button" ref={googleButtonRef} />
            </div>
            {!googleState.ready && !googleState.error ? <div className="status-banner compact">LOADING GOOGLE SIGN-IN...</div> : null}
            {googleState.error ? <div className="status-banner error compact">{googleState.error}</div> : null}

            <form className="auth-form" onSubmit={handleAuthSubmit}>
              <div className="auth-divider">
                <span>EMAIL PASSWORD</span>
              </div>
              {mode === 'register' ? (
                <>
                  <label className="field-label" htmlFor="display-name">
                    Display Name
                  </label>
                  <input
                    id="display-name"
                    className="field-input"
                    value={activeForm.displayName}
                    onChange={(event) =>
                      setAuthForm((current) => ({
                        ...current,
                        register: { ...current.register, displayName: event.target.value },
                      }))
                    }
                  />
                </>
              ) : null}
              <label className="field-label" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                className="field-input"
                type="email"
                autoComplete="email"
                value={activeForm.email}
                onChange={(event) =>
                  setAuthForm((current) => ({
                    ...current,
                    [mode]: { ...current[mode], email: event.target.value },
                  }))
                }
              />
              <label className="field-label" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                className="field-input"
                type="password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={activeForm.password}
                onChange={(event) =>
                  setAuthForm((current) => ({
                    ...current,
                    [mode]: { ...current[mode], password: event.target.value },
                  }))
                }
              />
              {authState.error ? <div className="status-banner error compact">{authState.error}</div> : null}
              <button className="btn-primary" type="submit" disabled={authState.busy || booting}>
                {authState.busy ? 'PROCESSING...' : authModes[mode].button}
              </button>
            </form>
          </section>

          <aside className="auth-panel">
            <p className="page-eyebrow" style={{ marginBottom: '0.75rem' }}>
              CONTROL PLANE
            </p>
            <h2 className="sidebar-title">BACKEND STATUS</h2>
            <div className="status-stack">
              <div className="status-row">
                <span>API</span>
                <strong>{health?.ok ? 'ONLINE' : 'UNKNOWN'}</strong>
              </div>
              <div className="status-row">
                <span>THREADS</span>
                <strong>{health?.threadCount ?? '--'}</strong>
              </div>
              <div className="status-row">
                <span>TUTORIALS</span>
                <strong>{health?.tutorialCount ?? '--'}</strong>
              </div>
              <div className="status-row">
                <span>OPERATORS</span>
                <strong>{health?.userCount ?? '--'}</strong>
              </div>
            </div>
            <button className="btn-secondary" onClick={() => navigate('/forum')}>
              VIEW FORUM
            </button>
          </aside>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <header className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ height: '2px', width: '3rem', backgroundColor: 'var(--primary)' }} />
          <span className="page-eyebrow" style={{ marginBottom: 0 }}>
            SYS_ADMIN // IDENTIFIED
          </span>
        </div>
        <h1 className="page-title">USER PORTAL</h1>
        <p className="page-subtitle" style={{ maxWidth: '42rem' }}>
          Live operator telemetry sourced from the backend. Track module progression, publish tutorials, and review your authored discussion threads.
        </p>
      </header>

      <section className="profile-topline">
        <div>
          <span className="page-eyebrow" style={{ marginBottom: '0.5rem', display: 'block' }}>
            OPERATOR
          </span>
          <h2 className="profile-identity">{profile?.user.displayName ?? user.displayName}</h2>
          <p className="sidebar-copy">{profile?.user.email ?? user.email}</p>
        </div>
        <div className="profile-actions">
          <button className="btn-secondary" onClick={() => navigate('/forum')}>
            OPEN FORUM
          </button>
          <button className="btn-primary" onClick={handleLogout}>
            SIGN OUT
          </button>
        </div>
      </section>

      {profileError ? <div className="status-banner error">{profileError}</div> : null}
      {profileLoading ? <div className="status-banner">SYNCING PROFILE STATE...</div> : null}

      <div className="metric-grid">
        {(profile?.metrics ?? []).map((metric) => (
          <div key={metric.label} className="metric-card">
            <span className="metric-label">{metric.label}</span>
            <span className="metric-value">{metric.value}</span>
            <span className="metric-footnote">{metric.text}</span>
          </div>
        ))}
      </div>

      <div className="profile-layout profile-layout-authenticated">
        <section>
          <h2 className="hero-eyebrow" style={{ marginBottom: '1.5rem' }}>
            MODULE COMPLETION MATRIX
          </h2>
          <div className="module-list">
            {(profile?.modules ?? []).map((module) => (
              <div key={module.id} className="module-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                  <span style={{ color: module.status === 'CLEARED' ? 'var(--primary)' : 'var(--border-strong)' }}>
                    {moduleIcons[module.id]}
                  </span>
                  <div>
                    <div className="module-name">{module.name}</div>
                    <div className="module-date">{module.completedAt ? `Updated ${formatDate(module.completedAt)}` : 'Awaiting completion'}</div>
                  </div>
                </div>
                <button className={`module-status ${module.status === 'CLEARED' ? 'complete' : ''}`} onClick={() => handleModuleToggle(module.id)}>
                  {module.status}
                </button>
              </div>
            ))}
          </div>
        </section>

        <aside className="auth-panel">
          <p className="page-eyebrow" style={{ marginBottom: '0.75rem' }}>
            NEW CONTRIBUTION
          </p>
          <h2 className="sidebar-title">PUBLISH TUTORIAL</h2>
          <p className="sidebar-copy">Store a tutorial in the backend archive and surface it immediately in your dashboard history.</p>
          <form className="auth-form" onSubmit={handleTutorialSubmit}>
            <label className="field-label" htmlFor="tutorial-title">
              Title
            </label>
            <input
              id="tutorial-title"
              className="field-input"
              value={tutorialForm.title}
              onChange={(event) => setTutorialForm((current) => ({ ...current, title: event.target.value }))}
            />
            <label className="field-label" htmlFor="tutorial-summary">
              Summary
            </label>
            <textarea
              id="tutorial-summary"
              className="field-input field-textarea"
              value={tutorialForm.summary}
              onChange={(event) => setTutorialForm((current) => ({ ...current, summary: event.target.value }))}
            />
            <label className="field-label" htmlFor="tutorial-category">
              Category
            </label>
            <input
              id="tutorial-category"
              className="field-input"
              value={tutorialForm.category}
              onChange={(event) => setTutorialForm((current) => ({ ...current, category: event.target.value }))}
            />
            <label className="field-label" htmlFor="tutorial-level">
              Level
            </label>
            <select
              id="tutorial-level"
              className="field-input"
              value={tutorialForm.level}
              onChange={(event) => setTutorialForm((current) => ({ ...current, level: event.target.value }))}
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
            {tutorialState.error ? <div className="status-banner error compact">{tutorialState.error}</div> : null}
            {tutorialState.success ? <div className="status-banner compact">{tutorialState.success}</div> : null}
            <button className="btn-primary" type="submit" disabled={tutorialState.busy}>
              {tutorialState.busy ? 'WRITING...' : 'ADD TUTORIAL'}
            </button>
          </form>
        </aside>
      </div>

      <section style={{ borderTop: '1px solid var(--border)', paddingTop: '4rem' }}>
        <h2 className="hero-eyebrow" style={{ marginBottom: '1.5rem' }}>
          YOUR ARCHIVE REPOSITORY
        </h2>

        <div className="profile-history-grid">
          <div className="history-panel">
            <div className="history-heading">Tutorial Submissions</div>
            {(profile?.tutorials?.length ?? 0) === 0 ? (
              <p className="history-empty">No tutorials submitted yet.</p>
            ) : (
              profile.tutorials.map((tutorial) => (
                <article key={tutorial.id} className="history-entry">
                  <h3>{tutorial.title}</h3>
                  <p>{tutorial.summary}</p>
                  <div className="thread-meta">
                    <span>{tutorial.category}</span>
                    <span>{tutorial.level}</span>
                    <span>{formatDate(tutorial.createdAt)}</span>
                  </div>
                </article>
              ))
            )}
          </div>

          <div className="history-panel">
            <div className="history-heading">Authored Threads</div>
            {(profile?.threads?.length ?? 0) === 0 ? (
              <p className="history-empty">No forum threads authored yet.</p>
            ) : (
              profile.threads.map((thread) => (
                <article key={thread.id} className="history-entry">
                  <h3>{thread.title}</h3>
                  <p>{thread.summary}</p>
                  <div className="thread-meta">
                    <span>{thread.category}</span>
                    <span>{thread.status}</span>
                    <span>{formatDate(thread.createdAt)}</span>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
