import { createHash, randomBytes, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto';
import { createServer } from 'node:http';
import { existsSync, promises as fs, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');
const SEED_PATH = path.join(DATA_DIR, 'seed.json');
const STORE_PATH = path.join(DATA_DIR, 'runtime-store.json');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SESSION_COOKIE = 'commiot_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7;
const MAX_BODY_SIZE = 1024 * 1024;
const DEFAULT_PORT = 3001;

loadEnvironment();

const moduleBlueprint = [
  { id: 'architecture', name: 'ARCHITECTURE' },
  { id: 'connectivity', name: 'CONNECTIVITY' },
  { id: 'security', name: 'SECURITY' },
  { id: 'rtos-l1', name: 'RTOS L1' },
  { id: 'topology', name: 'TOPOLOGY' },
];

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function loadEnvironment() {
  const envFiles = [path.join(ROOT_DIR, '.env'), path.join(ROOT_DIR, '.env.local')];

  for (const envPath of envFiles) {
    if (!existsSync(envPath)) {
      continue;
    }

    const source = readFileSync(envPath, 'utf8');
    for (const rawLine of source.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) {
        continue;
      }

      const separatorIndex = line.indexOf('=');
      if (separatorIndex === -1) {
        continue;
      }

      const key = line.slice(0, separatorIndex).trim();
      if (!key || process.env[key] !== undefined) {
        continue;
      }

      let value = line.slice(separatorIndex + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }

      process.env[key] = value;
    }
  }
}

async function ensureStoreFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });

  try {
    await fs.access(STORE_PATH);
  } catch {
    const seed = await fs.readFile(SEED_PATH, 'utf8');
    await fs.writeFile(STORE_PATH, seed, 'utf8');
  }
}

function createDefaultModules() {
  return moduleBlueprint.map((module, index) => ({
    ...module,
    status: index < 2 ? 'CLEARED' : 'PENDING',
    completedAt: index < 2 ? new Date(Date.now() - (index + 1) * 86400000).toISOString() : null,
  }));
}

function normalizeStore(store) {
  return {
    users: Array.isArray(store.users) ? store.users : [],
    sessions: Array.isArray(store.sessions) ? store.sessions : [],
    forumThreads: Array.isArray(store.forumThreads) ? store.forumThreads : [],
    tutorials: Array.isArray(store.tutorials) ? store.tutorials : [],
  };
}

async function loadStore() {
  await ensureStoreFile();
  const raw = await fs.readFile(STORE_PATH, 'utf8');
  const store = normalizeStore(JSON.parse(raw));
  const now = Date.now();
  const sessions = store.sessions.filter((session) => new Date(session.expiresAt).getTime() > now);

  if (sessions.length !== store.sessions.length) {
    store.sessions = sessions;
    await saveStore(store);
  }

  return store;
}

async function saveStore(store) {
  await fs.writeFile(STORE_PATH, `${JSON.stringify(store, null, 2)}\n`, 'utf8');
}

async function updateStore(mutator) {
  const store = await loadStore();
  const result = await mutator(store);
  await saveStore(store);
  return result;
}

function createPasswordRecord(password) {
  const salt = randomBytes(16).toString('hex');
  const passwordHash = scryptSync(password, salt, 64).toString('hex');
  return { passwordSalt: salt, passwordHash };
}

function verifyPassword(password, user) {
  const derivedHash = scryptSync(password, user.passwordSalt, 64);
  const storedHash = Buffer.from(user.passwordHash, 'hex');
  return derivedHash.length === storedHash.length && timingSafeEqual(derivedHash, storedHash);
}

function hashToken(token) {
  return createHash('sha256').update(token).digest('hex');
}

function parseCookies(cookieHeader = '') {
  return cookieHeader
    .split(';')
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .reduce((accumulator, chunk) => {
      const separatorIndex = chunk.indexOf('=');
      if (separatorIndex === -1) {
        return accumulator;
      }

      const key = chunk.slice(0, separatorIndex).trim();
      const value = chunk.slice(separatorIndex + 1).trim();
      accumulator[key] = decodeURIComponent(value);
      return accumulator;
    }, {});
}

function serializeCookie(name, value, maxAgeSeconds = SESSION_TTL_MS / 1000) {
  return [
    `${name}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${maxAgeSeconds}`,
  ].join('; ');
}

function clearCookie(name) {
  return `${name}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0`;
}

function sendJson(res, statusCode, payload, headers = {}) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...headers,
  });
  res.end(`${JSON.stringify(payload)}\n`);
}

