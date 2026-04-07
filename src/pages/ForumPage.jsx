import React, { useDeferredValue, useEffect, useState } from 'react';
import { useAuth } from '../context/useAuth';
import { forumApi } from '../lib/api';

const initialThreadForm = {
  category: 'Connectivity Protocols',
  title: '',
  summary: '',
  tags: '',
};

function formatDate(dateString) {
  return new Intl.DateTimeFormat('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateString));
}

export function ForumPage({ navigate }) {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search);
  const [sort, setSort] = useState('relevance');
  const [threads, setThreads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState(initialThreadForm);
  const [submitState, setSubmitState] = useState({ busy: false, error: '', success: '' });

  useEffect(() => {
    let cancelled = false;

    async function loadThreads() {
      setLoading(true);
      setError('');

      try {
        const payload = await forumApi.getThreads({ search: deferredSearch, sort });
        if (!cancelled) {
          setThreads(payload.threads);
        }
      } catch (requestError) {
        if (!cancelled) {
          setError(requestError.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadThreads();
    return () => {
      cancelled = true;
    };
  }, [deferredSearch, sort]);

  async function handleThreadSubmit(event) {
    event.preventDefault();
    setSubmitState({ busy: true, error: '', success: '' });

    try {
      await forumApi.createThread({
        category: form.category,
        title: form.title,
        summary: form.summary,
        tags: form.tags
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
      });

      setForm(initialThreadForm);
      setSubmitState({ busy: false, error: '', success: 'Thread published to the archive.' });
      const payload = await forumApi.getThreads({ search: deferredSearch, sort });
      setThreads(payload.threads);
    } catch (requestError) {
      setSubmitState({ busy: false, error: requestError.message, success: '' });
    }
  }

  return (
    <div className="main-content">
      <header className="page-header">
        <p className="page-eyebrow">ARCHIVE_MANIFEST_2026</p>
        <h1 className="page-title">
          COMMUNITY ARCHIVE <span className="text-secondary">(LIVE)</span>
        </h1>
        <p className="page-subtitle" style={{ marginTop: '2rem' }}>
          Search persisted discussions, sort real backend records, and publish new technical threads once your operator session is authenticated.
        </p>
      </header>

      <section className="forum-toolbar">
        <div className="forum-search">
          <span className="forum-search-mark">\O/</span>
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="FILTER BY STRING OR HARDWARE ID"
            className="terminal-input"
          />
        </div>
        <div className="forum-sort">
          <button className={`sort-button ${sort === 'date' ? 'active' : ''}`} onClick={() => setSort('date')}>
            SORT_BY_DATE
          </button>
          <button className={`sort-button ${sort === 'relevance' ? 'active' : ''}`} onClick={() => setSort('relevance')}>
            SORT_BY_RELEVANCE
          </button>
        </div>
      </section>

      <section className="forum-layout">
        <div className="forum-stream">
          {error && <div className="status-banner error">{error}</div>}
          {loading ? <div className="status-banner">SYNCING FORUM STATE...</div> : null}
          {!loading && threads.length === 0 ? <div className="status-banner">No threads matched the current search.</div> : null}
          <div className="thread-list">
            {threads.map((thread, index) => (
              <article className="thread-item thread-card" key={thread.id}>
                <div>
                  <div className="thread-section-label">
                    {String(index + 1).padStart(2, '0')} // {thread.category.toUpperCase()}
                  </div>
                  <h3 className="thread-title">{thread.title}</h3>
                  <p className="thread-summary">{thread.summary}</p>
                  <div className="thread-meta">
                    <span>USER: {thread.authorName}</span>
                    <span>REPLIES: {thread.replyCount}</span>
                    <span>STATUS: {thread.status}</span>
                  </div>
                  {thread.tags?.length ? <div className="thread-tags">{thread.tags.map((tag) => <span key={tag}>{tag}</span>)}</div> : null}
                </div>
                <span className="thread-date">{formatDate(thread.createdAt)}</span>
              </article>
            ))}
          </div>
        </div>

        <aside className="forum-sidebar">
          <div className="auth-panel">
            <p className="page-eyebrow" style={{ marginBottom: '0.75rem' }}>
              WRITE ACCESS
            </p>
            <h2 className="sidebar-title">{user ? 'OPEN NEW THREAD' : 'AUTH REQUIRED'}</h2>
            <p className="sidebar-copy">
              {user
                ? 'Publish a new hardware or telemetry discussion into the archive.'
                : 'Authenticated operators can publish threads and manage their contribution history from the profile portal.'}
            </p>
            {!user ? (
              <button className="btn-primary" onClick={() => navigate('/profile')}>
                SIGN IN TO POST
              </button>
            ) : (
              <form className="auth-form" onSubmit={handleThreadSubmit}>
                <label className="field-label" htmlFor="thread-category">
                  Category
                </label>
                <input
                  id="thread-category"
                  className="field-input"
                  value={form.category}
                  onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))}
                />
                <label className="field-label" htmlFor="thread-title">
                  Title
                </label>
                <input
                  id="thread-title"
                  className="field-input"
                  value={form.title}
                  onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                />
                <label className="field-label" htmlFor="thread-summary">
                  Summary
                </label>
                <textarea
                  id="thread-summary"
                  className="field-input field-textarea"
                  value={form.summary}
                  onChange={(event) => setForm((current) => ({ ...current, summary: event.target.value }))}
                />
                <label className="field-label" htmlFor="thread-tags">
                  Tags
                </label>
                <input
                  id="thread-tags"
                  className="field-input"
                  value={form.tags}
                  onChange={(event) => setForm((current) => ({ ...current, tags: event.target.value }))}
                  placeholder="mqtt, queueing, qos"
                />
                {submitState.error ? <div className="status-banner error compact">{submitState.error}</div> : null}
                {submitState.success ? <div className="status-banner compact">{submitState.success}</div> : null}
                <button className="btn-primary" type="submit" disabled={submitState.busy}>
                  {submitState.busy ? 'PUBLISHING...' : 'PUBLISH THREAD'}
                </button>
              </form>
            )}
          </div>
        </aside>
      </section>
    </div>
  );
}
