import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '18mb' }));

  app.post('/api/animate-dish', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({
          error:
            'Falta configurar GEMINI_API_KEY con una clave habilitada para generación de video en Settings > Secrets.',
        });
      }

      const { imageBase64, mimeType, aspectRatio, prompt } = req.body ?? {};
      if (!imageBase64 || typeof imageBase64 !== 'string') {
        return res.status(400).json({ error: 'Se requiere una imagen válida en base64.' });
      }

      const safeAspectRatio = aspectRatio === '9:16' ? '9:16' : '16:9';
      const safeMimeType =
        typeof mimeType === 'string' && mimeType.startsWith('image/')
          ? mimeType
          : 'image/jpeg';
      const safePrompt =
        typeof prompt === 'string' && prompt.trim().length > 0
          ? prompt.trim()
          : 'Cinematic slow camera push-in over this festive gourmet dish with warm candlelight and gentle steam.';

      const ai = new GoogleGenAI({ apiKey });

      const interaction = await ai.interactions.create(
        {
          model: 'gemini-omni-1.2-flash',
          input: [
            {
              type: 'image',
              mime_type: safeMimeType,
              data: imageBase64,
            },
            {
              type: 'text',
              text: safePrompt,
            },
          ],
          background: false,
          store: false,
          stream: false,
          response_format: {
            type: 'video',
            aspect_ratio: safeAspectRatio,
          },
        },
        { timeout: 300000 }
      );

      const videoPart = interaction.output_video;
      if (!videoPart) {
        return res.status(502).json({
          error: 'El servicio de video no devolvió un archivo de video en la respuesta.',
        });
      }

      if (videoPart.data) {
        const videoMime = videoPart.mime_type || 'video/mp4';
        return res.json({
          videoDataUrl: `data:${videoMime};base64,${videoPart.data}`,
          mimeType: videoMime,
        });
      }

      if (videoPart.uri) {
        const remoteResp = await fetch(videoPart.uri, {
          headers: { 'x-goog-api-key': apiKey },
        });
        if (!remoteResp.ok) {
          return res.status(502).json({
            error: `No se pudo descargar el video generado (${remoteResp.status}).`,
          });
        }
        const arrayBuffer = await remoteResp.arrayBuffer();
        const base64Video = Buffer.from(arrayBuffer).toString('base64');
        const videoMime = videoPart.mime_type || 'video/mp4';
        return res.json({
          videoDataUrl: `data:${videoMime};base64,${base64Video}`,
          mimeType: videoMime,
        });
      }

      return res.status(502).json({
        error: 'La respuesta no incluyó contenido de video descargable.',
      });
    } catch (error: unknown) {
      const errObj = error as { status?: number; message?: string };
      const status = typeof errObj?.status === 'number' ? errObj.status : 500;
      const message =
        errObj?.message ||
        'Ocurrió un error al comunicarse con el servicio de generación de video.';
      return res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