async function readJsonBody(req) {
  const chunks = [];
  let totalLength = 0;

  for await (const chunk of req) {
    totalLength += chunk.length;
    if (totalLength > MAX_BODY_SIZE) {
      throw new Error('Payload too large.');
    }
    chunks.push(chunk);
  }

  if (chunks.length === 0) {
    return {};
  }

  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function sanitizeUser(user) {
  return {
    id: user.id,
    email: user.email,
    displayName: user.displayName,
    avatarUrl: user.avatarUrl ?? null,
    authMethods: getUserAuthMethods(user),
    createdAt: user.createdAt,
  };
}

function getUserAuthMethods(user) {
  const methods = [];

  if (user.passwordHash && user.passwordSalt) {
    methods.push('password');
  }

  if (user.googleSubject) {
    methods.push('google');
  }

  return methods;
}

function getSessionRecord(store, req) {
  const cookies = parseCookies(req.headers.cookie);
  const token = cookies[SESSION_COOKIE];

  if (!token) {
    return null;
  }

  const tokenHash = hashToken(token);
  return store.sessions.find((session) => session.tokenHash === tokenHash) ?? null;
}

function getCurrentUser(store, req) {
  const session = getSessionRecord(store, req);
  if (!session) {
    return null;
  }

  return store.users.find((user) => user.id === session.userId) ?? null;
}

function buildProfilePayload(store, user) {
  const modules = Array.isArray(user.modules) && user.modules.length > 0 ? user.modules : createDefaultModules();
  const authoredThreads = store.forumThreads
    .filter((thread) => thread.authorId === user.id)
    .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));
  const tutorials = store.tutorials
    .filter((tutorial) => tutorial.authorId === user.id)
    .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));
  const completedModules = modules.filter((module) => module.status === 'CLEARED').length;
  const telemetryLatency = Math.max(8, 28 - completedModules * 3 - Math.min(tutorials.length, 3) * 2);
  const networkState = authoredThreads.length > 0 || tutorials.length > 0 ? 'MESH' : 'EDGE';

  return {
    user: sanitizeUser(user),
    metrics: [
      { label: 'CURRICULUM', value: `${completedModules}/${modules.length}`, text: 'MODULES' },
      { label: 'TELEMETRY', value: `<${telemetryLatency}ms`, text: 'LATENCY' },
      { label: 'NETWORK', value: networkState, text: 'TOPOLOGY' },
    ],
    modules,
    threads: authoredThreads,
    tutorials,
  };
}

function sortThreads(threads, sortMode) {
  const withScore = threads.map((thread) => {
    const statusScore = {
      TRENDING: 4,
      ACTIVE: 3,
      RESOLVED: 2,
      ARCHIVED: 1,
    }[thread.status] ?? 0;

    return {
      ...thread,
      relevance: thread.replyCount * 10 + statusScore,
    };
  });

  if (sortMode === 'date') {
    return withScore.sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt));
  }

  return withScore.sort((left, right) => right.relevance - left.relevance);
}

function validateAuthPayload(payload, mode) {
  if (!payload.displayName && mode === 'register') {
    return 'Display name is required.';
  }

  if (!payload.email || !emailPattern.test(payload.email)) {
    return 'A valid email address is required.';
  }

  if (!payload.password || payload.password.length < 8) {
    return 'Password must be at least 8 characters.';
  }

  return null;
}

function validateThreadPayload(payload) {
  if (!payload.title || payload.title.trim().length < 10) {
    return 'Thread title must be at least 10 characters.';
  }

  if (!payload.category || payload.category.trim().length < 3) {
    return 'Category is required.';
  }

  if (!payload.summary || payload.summary.trim().length < 24) {
    return 'Thread summary must be at least 24 characters.';
  }

  return null;
}

function validateTutorialPayload(payload) {
  if (!payload.title || payload.title.trim().length < 8) {
    return 'Tutorial title must be at least 8 characters.';
  }

  if (!payload.summary || payload.summary.trim().length < 24) {
    return 'Tutorial summary must be at least 24 characters.';
  }

  if (!payload.category || payload.category.trim().length < 3) {
    return 'Category is required.';
  }

  if (!payload.level || payload.level.trim().length < 3) {
    return 'Level is required.';
  }

  return null;
}

