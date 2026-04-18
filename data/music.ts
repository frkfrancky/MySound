// ============================================================
// BASE DE DONNÉES — ARCHIVE MUSICALE
// Généré le 18/04/2026 10:30:46
// ============================================================
// Pour ajouter un fichier audio  : audioFile: require('../assets/audio/[albumId]/[trackId]-full.mp3')
// Pour ajouter un stem           : audioFile: require('../assets/audio/[albumId]/[trackId]-[stemId].mp3')
// Pour ajouter une pochette album: coverImage: require('../assets/images/covers/[albumId].jpg')
// Pour ajouter une image d'année : coverImage: require('../assets/images/years/[year].jpg')
// ============================================================

export type Lang = 'fr' | 'en' | 'mg' | 'kr';
export type MultiLang = Record<Lang, string>;

export interface Stem {
  id: string; name: MultiLang; color: string; icon: string; audioFile: number | null;
}
export interface Track {
  id: string; name: MultiLang; bpm: number; key: string; duration: number;
  description: MultiLang; audioFile: number | null; stems: Stem[];
}
export interface Album {
  id: string; title: MultiLang; category: MultiLang; color: string;
  coverImage: number | null; tracks: Track[];
}
export interface YearEntry {
  year: string; coverImage: any | null; albums: Album[];
}

