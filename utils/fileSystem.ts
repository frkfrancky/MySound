/**
 * fileSystem.ts
 *
 * File System Access API — Chrome / Edge / Opera uniquement.
 * Permet d'écrire les fichiers audio et images directement dans le dossier
 * assets/ de l'application depuis l'interface web d'administration.
 *
 * Workflow :
 *  1. selectAssetsDir()  → demande l'accès au dossier assets/ du projet
 *  2. writeAudioFile()   → copie un fichier dans assets/audio/<path>
 *  3. writeImageFile()   → copie un fichier dans assets/images/<path>
 */

import { Platform } from 'react-native';

// ─── Handle global (session uniquement, non sérialisable) ───────────────────

let _assetsDir: FileSystemDirectoryHandle | null = null;

// ─── Support ─────────────────────────────────────────────────────────────────

export function isFileSystemSupported(): boolean {
  return (
    Platform.OS === 'web' &&
    typeof window !== 'undefined' &&
    'showDirectoryPicker' in window
  );
}

export function hasAssetsDir(): boolean {
  return _assetsDir !== null;
}

export function getAssetsDirName(): string | null {
  return _assetsDir?.name ?? null;
}

// ─── Sélection du dossier assets ─────────────────────────────────────────────

export async function selectAssetsDir(): Promise<'ok' | 'cancelled' | 'unsupported'> {
  if (!isFileSystemSupported()) return 'unsupported';
  try {
    _assetsDir = await (window as any).showDirectoryPicker({
      mode: 'readwrite',
      id: 'blog-music-assets',
      startIn: 'documents',
    });
    return 'ok';
  } catch (e: any) {
    if (e?.name === 'AbortError') return 'cancelled';
    console.warn('selectAssetsDir', e);
    return 'unsupported';
  }
}

export function clearAssetsDir(): void {
  _assetsDir = null;
}

/** Vérifie si un fichier image existe dans assets/images/<relativePath> */
export async function imageExists(relativePath: string): Promise<boolean> {
  if (!_assetsDir) return false;
  try {
    const parts = `images/${relativePath}`.split('/');
    const filename = parts.pop()!;
    let dir: FileSystemDirectoryHandle = _assetsDir;
    for (const part of parts) {
      dir = await dir.getDirectoryHandle(part);
    }
    await dir.getFileHandle(filename);
    return true;
  } catch {
    return false;
  }
}

/** Vérifie si un fichier audio existe dans assets/audio/<relativePath> */
export async function audioExists(relativePath: string): Promise<boolean> {
  if (!_assetsDir) return false;
  try {
    const parts = `audio/${relativePath}`.split('/');
    const filename = parts.pop()!;
    let dir: FileSystemDirectoryHandle = _assetsDir;
    for (const part of parts) {
      dir = await dir.getDirectoryHandle(part);
    }
    await dir.getFileHandle(filename);
    return true;
  } catch {
    return false;
  }
}

// ─── Helpers internes ────────────────────────────────────────────────────────

async function mkdirp(
  root: FileSystemDirectoryHandle,
  subpath: string,
): Promise<FileSystemDirectoryHandle> {
  let dir: FileSystemDirectoryHandle = root;
  for (const part of subpath.split('/').filter(Boolean)) {
    dir = await dir.getDirectoryHandle(part, { create: true });
  }
  return dir;
}

async function writeFile(
  root: FileSystemDirectoryHandle,
  topDir: string,
  relativePath: string, // e.g. "alb-26-1/t1-full.mp3"
  file: File,
): Promise<boolean> {
  try {
    const parts = relativePath.split('/');
    const filename = parts.pop()!;
    const baseDir = await mkdirp(root, topDir);
    const dir = parts.length > 0 ? await mkdirp(baseDir, parts.join('/')) : baseDir;
    const fileHandle = await dir.getFileHandle(filename, { create: true });
    const writable = await fileHandle.createWritable();
    await writable.write(file);
    await writable.close();
    return true;
  } catch (e) {
    console.error(`writeFile ${topDir}/${relativePath}`, e);
    return false;
  }
}

// ─── API publique ─────────────────────────────────────────────────────────────

/**
 * Copie un fichier audio dans assets/audio/<relativePath>
 * ex: relativePath = "alb-26-1/t1-full.mp3"
 */
export async function writeAudioFile(relativePath: string, file: File): Promise<boolean> {
  if (!_assetsDir) return false;
  return writeFile(_assetsDir, 'audio', relativePath, file);
}

/**
 * Copie une image dans assets/images/<relativePath>
 * ex: relativePath = "covers/alb-26-1.jpg"
 */
export async function writeImageFile(relativePath: string, file: File): Promise<boolean> {
  if (!_assetsDir) return false;
  return writeFile(_assetsDir, 'images', relativePath, file);
}

/**
 * Ouvre un sélecteur de fichier natif et retourne le fichier choisi
 */
export function pickFile(accept: string): Promise<File | null> {
  return new Promise(resolve => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = accept;
    input.onchange = () => resolve(input.files?.[0] ?? null);
    input.oncancel = () => resolve(null);
    input.click();
  });
}
