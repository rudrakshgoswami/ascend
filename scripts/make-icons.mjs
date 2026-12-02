// Rasterises the two source SVGs into the PNGs the web app manifest points at.
// Re-run with `npm run icons` after editing public/icon.svg or public/icon-maskable.svg.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const pub = fileURLToPath(new URL('../public/', import.meta.url))

const TARGETS = [
  { from: 'icon.svg', to: 'icon-192.png', size: 192 },
  { from: 'icon.svg', to: 'icon-512.png', size: 512 },
  { from: 'icon-maskable.svg', to: 'icon-maskable-512.png', size: 512 },
]

for (const { from, to, size } of TARGETS) {
  const svg = await readFile(pub + from)
  const png = await sharp(svg, { density: 384 })
    .resize(size, size, { fit: 'contain', background: { r: 11, g: 11, b: 13, alpha: 1 } })
    .png({ compressionLevel: 9 })
    .toBuffer()
  await writeFile(pub + to, png)
  console.log(`${to.padEnd(24)} ${size}×${size}  ${(png.length / 1024).toFixed(1)} kB`)
}
