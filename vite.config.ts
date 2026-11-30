import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import type {IncomingMessage, ServerResponse} from 'http';
import {defineConfig} from 'vite';

function isValidRootRoute(urlPath: string | undefined): boolean {
  if (!urlPath) return true;
  const pathname = urlPath.split('?')[0];
  return pathname === '/' || pathname === '/index.html';
}

function isStaticOrInternalAsset(urlPath: string | undefined): boolean {
  if (!urlPath) return false;
  const pathname = urlPath.split('?')[0];
  return (
    pathname.startsWith('/assets/') ||
    pathname.startsWith('/src/') ||
    pathname.startsWith('/@') ||
    pathname.startsWith('/node_modules/') ||
    pathname.includes('.')
  );
}

export default defineConfig(() => {
  return {
    base: '/',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'custom-404-html-generator',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          const indexHtmlPath = path.join(distDir, 'index.html');
          const notFoundHtmlPath = path.join(distDir, '404.html');
          if (fs.existsSync(indexHtmlPath)) {
            const html = fs
              .readFileSync(indexHtmlPath, 'utf-8')
              .replace(/<title>.*?<\/title>/, '<title>404 — Delivery Not Found · The Last Post</title>');
            fs.writeFileSync(notFoundHtmlPath, html, 'utf-8');
          }
        },
      },
      {
        name: 'dev-and-preview-404-handler',
        configureServer(server) {
          server.middlewares.use((req: IncomingMessage, res: ServerResponse, next) => {
            const accept = req.headers.accept || '*/*';
            const isHtmlNav = accept.includes('text/html') || accept.includes('*/*');
            if (
              (req.method === 'GET' || req.method === 'HEAD') &&
              isHtmlNav &&
              !isValidRootRoute(req.url) &&
              !isStaticOrInternalAsset(req.url)
            ) {
              const indexHtml = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
              server
                .transformIndexHtml(req.url || '/404', indexHtml)
                .then((html) => {
                  const notFoundHtml = html.replace(
                    /<title>.*?<\/title>/,
                    '<title>404 — Delivery Not Found · The Last Post</title>',
                  );
                  res.statusCode = 404;
                  res.setHeader('Content-Type', 'text/html');
                  res.end(req.method === 'HEAD' ? undefined : notFoundHtml);
                })
                .catch(next);
              return;
            }
            next();
          });
        },
        configurePreviewServer(server) {
          server.middlewares.use((req: IncomingMessage, res: ServerResponse, next) => {
            const urlPath = req.url?.split('?')[0];
            if (
              (req.method === 'GET' || req.method === 'HEAD') &&
              !isValidRootRoute(req.url) &&
              !isStaticOrInternalAsset(req.url) &&
              urlPath
            ) {
              const notFoundPath = path.resolve(__dirname, 'dist/404.html');
              if (fs.existsSync(notFoundPath)) {
                res.statusCode = 404;
                res.setHeader('Content-Type', 'text/html');
                res.end(req.method === 'HEAD' ? undefined : fs.readFileSync(notFoundPath, 'utf-8'));
                return;
              }
            }
            next();
          });
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
