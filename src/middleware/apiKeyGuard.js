export function apiKeyGuard(req, res, next) {
  const configured = process.env.API_KEY && process.env.API_KEY !== 'change-me';
  if (!configured) return next(); // no API key set → open (dev convenience)

  const auth = req.headers['authorization'] || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;

  if (token === process.env.API_KEY) return next();
  return res.status(401).json({ error: 'Unauthorized' });
}
