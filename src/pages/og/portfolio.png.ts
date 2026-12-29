import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';
import { SITE } from '../../consts';

// Build-time Open Graph image. Keep the colors aligned with global.css.
const require = createRequire(import.meta.url);
const font = (pkgPath: string) => readFile(require.resolve(pkgPath));

const [interRegular, interSemibold] = await Promise.all([
  font('@fontsource/inter/files/inter-latin-400-normal.woff'),
  font('@fontsource/inter/files/inter-latin-600-normal.woff'),
]);

export const GET: APIRoute = async () => {
  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          backgroundColor: '#f5f2ea',
          padding: '80px 100px',
          fontFamily: 'Inter',
        },
        children: [
          {
            type: 'div',
            props: {
              style: { fontSize: 84, fontWeight: 600, lineHeight: 1.1, color: '#0b1117' },
              children: SITE.title,
            },
          },
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                flexDirection: 'column',
                marginTop: 28,
                fontSize: 36,
                lineHeight: 1.4,
                color: '#59636b',
              },
              children: [
                { type: 'div', props: { children: `${SITE.role}.` } },
                {
                  type: 'div',
                  props: { children: 'AI platforms, AI agents and fintech payments.' },
                },
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Inter', data: interRegular, weight: 400, style: 'normal' },
        { name: 'Inter', data: interSemibold, weight: 600, style: 'normal' },
      ],
    },
  );

  const png = await sharp(Buffer.from(svg)).png().toBuffer();

  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png' },
  });
};
