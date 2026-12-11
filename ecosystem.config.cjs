/**
 * PM2 process file for production on a VPS (behind Caddy/nginx).
 *
 * Next.js loads `.env.local` itself for server secrets. NEXT_PUBLIC_*
 * values are inlined at `npm run build`, so rebuild after changing them.
 *
 *   npm ci && npm run build
 *   pm2 start ecosystem.config.cjs
 *   pm2 save && pm2 startup
 */
module.exports = {
  apps: [
    {
      name: 'wacrm',
      cwd: __dirname,
      script: 'node_modules/next/dist/bin/next',
      args: 'start -H 127.0.0.1 -p 3000',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
        HOSTNAME: '127.0.0.1',
      },
    },
  ],
};
