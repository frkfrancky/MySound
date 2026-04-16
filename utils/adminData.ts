/**
 * adminData.ts
 *
 * Persistence via localStorage (web) ou mémoire session (mobile).
 *
 * Modèle "admin" : audioFile et coverImage sont des chaînes de chemin relatif
 * (ex: "alb-26-1/t1-full.mp3") et non des require(). À l'export on génère les
 * require() correspondants dans le TypeScript final.
 */

import { Platform } from 'react-native';
import { MUSIC_DATA, YearEntry } from '../data/music';

// ─── Types admin (audioFile/coverImage = string | null) ────────────────────

export interface AdminStem {
  id: string;
  name: { fr: string; en: string; mg: string; kr: string };
  color: string;
  icon: string;
  audioFile: string | null; // ex: "alb-26-1/t1-s1.mp3"
}

export interface AdminTrack {
  id: string;
  name: { fr: string; en: string; mg: string; kr: string };
  bpm: number;
  key: string;
  duration: number;
  description: { fr: string; en: string; mg: string; kr: string };
  audioFile: string | null; // ex: "alb-26-1/t1-full.mp3"
  stems: AdminStem[];
}

export interface AdminAlbum {
  id: string;
  title: { fr: string; en: string; mg: string; kr: string };
  category: { fr: string; en: string; mg: string; kr: string };
  color: string;
  coverImage: string | null; // ex: "covers/alb-26-1.jpg"
  tracks: AdminTrack[];
}

export interface AdminYear {
  year: string;
  coverImage: string | null; // ex: "years/2026.jpg"
  albums: AdminAlbum[];
}

// ─── Clé de stockage ───────────────────────────────────────────────────────

const STORAGE_KEY = 'admin_music_data_v1';

// ─── Convertir MUSIC_DATA → AdminYear[] (strip require(), garder metadata) ─

export function staticToAdmin(): AdminYear[] {
  return (MUSIC_DATA as YearEntry[]).map(year => ({
    year: year.year,
    coverImage: null,
    albums: year.albums.map(album => ({
      id: album.id,
      title: { ...album.title } as any,
      category: { ...album.category } as any,
      color: album.color,
      coverImage: null,
      tracks: album.tracks.map(track => ({
        id: track.id,
        name: { ...track.name } as any,
        bpm: track.bpm,
        key: track.key,
        duration: track.duration,
        description: { ...track.description } as any,
        audioFile: null,
        stems: track.stems.map(stem => ({
          id: stem.id,
          name: { ...stem.name } as any,
          color: stem.color,
          icon: stem.icon,
          audioFile: null,
        })),
      })),
    })),
  }));
}

// ─── Persistence ──────────────────────────────────────────────────────────

let _memoryCache: AdminYear[] | null = null;

export function loadAdminData(): AdminYear[] {
  try {
    if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as AdminYear[];
    } else if (_memoryCache) {
      return _memoryCache;
    }
  } catch {}
  // First time: seed with static data (without file refs)
  const initial = staticToAdmin();
  saveAdminData(initial);
  return initial;
}

export function saveAdminData(data: AdminYear[]): void {
  try {
    if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } else {
      _memoryCache = data;
    }
  } catch (e) {
    console.warn('adminData: save failed', e);
  }
}

export function resetAdminData(): AdminYear[] {
  const fresh = staticToAdmin();
  saveAdminData(fresh);
  return fresh;
}

// ─── Génération TypeScript ─────────────────────────────────────────────────

function q(s: string) { return `'${s.replace(/'/g, "\\'")}'`; }
function ml(obj: Record<string, string>, indent = 8): string {
  const sp = ' '.repeat(indent);
  return `{ fr: ${q(obj.fr || '')}, en: ${q(obj.en || '')}, mg: ${q(obj.mg || '')}, kr: ${q(obj.kr || '')} }`;
}
function audioRequire(path: string | null, prefix: string): string {
  if (!path) return 'null';
  return `require('${prefix}${path}')`;
}