function getGoogleClientIds() {
  return (process.env.GOOGLE_CLIENT_ID ?? process.env.VITE_GOOGLE_CLIENT_ID ?? '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean);
}

async function verifyGoogleCredential(credential) {
  if (!credential || typeof credential !== 'string') {
    throw new Error('Google credential is required.');
  }

  const clientIds = getGoogleClientIds();
  if (clientIds.length === 0) {
    throw new Error('Google auth is not configured on the server.');
  }

  const response = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`);
  let payload = null;

  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok || !payload) {
    throw new Error('Google token verification failed.');
  }

  const audience = typeof payload.aud === 'string' ? payload.aud.trim() : '';
  if (!clientIds.includes(audience)) {
    throw new Error('Google token audience mismatch.');
  }

  if (payload.iss !== 'accounts.google.com' && payload.iss !== 'https://accounts.google.com') {
    throw new Error('Google token issuer mismatch.');
  }

  if (payload.email_verified !== true && payload.email_verified !== 'true') {
    throw new Error('Google account email is not verified.');
  }

  if (typeof payload.sub !== 'string' || typeof payload.email !== 'string') {
    throw new Error('Google account data is incomplete.');
  }

  const email = payload.email.trim().toLowerCase();
  const fallbackName = email.split('@')[0];

  return {
    email,
    subject: payload.sub,
    displayName:
      (typeof payload.name === 'string' && payload.name.trim()) ||
      (typeof payload.given_name === 'string' && payload.given_name.trim()) ||
      fallbackName,
    avatarUrl: typeof payload.picture === 'string' && payload.picture.trim() ? payload.picture.trim() : null,
  };
}

function maybeServeStaticAsset(res, pathname) {
  if (pathname.startsWith('/api')) {
    return false;
  }

  const requestedPath = pathname === '/' ? '/index.html' : pathname;
  const absolutePath = path.join(DIST_DIR, requestedPath);
  const normalizedPath = path.normalize(absolutePath);

  if (!normalizedPath.startsWith(path.normalize(DIST_DIR))) {
    sendJson(res, 403, { error: 'Forbidden.' });
    return true;
  }

  return fs
    .readFile(normalizedPath)
    .then((contents) => {
      const extension = path.extname(normalizedPath);
      res.writeHead(200, {
        'Content-Type': contentTypes[extension] ?? 'application/octet-stream',
      });
      res.end(contents);
      return true;
    })
    .catch(async () => {
      try {
        const indexHtml = await fs.readFile(path.join(DIST_DIR, 'index.html'));
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
        });
        res.end(indexHtml);
      } catch {
        sendJson(res, 404, { error: 'Not found.' });
      }
      return true;
    });
}

async function handleRequest(req, res) {
  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
  const pathname = url.pathname;

  if (req.method === 'GET' && !pathname.startsWith('/api')) {
    await maybeServeStaticAsset(res, pathname);
    return;
  }

  if (pathname === '/api/health' && req.method === 'GET') {
    const store = await loadStore();
    sendJson(res, 200, {
      ok: true,
      now: new Date().toISOString(),
      userCount: store.users.length,
      threadCount: store.forumThreads.length,
      tutorialCount: store.tutorials.length,
    });
    return;
  }

  if (pathname === '/api/stats' && req.method === 'GET') {
    const store = await loadStore();
    sendJson(res, 200, {
      docs: 10,
      threads: store.forumThreads.length,
      tutorials: store.tutorials.length,
      operators: store.users.length,
    });
    return;
  }

  if (pathname === '/api/auth/session' && req.method === 'GET') {
    const store = await loadStore();
    const user = getCurrentUser(store, req);
    sendJson(res, 200, {
      authenticated: Boolean(user),
      user: user ? sanitizeUser(user) : null,
    });
    return;
  }

  if (pathname === '/api/auth/register' && req.method === 'POST') {
    const payload = await readJsonBody(req);
    const validationError = validateAuthPayload(payload, 'register');

    if (validationError) {
      sendJson(res, 400, { error: validationError });
      return;
    }

    const email = payload.email.trim().toLowerCase();
    const displayName = payload.displayName.trim();
    const sessionToken = randomBytes(32).toString('hex');

    const user = await updateStore(async (store) => {
      const existingUser = store.users.find((candidate) => candidate.email === email);
      if (existingUser) {
        throw new Error(
          existingUser.googleSubject
            ? 'An account with that email already exists. Sign in with Google.'
            : 'An account with that email already exists.',
        );
      }

      const passwordRecord = createPasswordRecord(payload.password);
      const nextUser = {
        id: randomUUID(),
        displayName,
        email,
        createdAt: new Date().toISOString(),
        modules: createDefaultModules(),
        ...passwordRecord,
      };

      store.users.push(nextUser);
      store.sessions.push({
        id: randomUUID(),
        userId: nextUser.id,
        tokenHash: hashToken(sessionToken),
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + SESSION_TTL_MS).toISOString(),
      });

      return nextUser;
    });

    sendJson(
      res,
      201,
      {
        authenticated: true,
        user: sanitizeUser(user),
      },
      {
        'Set-Cookie': serializeCookie(SESSION_COOKIE, sessionToken),
      },
    );
    return;
  }

  if (pathname === '/api/auth/login' && req.method === 'POST') {
    const payload = await readJsonBody(req);
    const validationError = validateAuthPayload(payload, 'login');

    if (validationError) {
      sendJson(res, 400, { error: validationError });
      return;
    }

    const email = payload.email.trim().toLowerCase();
    const sessionToken = randomBytes(32).toString('hex');

    const user = await updateStore(async (store) => {
      const existingUser = store.users.find((candidate) => candidate.email === email);
      if (!existingUser) {
        throw new Error('Invalid email or password.');
      }

      if (!existingUser.passwordHash || !existingUser.passwordSalt) {
        throw new Error('This account uses Google sign-in.');
      }

      if (!verifyPassword(payload.password, existingUser)) {
        throw new Error('Invalid email or password.');
      }

      store.sessions = store.sessions.filter((session) => session.userId !== existingUser.id);
      store.sessions.push({
        id: randomUUID(),
        userId: existingUser.id,
        tokenHash: hashToken(sessionToken),
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + SESSION_TTL_MS).toISOString(),
      });

      return existingUser;
    });

    sendJson(
      res,
      200,
      {
        authenticated: true,
        user: sanitizeUser(user),
      },
      {
        'Set-Cookie': serializeCookie(SESSION_COOKIE, sessionToken),
      },
    );
    return;
  }

  if (pathname === '/api/auth/google' && req.method === 'POST') {
    const payload = await readJsonBody(req);
    const googleUser = await verifyGoogleCredential(payload.credential);
    const sessionToken = randomBytes(32).toString('hex');

    const user = await updateStore(async (store) => {
      const existingBySubject = store.users.find((candidate) => candidate.googleSubject === googleUser.subject) ?? null;
      const existingByEmail = store.users.find((candidate) => candidate.email === googleUser.email) ?? null;

      if (
        existingBySubject &&
        existingBySubject.email !== googleUser.email &&
        existingByEmail &&
        existingByEmail.id !== existingBySubject.id
      ) {
        throw new Error('Google account is already linked to another user.');
      }

      if (existingByEmail && existingByEmail.googleSubject && existingByEmail.googleSubject !== googleUser.subject) {
        throw new Error('This email is already linked to a different Google account.');
      }

      const now = new Date().toISOString();
      const nextUser = existingBySubject ?? existingByEmail;

      if (nextUser) {
        nextUser.email = googleUser.email;
        nextUser.displayName = nextUser.displayName || googleUser.displayName;
        nextUser.googleSubject = googleUser.subject;
        nextUser.avatarUrl = googleUser.avatarUrl;
      } else {
        store.users.push({
          id: randomUUID(),
          displayName: googleUser.displayName,
          email: googleUser.email,
          avatarUrl: googleUser.avatarUrl,
          googleSubject: googleUser.subject,
          createdAt: now,
          modules: createDefaultModules(),
        });
      }

      const signedInUser =
        nextUser ?? store.users.find((candidate) => candidate.googleSubject === googleUser.subject);

      store.sessions = store.sessions.filter((session) => session.userId !== signedInUser.id);
      store.sessions.push({
        id: randomUUID(),
        userId: signedInUser.id,
        tokenHash: hashToken(sessionToken),
        createdAt: now,
        expiresAt: new Date(Date.now() + SESSION_TTL_MS).toISOString(),
      });

      return signedInUser;
    });

    sendJson(
      res,
      200,
      {
        authenticated: true,
        user: sanitizeUser(user),
      },
      {
        'Set-Cookie': serializeCookie(SESSION_COOKIE, sessionToken),
      },
    );
    return;
  }

  if (pathname === '/api/auth/logout' && req.method === 'POST') {
    const store = await loadStore();
    const session = getSessionRecord(store, req);

    if (session) {
      await updateStore(async (nextStore) => {
        nextStore.sessions = nextStore.sessions.filter((candidate) => candidate.id !== session.id);
      });
    }

    sendJson(
      res,
      200,
      { authenticated: false, user: null },
      { 'Set-Cookie': clearCookie(SESSION_COOKIE) },
    );
    return;
  }

  if (pathname === '/api/profile' && req.method === 'GET') {
    const store = await loadStore();
    const user = getCurrentUser(store, req);

    if (!user) {
      sendJson(res, 401, { error: 'Authentication required.' });
      return;
    }

    sendJson(res, 200, buildProfilePayload(store, user));
    return;
  }

  if (pathname === '/api/profile/modules' && req.method === 'POST') {
    const payload = await readJsonBody(req);

    if (!payload.moduleId) {
      sendJson(res, 400, { error: 'Module id is required.' });
      return;
    }

    const store = await loadStore();
    const user = getCurrentUser(store, req);

    if (!user) {
      sendJson(res, 401, { error: 'Authentication required.' });
      return;
    }

    const updatedUser = await updateStore(async (nextStore) => {
      const currentUser = nextStore.users.find((candidate) => candidate.id === user.id);
      currentUser.modules = (currentUser.modules ?? createDefaultModules()).map((module) =>
        module.id === payload.moduleId
          ? {
              ...module,
              status: module.status === 'CLEARED' ? 'PENDING' : 'CLEARED',
              completedAt: module.status === 'CLEARED' ? null : new Date().toISOString(),
            }
          : module,
      );

      return currentUser;
    });

    sendJson(res, 200, buildProfilePayload(await loadStore(), updatedUser));
    return;
  }

  if (pathname === '/api/tutorials' && req.method === 'POST') {
    const payload = await readJsonBody(req);
    const validationError = validateTutorialPayload(payload);

    if (validationError) {
      sendJson(res, 400, { error: validationError });
      return;
    }

    const store = await loadStore();
    const user = getCurrentUser(store, req);

    if (!user) {
      sendJson(res, 401, { error: 'Authentication required.' });
      return;
    }

    const tutorial = await updateStore(async (nextStore) => {
      const createdTutorial = {
        id: randomUUID(),
        title: payload.title.trim(),
        summary: payload.summary.trim(),
        category: payload.category.trim(),
        level: payload.level.trim(),
        authorId: user.id,
        authorName: user.displayName,
        createdAt: new Date().toISOString(),
      };

      nextStore.tutorials.unshift(createdTutorial);
      return createdTutorial;
    });

    sendJson(res, 201, tutorial);
    return;
  }

  if (pathname === '/api/forum/threads' && req.method === 'GET') {
    const store = await loadStore();
    const search = url.searchParams.get('search')?.trim().toLowerCase() ?? '';
    const sort = url.searchParams.get('sort') === 'date' ? 'date' : 'relevance';
    const filteredThreads = store.forumThreads.filter((thread) => {
      if (!search) {
        return true;
      }

      const haystack = [
        thread.title,
        thread.summary,
        thread.category,
        thread.authorName,
        ...(thread.tags ?? []),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(search);
    });

    sendJson(res, 200, {
      threads: sortThreads(filteredThreads, sort),
    });
    return;
  }

  if (pathname === '/api/forum/threads' && req.method === 'POST') {
    const payload = await readJsonBody(req);
    const validationError = validateThreadPayload(payload);

    if (validationError) {
      sendJson(res, 400, { error: validationError });
      return;
    }

    const store = await loadStore();
    const user = getCurrentUser(store, req);

    if (!user) {
      sendJson(res, 401, { error: 'Authentication required.' });
      return;
    }

    const thread = await updateStore(async (nextStore) => {
      const createdThread = {
        id: randomUUID(),
        category: payload.category.trim(),
        title: payload.title.trim(),
        summary: payload.summary.trim(),
        authorId: user.id,
        authorName: user.displayName,
        replyCount: 0,
        status: 'ACTIVE',
        tags: Array.isArray(payload.tags)
          ? payload.tags
              .map((tag) => String(tag).trim().toLowerCase())
              .filter(Boolean)
              .slice(0, 5)
          : [],
        createdAt: new Date().toISOString(),
      };

      nextStore.forumThreads.unshift(createdThread);
      return createdThread;
    });

    sendJson(res, 201, thread);
    return;
  }

  sendJson(res, 404, { error: 'Route not found.' });
}

const server = createServer(async (req, res) => {
  try {
    await handleRequest(req, res);
  } catch (error) {
    const message = error instanceof SyntaxError ? 'Malformed JSON payload.' : error.message;
    const statusCode = message === 'Payload too large.' ? 413 : 400;
    sendJson(res, statusCode, { error: message });
  }
});

server.listen(process.env.PORT ?? DEFAULT_PORT, () => {
  console.log(`CommIoT API listening on http://localhost:${process.env.PORT ?? DEFAULT_PORT}`);
});
