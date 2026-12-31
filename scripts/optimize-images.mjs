// Makes a small WebP copy of every photo the site uses, so pages never have to
// download the 1-2 MB PNG originals from cloud storage.
//
//   npm run images                 only photos that don't have a copy yet
//   npm run images -- --from DIR   read originals from DIR before downloading
//
// It also runs before every build. A photo that can't be processed is skipped
// with a warning, and the site keeps using its original.
import { mkdir, readdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src");
const OUT = path.join(ROOT, "public/images");
const MANIFEST = path.join(SRC, "lib/optimized-images.json");
const PHOTO_URL =
  /https:\/\/vibe\.filesafe\.space\/\d+\/attachments\/([0-9a-f-]{36})\.(?:png|jpe?g|webp)/g;
const CARD_SIZE = 640; // product cards and logo
const PAGE_SIZE = 1280; // large photos placed directly in src/routes
const CONCURRENCY = 6;

const fromFlag = process.argv.indexOf("--from");
const fromDir = fromFlag > -1 ? process.argv[fromFlag + 1] : undefined;

async function findPhotos() {
  const photos = new Map();
  for (const entry of await readdir(SRC, { recursive: true })) {
    if (!/\.tsx?$/.test(entry)) continue;
    const size = entry.startsWith("routes") ? PAGE_SIZE : CARD_SIZE;
    const text = await readFile(path.join(SRC, entry), "utf8");
    for (const [url, id] of text.matchAll(PHOTO_URL)) {
      photos.set(id, { id, url, size: Math.max(size, photos.get(id)?.size ?? 0) });
    }
  }
  return [...photos.values()];
}

async function readOriginal(url) {
  if (fromDir) {
    const local = await readFile(path.join(fromDir, path.basename(url))).catch(() => null);
    if (local) return local;
  }
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const photos = await findPhotos();
  const done = new Set(await readdir(OUT));
  const todo = photos.filter((p) => !done.has(`${p.id}.webp`));

  if (todo.length > 0) {
    const { default: sharp } = await import("sharp");
    const worker = async () => {
      for (let photo = todo.pop(); photo; photo = todo.pop()) {
        const file = path.join(OUT, `${photo.id}.webp`);
        try {
          const webp = await sharp(await readOriginal(photo.url))
            .rotate()
            .resize({
              width: photo.size,
              height: photo.size,
              fit: "inside",
              withoutEnlargement: true,
            })
            .webp({ quality: 80, effort: 5 })
            .toBuffer();
          await writeFile(`${file}.tmp`, webp);
          await rename(`${file}.tmp`, file);
          done.add(`${photo.id}.webp`);
        } catch (error) {
          console.warn(`[images] skipped ${photo.url}: ${error.message}`);
        }
      }
    };
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  }

  const ready = photos.map((p) => p.id).filter((id) => done.has(`${id}.webp`));
  await writeFile(MANIFEST, JSON.stringify(ready.sort(), null, 2) + "\n");
  console.log(`[images] ${ready.length} of ${photos.length} photos have a fast copy`);
}

// Never fail a build over a photo: the site falls back to the original.
main().catch((error) => console.warn(`[images] ${error.message}`));
