export const repo = 'https://github.com/rock-candy-labs/rock-candy';
export const install = 'curl -fsSL https://raw.githubusercontent.com/rock-candy-labs/rock-candy/main/scripts/install.sh | sh';

/** A path inside the site, whatever address it is published at. */
export const link = (path = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + path;
