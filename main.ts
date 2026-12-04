// A make.fun news-image entry for Friday 4 December 2026. This program ships the
// finished front page as entry.png beside itself and copies it, byte for byte, into
// the output directory named by the MAKEFUN_OUTPUT_DIR environment variable, falling
// back to /output when the variable is unset. Node 22, standard library only, no network.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const sourceUrl = new URL('./entry.png', import.meta.url);
const maxBytes = 1048576; // the gate's 1 MiB cap

function die(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

if (!existsSync(sourceUrl)) {
  die(`image is missing: ${sourceUrl.pathname} does not exist`);
}

const sourceStat = statSync(sourceUrl);
if (!sourceStat.isFile()) die('the source is not a regular file');

const bytes = readFileSync(sourceUrl);
if (bytes.length < 1) die('the image is empty');
if (bytes.length > maxBytes) die(`the image is ${bytes.length} bytes, over the 1 MiB cap`);

const isPng =
  bytes.length >= 8 &&
  bytes[0] === 0x89 &&
  bytes[1] === 0x50 &&
  bytes[2] === 0x4e &&
  bytes[3] === 0x47 &&
  bytes[4] === 0x0d &&
  bytes[5] === 0x0a &&
  bytes[6] === 0x1a &&
  bytes[7] === 0x0a;
const isJpeg = bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;

if (!isPng && !isJpeg) die('the image is neither a PNG nor a JPEG (by its first bytes)');

const size = pictureSize(bytes);
if (size === null) die('the image dimensions cannot be read from its header');
if (size.width < 1 || size.height < 1) die('the image has invalid dimensions');
if (size.width > 1024 || size.height > 1024) {
  die(`the image is ${size.width}x${size.height} pixels, over the 1024x1024 cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, 'entry.png');
copyFileSync(sourceUrl, outPath);

const copied = readFileSync(outPath);
if (copied.length !== bytes.length || !copied.equals(bytes)) {
  die(`the copy did not verify: ${outPath} differs from the source image`);
}

console.log(`main.ts: copied entry.png (${bytes.length} bytes) to ${outPath}`);

/** Width and height in pixels of a PNG or JPEG from its header bytes, or null when unreadable. */
function pictureSize(b: Uint8Array): { width: number; height: number } | null {
  const u16 = (at: number): number => ((b[at]! << 8) | b[at + 1]!) >>> 0;
  const u32 = (at: number): number =>
    ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;
  if (
    b.length >= 24 &&
    b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 &&
    b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a &&
    b[12] === 0x49 && b[13] === 0x48 && b[14] === 0x44 && b[15] === 0x52
  ) {
    return { width: u32(16), height: u32(20) };
  }
  // A JPEG: walk its segments to the first frame header (SOF0-SOF15, minus DHT, JPG and DAC).
  if (b.length < 3 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    if (marker === 0xff) {
      at += 1;
    } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      at += 2;
    } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: u16(at + 7), height: u16(at + 5) };
    } else if (marker === 0xd9 || marker === 0xda) {
      return null;
    } else {
      at += 2 + u16(at + 2);
    }
  }
  return null;
}
