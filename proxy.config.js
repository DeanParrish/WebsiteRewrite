// Dev-server proxy for `yarn startdev` (ng serve).
// Forwards /api to the backend; defaults to PortfolioSiteBackend running in
// Docker on this machine (host port 2001). Override with BACKEND_URL.
const backendUrl = process.env.BACKEND_URL || 'http://localhost:2001';

module.exports = {
  '/api': {
    target: backendUrl,
    secure: false,
    changeOrigin: true,
    logLevel: 'info',
  },
  '/__': {
    target: 'http://localhost:3100',
    secure: false,
  },
};
