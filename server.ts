import express, { Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

async function startServer() {
  const app = express();

  // Preserve legacy redirect handler for /undangan-resepsi
  app.get('/undangan-resepsi*', (req: Request, res: Response) => {
    const subPath = req.originalUrl.replace(/^\/undangan-resepsi/, '');
    res.redirect(301, `https://luxury-undangan-resepsi.vercel.app${subPath}`);
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, host: HOST, port: PORT, allowedHosts: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    // Serve static files from public directory
    app.use(express.static(path.join(__dirname, 'public')));

    app.use('*', async (req: Request, res: Response, next) => {
      const url = req.originalUrl;
      if (url.startsWith('/api/')) {
        return next();
      }
      // If requesting a specific static HTML file in public/, let express.static handle it or return 404
      if (url.endsWith('.html') && url !== '/' && url !== '/index.html') {
        const publicFile = path.join(__dirname, 'public', path.basename(url.split('?')[0]));
        if (fs.existsSync(publicFile)) {
          return res.sendFile(publicFile);
        }
      }
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));

    app.get('*', (req: Request, res: Response) => {
      const reqPath = req.path;
      if (reqPath.endsWith('.html') && reqPath !== '/index.html') {
        const filePath = path.join(distPath, path.basename(reqPath));
        if (fs.existsSync(filePath)) {
          return res.sendFile(filePath);
        }
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server running on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