export function generateTypeScript(data: AdminYear[]): string {
  const lines: string[] = [];
  lines.push(`// ============================================================`);
  lines.push(`// BASE DE DONNÉES — ARCHIVE MUSICALE`);
  lines.push(`// Généré le ${new Date().toLocaleString()}`);
  lines.push(`// ============================================================`);
  lines.push(`// Pour ajouter un fichier audio  : audioFile: require('../assets/audio/[albumId]/[trackId]-full.mp3')`);
  lines.push(`// Pour ajouter un stem           : audioFile: require('../assets/audio/[albumId]/[trackId]-[stemId].mp3')`);
  lines.push(`// Pour ajouter une pochette album: coverImage: require('../assets/images/covers/[albumId].jpg')`);
  lines.push(`// Pour ajouter une image d'année : coverImage: require('../assets/images/years/[year].jpg')`);
  lines.push(`// ============================================================`);
  lines.push(``);
  lines.push(`export type Lang = 'fr' | 'en' | 'mg' | 'kr';`);
  lines.push(`export type MultiLang = Record<Lang, string>;`);
  lines.push(``);
  lines.push(`export interface Stem {`);
  lines.push(`  id: string; name: MultiLang; color: string; icon: string; audioFile: number | null;`);
  lines.push(`}`);
  lines.push(`export interface Track {`);
  lines.push(`  id: string; name: MultiLang; bpm: number; key: string; duration: number;`);
  lines.push(`  description: MultiLang; audioFile: number | null; stems: Stem[];`);
  lines.push(`}`);
  lines.push(`export interface Album {`);
  lines.push(`  id: string; title: MultiLang; category: MultiLang; color: string;`);
  lines.push(`  coverImage: number | null; tracks: Track[];`);
  lines.push(`}`);
  lines.push(`export interface YearEntry {`);
  lines.push(`  year: string; coverImage: any | null; albums: Album[];`);
  lines.push(`}`);
  lines.push(``);
  lines.push(`export const MUSIC_DATA: YearEntry[] = [`);

  for (const year of data) {
    lines.push(`  {`);
    lines.push(`    year: ${q(year.year)},`);
    lines.push(`    coverImage: ${audioRequire(year.coverImage, `'../assets/images/`).replace("require('../assets/images/", "require('../assets/images/")},`);
    // Fix: year coverImage path
    const yearCover = year.coverImage
      ? `require('../assets/images/${year.coverImage}')`
      : 'null';
    // Replace the last added line
    lines[lines.length - 1] = `    coverImage: ${yearCover},`;
    lines.push(`    albums: [`);

    for (const album of year.albums) {
      lines.push(`      {`);
      lines.push(`        id: ${q(album.id)},`);
      lines.push(`        title:    ${ml(album.title)},`);
      lines.push(`        category: ${ml(album.category)},`);
      lines.push(`        color: ${q(album.color)},`);
      lines.push(`        coverImage: ${album.coverImage ? `require('../assets/images/${album.coverImage}')` : 'null'},`);
      lines.push(`        tracks: [`);

      for (const track of album.tracks) {
        lines.push(`          {`);
        lines.push(`            id: ${q(track.id)},`);
        lines.push(`            name: ${ml(track.name)},`);
        lines.push(`            bpm: ${track.bpm}, key: ${q(track.key)}, duration: ${track.duration},`);
        lines.push(`            description: ${ml(track.description)},`);
        lines.push(`            audioFile: ${track.audioFile ? `require('../assets/audio/${track.audioFile}')` : 'null'},`);
        lines.push(`            stems: [`);
        for (const stem of track.stems) {
          lines.push(`              { id: ${q(stem.id)}, name: ${ml(stem.name)}, color: ${q(stem.color)}, icon: ${q(stem.icon)}, audioFile: ${stem.audioFile ? `require('../assets/audio/${stem.audioFile}')` : 'null'} },`);
        }
        lines.push(`            ],`);
        lines.push(`          },`);
      }

      lines.push(`        ],`);
      lines.push(`      },`);
    }

    lines.push(`    ],`);
    lines.push(`  },`);
  }

  lines.push(`];`);
  lines.push(``);
  lines.push(`// ─── Helpers ───────────────────────────────────────────────────────────────`);
  lines.push(`export function findYear(year: string) { return MUSIC_DATA.find(y => y.year === year) ?? null; }`);
  lines.push(`export function findAlbum(albumId: string) {`);
  lines.push(`  for (const y of MUSIC_DATA) { for (const a of y.albums) { if (a.id === albumId) return { album: a, yearEntry: y }; } } return null;`);
  lines.push(`}`);
  lines.push(`export function findTrack(albumId: string, trackId: string) {`);
  lines.push(`  const r = findAlbum(albumId); if (!r) return null;`);
  lines.push(`  const t = r.album.tracks.find(t => t.id === trackId) ?? null;`);
  lines.push(`  return t ? { track: t, album: r.album, yearEntry: r.yearEntry } : null;`);
  lines.push(`}`);

  return lines.join('\n');
}

// ─── Déclencher téléchargement (web) ─────────────────────────────────────

export function downloadText(filename: string, content: string) {
  if (Platform.OS !== 'web') return false;
  try {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    return true;
  } catch { return false; }
}
