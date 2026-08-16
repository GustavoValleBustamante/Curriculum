/**
 * projects.json only stores bare filenames (e.g. "inventario.webp"). This
 * resolves a filename to the actual bundled asset URL so Vite still
 * optimizes/hashes the file, instead of serving it unprocessed from public/.
 */
const modules = import.meta.glob<{ default: string }>(
  "../assets/{images,gifs}/**/*.{png,jpg,jpeg,webp,svg,gif}",
  { eager: true },
);

const filenameToUrl = new Map<string, string>();
for (const path in modules) {
  const filename = path.split("/").pop()!;
  filenameToUrl.set(filename, modules[path].default);
}

export function resolveAsset(filename: string): string | undefined {
  return filenameToUrl.get(filename);
}
