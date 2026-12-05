// Thin wrapper over fetch. The session lives in an httpOnly cookie, so requests just include credentials.
async function request(method, path, body) {
  let res;
  try {
    res = await fetch(`/api${path}`, {
      method,
      credentials: 'include',
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (cause) {
    // Offline, or the server is down: say so plainly. The technical detail goes to the console.
    console.error(cause);
    const err = new Error('Leadsmith can’t reach the server. Check your connection, then try again.');
    err.status = 0;
    throw err;
  }
  const isJson = res.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await res.json().catch(() => null) : null;
  if (!res.ok) {
    const plain = res.status === 404 ? 'This isn’t here any more. It may have been deleted.'
      : res.status >= 500 ? 'Something went wrong on our side. Nothing was lost. Try again in a minute.'
      : 'That didn’t work. Try again.';
    const err = new Error(data?.error || plain);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  get: (path) => request('GET', path),
  post: (path, body = {}) => request('POST', path, body),
  patch: (path, body) => request('PATCH', path, body),
  del: (path) => request('DELETE', path),
};

// PDFs are served by the API; they open in a new tab so the browser's viewer handles them.
export const pdfUrl = (path) => `/api${path}`;
