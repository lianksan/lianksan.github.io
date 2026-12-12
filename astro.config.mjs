// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Dev-сервер Vite отвечает 304 на запрос видео с Range + If-None-Match, а Safari такой ответ для <video> не принимает:
 * видео то грузится, то нет, и не зацикливается. Для .mp4 убираем условные заголовки — всегда отдаётся 206.
 * Только dev: на хостинге (GitHub Pages) диапазоны работают штатно.
 */
const videoRangeFix = {
  name: 'video-range-fix',
  /** @param {import('vite').ViteDevServer} server */
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url && /\.mp4(\?|$)/.test(req.url)) {
        delete req.headers['if-none-match'];
        delete req.headers['if-modified-since'];
      }
      next();
    });
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://lianksan.github.io',
  vite: { plugins: [videoRangeFix] },
});
