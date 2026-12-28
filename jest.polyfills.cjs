// Use Node's standards-compliant URL in Jest; Expo Router's fallback targets mobile.
const { URL, URLSearchParams } = require('node:url');
globalThis.URL = URL;
globalThis.URLSearchParams = URLSearchParams;