export const MUSIC_DATA: YearEntry[] = [
  {
    year: '2026',
    coverImage: require('../assets/images/years/2026.png'),
    albums: [
      {
        id: 'alb-26-1',
        title:    { fr: 'Jeux Coréennes', en: 'Korean Game', mg: 'Lalao Koreanina', kr: '울트라 바이올렛' },
        category: { fr: 'Synthwave', en: 'Synthwave', mg: 'Synthwave', kr: '신스웨이브' },
        color: '#8b5cf6',
        coverImage: require('../assets/images/covers/alb-26-1.png'),
        tracks: [
          {
            id: 't1',
            name: { fr: 'Jeu 1', en: 'Jeu 1', mg: 'Jeu 1', kr: 'Jeu 1' },
            bpm: 97, key: 'G', duration: 33,
            description: { fr: '', en: '', mg: '', kr: '' },
            audioFile: require('../assets/audio/alb-26-1/t1-full.mp3'),
            stems: [
              { id: 's3', name: { fr: 'Batterie', en: 'Drums', mg: 'Amponga', kr: '드럼' }, color: '#6366f1', icon: 'radio', audioFile: require('../assets/audio/alb-26-1/t1-s3.mp3') },
              { id: 's5', name: { fr: 'Basse', en: 'Bass', mg: 'Basy', kr: '베이스' }, color: '#a855f7', icon: 'musical-notes', audioFile: require('../assets/audio/alb-26-1/t1-s5.mp3') },
              { id: 's1', name: { fr: 'Guitare', en: 'Guitare', mg: 'Guitare', kr: '패드' }, color: '#8b5cf6', icon: 'water', audioFile: require('../assets/audio/alb-26-1/t1-s1.mp3') },
              { id: 's4', name: { fr: 'Mélodie', en: 'Melody', mg: 'Feon-kira', kr: '멜로디' }, color: '#60a5fa', icon: 'musical-note', audioFile: require('../assets/audio/alb-26-1/t1-s4.mp3') },
              { id: 's2', name: { fr: 'GuitareFX', en: 'GuitareFX', mg: 'GuitareFX', kr: '멜로디' }, color: '#60a5f3', icon: 'flash', audioFile: require('../assets/audio/alb-26-1/t1-s2.mp3') },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Jeu 2', en: 'Jeu 2', mg: 'Jeu 2', kr: '게임 2' },
            bpm: 120, key: 'A', duration: 48,
            description: { fr: 'Yesterday', en: 'Yesterday', mg: 'Yesterday', kr: '어제' },
            audioFile: require('../assets/audio/alb-26-1/t2-full.mp3'),
            stems: [
              { id: 's1', name: { fr: 'piano', en: 'piano', mg: 'piano', kr: '피아노' }, color: '#ef4444', icon: 'musical-notes', audioFile: require('../assets/audio/alb-26-1/t2-s1.mp3') },
              { id: 's2', name: { fr: 'Guitare', en: 'Guitare', mg: 'Guitare', kr: '기타' }, color: '#eab308', icon: 'pulse', audioFile: require('../assets/audio/alb-26-1/t2-s2.mp3') },
              { id: 's3', name: { fr: 'String', en: 'String', mg: 'String', kr: '스트링 ' }, color: '#d97706', icon: 'radio', audioFile: require('../assets/audio/alb-26-1/t2-s3.mp3') },
              { id: 'Drum', name: { fr: 'Drum', en: 'Drum', mg: 'Drum', kr: '드럼' }, color: '#f97316', icon: 'volume-high', audioFile: require('../assets/audio/alb-26-1/t2-jx578w.mp3') },
              { id: 'Bass', name: { fr: 'Bass', en: 'Bass', mg: 'Bass', kr: '베이스' }, color: '#dc2626', icon: 'headset', audioFile: require('../assets/audio/alb-26-1/t2-5tnoqs.mp3') },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Jeu 3', en: 'Jeu 3', mg: 'Jeu 3', kr: '게임 3' },
            bpm: 87, key: 'G', duration: 18,
            description: { fr: '', en: '', mg: '', kr: '' },
            audioFile: require('../assets/audio/alb-26-1/t3-full.mp3'),
            stems: [
              { id: 's1', name: { fr: 'Guitare', en: 'Guitare', mg: 'Guitare', kr: '기타' }, color: '#7c3aed', icon: 'musical-notes', audioFile: require('../assets/audio/alb-26-1/t3-s1.mp3') },
              { id: 's2', name: { fr: 'Flute', en: 'Flute', mg: 'Flute', kr: '플루트' }, color: '#60a5fa', icon: 'musical-note', audioFile: require('../assets/audio/alb-26-1/t3-s2.mp3') },
              { id: 's3', name: { fr: 'string', en: 'string', mg: 'string', kr: '스트링' }, color: '#6366f1', icon: 'radio', audioFile: require('../assets/audio/alb-26-1/t3-s3.mp3') },
              { id: 'yqdfl0', name: { fr: 'bass', en: 'bass', mg: 'bass', kr: '베이스' }, color: '#3b82f6', icon: 'headset', audioFile: require('../assets/audio/alb-26-1/t3-yqdfl0.mp3') },
            ],
          },
        ],
      },
      {
        id: 'alb-26-2',
        title:    { fr: 'Mashup 2026', en: 'Mashup 2026', mg: 'Mashup 2026', kr: '매시업 2026' },
        category: { fr: 'Chillwave', en: 'Chillwave', mg: 'Chillwave', kr: '칠웨이브' },
        color: '#eab308',
        coverImage: null,
        tracks: [
        ],
      },
    ],
  },
  {
    year: '2025',
    coverImage: require('../assets/images/years/2025.png'),
    albums: [
      {
        id: 'alb-25-1',
        title:    { fr: 'Mashup 2025', en: 'Mashup 2025', mg: 'Mashup 2025', kr: '매시업 2025' },
        category: { fr: 'mashup', en: 'mashup', mg: 'mashup', kr: '매시업' },
        color: '#10b981',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Mashup 2025', en: 'mashup', mg: 'mashup', kr: '매시업' },
            bpm: 125, key: 'C', duration: 112,
            description: { fr: '', en: '', mg: '', kr: '' },
            audioFile: require('../assets/audio/alb-25-1/t1-full.mp3'),
            stems: [
              { id: 's1', name: { fr: 'instrumental', en: 'instrumental', mg: 'instrumental', kr: '기악의' }, color: '#4ade80', icon: 'volume-high', audioFile: require('../assets/audio/alb-25-1/t1-s1.mp3') },
              { id: 's2', name: { fr: 'Vocal', en: 'Vocal', mg: 'Vocal', kr: '보이스' }, color: '#10b981', icon: 'mic', audioFile: require('../assets/audio/alb-25-1/t1-s2.mp3') },
            ],
          },
        ],
      },
    ],
  },
  {
    year: '2024',
    coverImage: require('../assets/images/years/2024.png'),
    albums: [
      {
        id: 'alb-24-1',
        title:    { fr: 'Mashup 2024', en: 'Mashup 2024', mg: 'Mashup 2024', kr: '매시업 2024' },
        category: { fr: 'megamix', en: 'megamix', mg: 'megamix', kr: '메가믹스' },
        color: '#64748b',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Mashup 2024', en: 'Mashup 2024', mg: 'Mashup 2024', kr: '매시업 2024' },
            bpm: 125, key: 'B', duration: 126,
            description: { fr: '', en: '', mg: '', kr: '' },
            audioFile: require('../assets/audio/alb-24-1/t1-full.mp3'),
            stems: [
              { id: 's1', name: { fr: 'instrumental', en: 'instrumental', mg: 'instrumental', kr: '기악의' }, color: '#64748b', icon: 'volume-high', audioFile: require('../assets/audio/alb-24-1/t1-s1.mp3') },
              { id: 's2', name: { fr: 'vocals', en: 'vocals', mg: 'vocals', kr: '보컬' }, color: '#475569', icon: 'mic', audioFile: require('../assets/audio/alb-24-1/t1-s2.mp3') },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Sédimentation', en: 'Sedimentation', mg: 'Fanorenana tany', kr: '퇴적' },
            bpm: 45, key: 'E', duration: 420,
            description: { fr: 'Couches superposées formées par le temps et la pression.', en: 'Layered strata shaped by time and pressure.', mg: 'Tapi-tany nataon\'ny fotoana sy ny tsindry.', kr: '시간과 압력으로 형성된 층위.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Grave', en: 'Low', mg: 'Ambany', kr: '저음' }, color: '#334155', icon: 'water', audioFile: null },
              { id: 's2', name: { fr: 'Medium', en: 'Mid', mg: 'Afovoany', kr: '중음' }, color: '#64748b', icon: 'water', audioFile: null },
              { id: 's3', name: { fr: 'Aigu', en: 'High', mg: 'Ambony', kr: '고음' }, color: '#cbd5e1', icon: 'pulse', audioFile: null },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Alluvions', en: 'Alluvium', mg: 'Fanendahana', kr: '충적토' },
            bpm: 52, key: 'Ab', duration: 310,
            description: { fr: 'Dépôts de sons accumulés par les saisons.', en: 'Deposits of sounds accumulated through seasons.', mg: 'Vokatra feo angona amin\'ny fitsingerenan\'ny taona.', kr: '계절을 통해 쌓인 소리의 퇴적물.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Cordes', en: 'Strings', mg: 'Kofehy', kr: '현악' }, color: '#94a3b8', icon: 'musical-notes', audioFile: null },
              { id: 's2', name: { fr: 'Texture', en: 'Texture', mg: 'Texture', kr: '텍스처' }, color: '#64748b', icon: 'water', audioFile: null },
            ],
          },
        ],
      },
    ],
  },
  {
    year: '2023',
    coverImage: require('../assets/images/years/2023.png'),
    albums: [
      {
        id: 'alb-23-1',
        title:    { fr: 'Mashup 2023', en: 'Mashup 2023', mg: 'Mashup 2023', kr: '매시업 2023' },
        category: { fr: 'Megamix', en: 'Megamix', mg: 'Megamix', kr: '메가믹스' },
        color: '#f97316',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Mashup 2023', en: 'Mashup 2023', mg: 'Mashup 2023', kr: '매시업 2023' },
            bpm: 124, key: 'E', duration: 111,
            description: { fr: '', en: '', mg: '', kr: '' },
            audioFile: require('../assets/audio/alb-23-1/t1-full.mp3'),
            stems: [
              { id: 's1', name: { fr: 'main', en: 'main', mg: 'main', kr: '' }, color: '#ea580c', icon: 'pulse', audioFile: require('../assets/audio/alb-23-1/t1-s1.mp3') },
              { id: 's2', name: { fr: 'Drum', en: 'Drum', mg: 'Drum', kr: '드럼' }, color: '#f97316', icon: 'radio', audioFile: require('../assets/audio/alb-23-1/t1-s2.mp3') },
              { id: 's3', name: { fr: 'bass', en: 'bass', mg: 'bass', kr: '베이스' }, color: '#fb923c', icon: 'headset', audioFile: require('../assets/audio/alb-23-1/t1-s3.mp3') },
              { id: 's4', name: { fr: 'vocal', en: 'vocal', mg: 'vocal', kr: '목소리의' }, color: '#c2410c', icon: 'mic', audioFile: require('../assets/audio/alb-23-1/t1-s4.mp3') },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Overload', en: 'Overload', mg: 'Fahafenoana', kr: '과부하' },
            bpm: 152, key: 'Cm', duration: 320,
            description: { fr: 'Saturation totale et tension maximale du dancefloor.', en: 'Total saturation and maximum dancefloor tension.', mg: 'Fahatanterahan\'ny feno sy ny hafainganam-po.', kr: '댄스플로어의 완전한 포화와 최대 긴장.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Kick', en: 'Kick', mg: 'Daka', kr: '킥' }, color: '#c2410c', icon: 'radio', audioFile: null },
              { id: 's2', name: { fr: 'Synth', en: 'Synth', mg: 'Synthe', kr: '신스' }, color: '#f97316', icon: 'flash', audioFile: null },
              { id: 's3', name: { fr: 'FX', en: 'FX', mg: 'FX', kr: '효과음' }, color: '#fed7aa', icon: 'water', audioFile: null },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Réseau', en: 'Network', mg: 'Tambajotra', kr: '네트워크' },
            bpm: 138, key: 'G', duration: 280,
            description: { fr: 'Interconnexion de motifs rythmiques en boucle.', en: 'Interconnected rhythmic patterns in loop.', mg: 'Fifandraisana amin\'ny rindran-kira miverimberina.', kr: '루프에서 상호 연결된 리듬 패턴.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Percus', en: 'Perc', mg: 'Percussion', kr: '퍼커션' }, color: '#ea580c', icon: 'radio', audioFile: null },
              { id: 's2', name: { fr: 'Basse', en: 'Bass', mg: 'Basy', kr: '베이스' }, color: '#f97316', icon: 'musical-notes', audioFile: null },
              { id: 's3', name: { fr: 'Lead', en: 'Lead', mg: 'Fitarihana', kr: '리드' }, color: '#fdba74', icon: 'flash', audioFile: null },
            ],
          },
        ],
      },
    ],
  },
  {
    year: '2022',
    coverImage: require('../assets/images/years/2022.png'),
    albums: [
    ],
  },
  {
    year: '2021',
    coverImage: require('../assets/images/years/2021.png'),
    albums: [
    ],
  },
  {
    year: '2020',
    coverImage: null,
    albums: [
    ],
  },
];

// ─── Helpers ───────────────────────────────────────────────────────────────
export function findYear(year: string) { return MUSIC_DATA.find(y => y.year === year) ?? null; }
export function findAlbum(albumId: string) {
  for (const y of MUSIC_DATA) { for (const a of y.albums) { if (a.id === albumId) return { album: a, yearEntry: y }; } } return null;
}
export function findTrack(albumId: string, trackId: string) {
  const r = findAlbum(albumId); if (!r) return null;
  const t = r.album.tracks.find(t => t.id === trackId) ?? null;
  return t ? { track: t, album: r.album, yearEntry: r.yearEntry } : null;
}