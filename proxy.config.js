// Dev-server proxy for `yarn startdev` (ng serve).
// Forwards /api to the backend. The default is the PortfolioSiteBackend stack
// running locally with DOMAIN=localhost, where its Caddy serves the API on
// https://localhost (with a self-signed certificate, hence secure: false).
// Override with BACKEND_URL.
const backendUrl = process.env.BACKEND_URL || 'https://localhost';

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
