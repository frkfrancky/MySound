// ============================================================
// BASE DE DONNÉES — ARCHIVE MUSICALE
// ============================================================
// Pour ajouter un fichier audio  : audioFile: require('../assets/audio/[albumId]/[trackId]-full.mp3')
// Pour ajouter un stem           : audioFile: require('../assets/audio/[albumId]/[trackId]-[stemId].mp3')
// Pour ajouter une pochette album: coverImage: require('../assets/images/covers/[albumId].jpg')
// Pour ajouter une image d'année : coverImage: require('../assets/images/years/[year].jpg')
// ============================================================

export type Lang = 'fr' | 'en' | 'mg' | 'kr';
export type MultiLang = Record<Lang, string>;

export interface Stem {
  id: string;
  name: MultiLang;
  color: string;
  icon: string;
  audioFile: number | null;
}

export interface Track {
  id: string;
  name: MultiLang;
  bpm: number;
  key: string;
  duration: number; // secondes
  description: MultiLang;
  audioFile: number | null;
  stems: Stem[];
}

export interface Album {
  id: string;
  title: MultiLang;
  category: MultiLang;
  color: string;
  coverImage: number | null;
  tracks: Track[];
}

export interface YearEntry {
  year: string;
  coverImage: any | null; // require('../assets/images/years/YYYY.jpg')
  albums: Album[];
}

// ============================================================
// DONNÉES
// ============================================================

export const MUSIC_DATA: YearEntry[] = [

  // ──────────────────────────────────────────────────────────
  // 2026
  // ──────────────────────────────────────────────────────────
  {
    year: '2026',
    coverImage: null, // require('../assets/images/years/2026.jpg')
    albums: [
      {
        id: 'alb-26-1',
        title:    { fr: 'Jeux Coréennes', en: 'Korean Game', mg: 'Lalao Koreanina', kr: '울트라 바이올렛' },
        category: { fr: 'Synthwave',    en: 'Synthwave',    mg: 'Synthwave',    kr: '신스웨이브' },
        color: '#8b5cf6',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Documentaire 1', en: 'Documentary 1', mg: 'Documentaire 1', kr: '고요한 밤 1' },
            bpm: 85, key: 'Am', duration: 195,
            description: { fr: 'Nappe synthétique apaisante tissée sur fond de nuit.', en: 'Soothing synth pad woven over a nighttime canvas.', mg: 'Mozika milamina ho an\'ny alina mampitony.', kr: '밤의 캔버스 위에 짜인 차분한 신스 패드.' },
            audioFile: require('../assets/audio/alb-26-1/t1-full.mp3'),
            stems: [
              { id: 's3', name: { fr: 'Batterie', en: 'Drums',   mg: 'Amponga', kr: '드럼' },   color: '#6366f1', icon: 'radio',         audioFile: require('../assets/audio/alb-26-1/t1-s3.mp3') },
              { id: 's5', name: { fr: 'Basse',    en: 'Bass',    mg: 'Basy',    kr: '베이스' },  color: '#a855f7', icon: 'musical-notes', audioFile: require('../assets/audio/alb-26-1/t1-s5.mp3') },
              { id: 's1', name: { fr: 'Guitare',    en: 'Guitare',     mg: 'Guitare',   kr: '패드' },    color: '#8b5cf6', icon: 'water',         audioFile: require('../assets/audio/alb-26-1/t1-s1.mp3') },
              { id: 's4', name: { fr: 'Mélodie',  en: 'Melody',  mg: 'Feon-kira', kr: '멜로디' }, color: '#60a5fa', icon: 'musical-note',  audioFile: require('../assets/audio/alb-26-1/t1-s4.mp3') },
              { id: 's2', name: { fr: 'GuitareFX',  en: 'GuitareFX',  mg: 'GuitareFX', kr: '멜로디' }, color: '#60a5f3', icon: 'flash',  audioFile: require('../assets/audio/alb-26-1/t1-s2.mp3') },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Cyber Pulse', en: 'Cyber Pulse', mg: 'Fitempo Nomerika', kr: '사이버 펄스' },
            bpm: 126, key: 'F#m', duration: 210,
            description: { fr: 'Kicks percutants et arpèges électroniques en cascade.', en: 'Hard kicks and cascading electronic arpeggios.', mg: 'Daka matanjaka sy arpège manidina.', kr: '강렬한 킥과 연속 전자 아르페지오.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Kick',    en: 'Kick',  mg: 'Daka',   kr: '킥' },       color: '#c026d3', icon: 'radio',   audioFile: null },
              { id: 's2', name: { fr: 'Synthé',  en: 'Synth', mg: 'Synthe', kr: '신디사이저' }, color: '#7c3aed', icon: 'flash',   audioFile: null },
              { id: 's3', name: { fr: 'Arpège',  en: 'Arp',   mg: 'Arpège', kr: '아르페지오' }, color: '#4f46e5', icon: 'pulse',   audioFile: null },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Horizon Digital', en: 'Digital Horizon', mg: 'Zana Nomerika', kr: '디지털 지평선' },
            bpm: 95, key: 'Dm', duration: 240,
            description: { fr: 'Atmosphère expansive portée par des synthés analogiques.', en: 'Expansive atmosphere carried by analog synths.', mg: 'Tontolo midanadana amin\'ny synthe analoga.', kr: '아날로그 신스가 이끄는 광활한 분위기.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Séquence', en: 'Sequence', mg: 'Fandaharana', kr: '시퀀스' }, color: '#7c3aed', icon: 'flash',   audioFile: null },
              { id: 's2', name: { fr: 'Ambiance', en: 'Ambient',  mg: 'Feo-manodidina', kr: '앰비언트' }, color: '#60a5fa', icon: 'water', audioFile: null },
              { id: 's3', name: { fr: 'Percus',   en: 'Perc',     mg: 'Percussion', kr: '퍼커션' }, color: '#6366f1', icon: 'radio',   audioFile: null },
            ],
          },
        ],
      },
      {
        id: 'alb-26-2',
        title:    { fr: 'PRISME',       en: 'PRISM',        mg: 'HARYBARA',   kr: '프리즘' },
        category: { fr: 'Électronique', en: 'Electronic',   mg: 'Elektronika', kr: '일렉트로닉' },
        color: '#3b82f6',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Réfraction', en: 'Refraction', mg: 'Refraction', kr: '굴절' },
            bpm: 110, key: 'Cm', duration: 200,
            description: { fr: 'Décomposition sonore en multiples strates lumineuses.', en: 'Sound decomposition into luminous layers.', mg: 'Fanamarihana feo amin\'ny endri-kira maromaro.', kr: '소리를 발광 레이어로 분해.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Lead',   en: 'Lead',   mg: 'Fitarihana', kr: '리드' },   color: '#3b82f6', icon: 'flash',         audioFile: null },
              { id: 's2', name: { fr: 'Pad',    en: 'Pad',    mg: 'Pad',        kr: '패드' },    color: '#60a5fa', icon: 'water',         audioFile: null },
              { id: 's3', name: { fr: 'Rythme', en: 'Rhythm', mg: 'Rindran-kira', kr: '리듬' }, color: '#2563eb', icon: 'radio',         audioFile: null },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Spectre', en: 'Spectrum', mg: 'Spectre', kr: '스펙트럼' },
            bpm: 130, key: 'Gm', duration: 225,
            description: { fr: 'Batterie frénétique et basses sub-harmoniques profondes.', en: 'Frenetic drums and deep sub-harmonic bass.', mg: 'Amponga mafy sy basy lalina.', kr: '격렬한 드럼과 깊은 서브하모닉 베이스.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Kick',    en: 'Kick',    mg: 'Daka', kr: '킥' },    color: '#1d4ed8', icon: 'radio',         audioFile: null },
              { id: 's2', name: { fr: 'Sub',     en: 'Sub',     mg: 'Sub',  kr: '서브' },   color: '#3b82f6', icon: 'musical-notes', audioFile: null },
              { id: 's3', name: { fr: 'Texture', en: 'Texture', mg: 'Texture', kr: '텍스처' }, color: '#93c5fd', icon: 'water', audioFile: null },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Diffusion', en: 'Diffusion', mg: 'Fanaparitahana', kr: '확산' },
            bpm: 118, key: 'Bb', duration: 195,
            description: { fr: 'Synthèse additive et modulations continues.', en: 'Additive synthesis and continuous modulations.', mg: 'Fanangonana sy fanovana mitohy.', kr: '가산 합성과 지속적인 변조.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Voix',  en: 'Voice', mg: 'Feo', kr: '보이스' }, color: '#60a5fa', icon: 'musical-note',  audioFile: null },
              { id: 's2', name: { fr: 'Chœur', en: 'Choir', mg: 'Koraly', kr: '합창' }, color: '#3b82f6', icon: 'water',         audioFile: null },
              { id: 's3', name: { fr: 'Basses', en: 'Bass', mg: 'Basy', kr: '베이스' },  color: '#1e40af', icon: 'musical-notes', audioFile: null },
            ],
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 2025
  // ──────────────────────────────────────────────────────────
  {
    year: '2025',
    coverImage: null, // require('../assets/images/years/2025.jpg')
    albums: [
      {
        id: 'alb-25-1',
        title:    { fr: 'ÂME ORGANIQUE', en: 'ORGANIC SOUL',    mg: 'FANAHY VOALOHANY', kr: '오가닉 소울' },
        category: { fr: 'Lo-fi',         en: 'Lo-fi',            mg: 'Lo-fi',            kr: '로파이' },
        color: '#10b981',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Brouillard Forestier', en: 'Forest Mist', mg: 'Efitry ny Ala', kr: '숲의 안개' },
            bpm: 72, key: 'G', duration: 255,
            description: { fr: 'Field recordings et textures acoustiques naturelles.', en: 'Field recordings and natural acoustic textures.', mg: 'Feo an-tsaha sy texture voajanahary.', kr: '자연 음향 텍스처의 필드 레코딩.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Nature',  en: 'Nature', mg: 'Zavaboary', kr: '자연' },   color: '#4ade80', icon: 'water',         audioFile: null },
              { id: 's2', name: { fr: 'Guitare', en: 'Guitar', mg: 'Gitara',    kr: '기타' },   color: '#10b981', icon: 'musical-notes', audioFile: null },
              { id: 's3', name: { fr: 'Piano',   en: 'Piano',  mg: 'Pianô',     kr: '피아노' }, color: '#059669', icon: 'musical-note',  audioFile: null },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Racines', en: 'Roots', mg: 'Fakany', kr: '뿌리' },
            bpm: 80, key: 'D', duration: 210,
            description: { fr: 'Groove lo-fi chaleureux aux samples vinyle crachotants.', en: 'Warm lo-fi groove with crackling vinyl samples.', mg: 'Groove lo-fi mafana miaraka amin\'ny vinyl.', kr: '따뜻한 로파이 그루브와 바이닐 샘플.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Batterie', en: 'Drums', mg: 'Amponga',  kr: '드럼' },  color: '#34d399', icon: 'radio',         audioFile: null },
              { id: 's2', name: { fr: 'Basse',    en: 'Bass',  mg: 'Basy',     kr: '베이스' }, color: '#10b981', icon: 'musical-notes', audioFile: null },
              { id: 's3', name: { fr: 'Rhodes',   en: 'Rhodes', mg: 'Rhodes',  kr: '로즈' },  color: '#059669', icon: 'musical-note',  audioFile: null },
              { id: 's4', name: { fr: 'Vinyl',    en: 'Vinyl',  mg: 'Vinyl',   kr: '바이닐' }, color: '#6ee7b7', icon: 'water',         audioFile: null },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Soleil Bas', en: 'Low Sun', mg: 'Masoandro Iva', kr: '낮은 태양' },
            bpm: 68, key: 'F', duration: 230,
            description: { fr: 'Lumière dorée de fin de journée capturée en sons.', en: 'Golden end-of-day light captured in sound.', mg: 'Hazavana volamena amin\'ny fiafaran\'andro.', kr: '황금빛 하루의 끝을 소리로 포착.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Mélodie', en: 'Melody', mg: 'Feon-kira', kr: '멜로디' }, color: '#10b981', icon: 'musical-note',  audioFile: null },
              { id: 's2', name: { fr: 'Ambiance', en: 'Ambient', mg: 'Feo-manodidina', kr: '앰비언트' }, color: '#6ee7b7', icon: 'water', audioFile: null },
            ],
          },
        ],
      },
      {
        id: 'alb-25-2',
        title:    { fr: 'FRICTION',    en: 'FRICTION',   mg: 'KORONTANA', kr: '마찰' },
        category: { fr: 'Électro',     en: 'Electronic', mg: 'Elektronika', kr: '일렉트로닉' },
        color: '#f59e0b',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Contact', en: 'Contact', mg: 'Fifampiresahana', kr: '접촉' },
            bpm: 140, key: 'Dm', duration: 215,
            description: { fr: 'Percussions industrielles et basses épaisses percutantes.', en: 'Industrial percussion and thick punchy bass.', mg: 'Percussion indostrialy sy basy lalina.', kr: '산업적 타악기와 두꺼운 펀치 베이스.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Percussions', en: 'Perc',  mg: 'Percussion', kr: '타악기' }, color: '#f59e0b', icon: 'radio',         audioFile: null },
              { id: 's2', name: { fr: 'Basse',       en: 'Bass',  mg: 'Basy',       kr: '베이스' },  color: '#d97706', icon: 'musical-notes', audioFile: null },
              { id: 's3', name: { fr: 'Leads',       en: 'Lead',  mg: 'Fitarihana', kr: '리드' },    color: '#fbbf24', icon: 'flash',         audioFile: null },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Tension', en: 'Tension', mg: 'Hafainganam-po', kr: '긴장' },
            bpm: 135, key: 'Em', duration: 185,
            description: { fr: 'Montée progressive vers une libération explosive.', en: 'Progressive build toward an explosive release.', mg: 'Fiakàrana mankany amin\'ny famoahana mahafatifaty.', kr: '폭발적인 해방을 향한 점진적 고조.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Kick',    en: 'Kick',    mg: 'Daka',    kr: '킥' },    color: '#92400e', icon: 'radio', audioFile: null },
              { id: 's2', name: { fr: 'Snare',   en: 'Snare',   mg: 'Snare',   kr: '스네어' }, color: '#b45309', icon: 'radio', audioFile: null },
              { id: 's3', name: { fr: 'Synth',   en: 'Synth',   mg: 'Synthe',  kr: '신스' },   color: '#f59e0b', icon: 'flash', audioFile: null },
              { id: 's4', name: { fr: 'Tension', en: 'Tension', mg: 'Tension', kr: '긴장' },   color: '#fcd34d', icon: 'water', audioFile: null },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Impact', en: 'Impact', mg: 'Fiatraikany', kr: '충격' },
            bpm: 148, key: 'Cm', duration: 200,
            description: { fr: 'Énergie brute canalisée dans une structure minimale.', en: 'Raw energy channeled into a minimal structure.', mg: 'Hery tafahoatra amin\'ny rindran-kira kely.', kr: '최소 구조로 채널링된 날것의 에너지.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Basse',   en: 'Bass',  mg: 'Basy',   kr: '베이스' }, color: '#d97706', icon: 'musical-notes', audioFile: null },
              { id: 's2', name: { fr: 'Groove',  en: 'Groove', mg: 'Groove', kr: '그루브' }, color: '#f59e0b', icon: 'radio',         audioFile: null },
              { id: 's3', name: { fr: 'FX',      en: 'FX',     mg: 'FX',     kr: '효과음' }, color: '#fde68a', icon: 'flash',         audioFile: null },
            ],
          },
        ],
      },
      {
        id: 'alb-25-3',
        title:    { fr: 'NUIT BLANCHE', en: 'SLEEPLESS', mg: 'ALINA TSY MATORY', kr: '불면의 밤' },
        category: { fr: 'Ambient',      en: 'Ambient',  mg: 'Ambient',          kr: '앰비언트' },
        color: '#6366f1',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: '3h du Matin', en: '3 AM', mg: '3 ora hariva', kr: '새벽 3시' },
            bpm: 60, key: 'Bm', duration: 300,
            description: { fr: 'Le silence habité des heures sans sommeil.', en: 'The inhabited silence of sleepless hours.', mg: 'Ny fahanginana amin\'ny ora tsy matory.', kr: '잠 못 이루는 시간의 고요한 침묵.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Drone',   en: 'Drone',  mg: 'Drone', kr: '드론' },   color: '#6366f1', icon: 'water',         audioFile: null },
              { id: 's2', name: { fr: 'Texture', en: 'Texture', mg: 'Texture', kr: '텍스처' }, color: '#818cf8', icon: 'pulse',       audioFile: null },
              { id: 's3', name: { fr: 'Piano',   en: 'Piano',  mg: 'Pianô', kr: '피아노' },  color: '#4f46e5', icon: 'musical-note',  audioFile: null },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Lueurs', en: 'Glimmers', mg: 'Vakiteny', kr: '희미한 빛' },
            bpm: 55, key: 'A', duration: 270,
            description: { fr: 'Lumières lointaines filtrées par la brume nocturne.', en: 'Distant lights filtered through night mist.', mg: 'Hazavana lavitra amin\'ny hetraketraky ny alina.', kr: '밤안개로 여과된 먼 빛들.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Nappe',    en: 'Pad',    mg: 'Nappe',   kr: '패드' }, color: '#a5b4fc', icon: 'water',        audioFile: null },
              { id: 's2', name: { fr: 'Guitare',  en: 'Guitar', mg: 'Gitara',  kr: '기타' }, color: '#6366f1', icon: 'musical-notes', audioFile: null },
            ],
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 2024
  // ──────────────────────────────────────────────────────────
  {
    year: '2024',
    coverImage: null, // require('../assets/images/years/2024.jpg')
    albums: [
      {
        id: 'alb-24-1',
        title:    { fr: 'DELTA',     en: 'DELTA',    mg: 'DELTA',    kr: '델타' },
        category: { fr: 'Drone',     en: 'Drone',    mg: 'Drone',    kr: '드론' },
        color: '#64748b',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Embouchure', en: 'Estuary', mg: 'Vava-ony', kr: '하구' },
            bpm: 50, key: 'C#', duration: 360,
            description: { fr: 'Masses sonores lentes qui coulent vers l\'océan.', en: 'Slow sonic masses flowing toward the ocean.', mg: 'Hery feo miadana mikoriana ho any an-dranomasina.', kr: '바다를 향해 흐르는 느린 소닉 덩어리.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Drone 1', en: 'Drone 1', mg: 'Drone 1', kr: '드론 1' }, color: '#64748b', icon: 'water', audioFile: null },
              { id: 's2', name: { fr: 'Drone 2', en: 'Drone 2', mg: 'Drone 2', kr: '드론 2' }, color: '#475569', icon: 'water', audioFile: null },
              { id: 's3', name: { fr: 'Pulsation', en: 'Pulse', mg: 'Fitetem-po', kr: '맥동' }, color: '#94a3b8', icon: 'pulse', audioFile: null },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Sédimentation', en: 'Sedimentation', mg: 'Fanorenana tany', kr: '퇴적' },
            bpm: 45, key: 'E', duration: 420,
            description: { fr: 'Couches superposées formées par le temps et la pression.', en: 'Layered strata shaped by time and pressure.', mg: 'Tapi-tany nataon\'ny fotoana sy ny tsindry.', kr: '시간과 압력으로 형성된 층위.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Grave',   en: 'Low',  mg: 'Ambany', kr: '저음' },   color: '#334155', icon: 'water',        audioFile: null },
              { id: 's2', name: { fr: 'Medium',  en: 'Mid',  mg: 'Afovoany', kr: '중음' }, color: '#64748b', icon: 'water',        audioFile: null },
              { id: 's3', name: { fr: 'Aigu',    en: 'High', mg: 'Ambony', kr: '고음' },   color: '#cbd5e1', icon: 'pulse',        audioFile: null },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Alluvions', en: 'Alluvium', mg: 'Fanendahana', kr: '충적토' },
            bpm: 52, key: 'Ab', duration: 310,
            description: { fr: 'Dépôts de sons accumulés par les saisons.', en: 'Deposits of sounds accumulated through seasons.', mg: 'Vokatra feo angona amin\'ny fitsingerenan\'ny taona.', kr: '계절을 통해 쌓인 소리의 퇴적물.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Cordes',  en: 'Strings', mg: 'Kofehy', kr: '현악' }, color: '#94a3b8', icon: 'musical-notes', audioFile: null },
              { id: 's2', name: { fr: 'Texture', en: 'Texture', mg: 'Texture', kr: '텍스처' }, color: '#64748b', icon: 'water',      audioFile: null },
            ],
          },
        ],
      },
      {
        id: 'alb-24-2',
        title:    { fr: 'ROUGE SOLEIL', en: 'RED SUN',   mg: 'MASOANDRO MENA', kr: '붉은 태양' },
        category: { fr: 'World/Fusion', en: 'World',     mg: 'Mozika Eran-tany', kr: '월드 뮤직' },
        color: '#ef4444',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Savane', en: 'Savannah', mg: 'Savane', kr: '사바나' },
            bpm: 95, key: 'Dm', duration: 225,
            description: { fr: 'Rythmes africains rencontrant des sonorités électroniques.', en: 'African rhythms meeting electronic sounds.', mg: 'Rindran-kira afrikanina sy feo elektronika miara-miasa.', kr: '전자음과 만나는 아프리카 리듬.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Djembé',  en: 'Djembe',  mg: 'Djembé',  kr: '젬베' },   color: '#ef4444', icon: 'radio',         audioFile: null },
              { id: 's2', name: { fr: 'Kora',    en: 'Kora',    mg: 'Kora',    kr: '코라' },    color: '#dc2626', icon: 'musical-notes', audioFile: null },
              { id: 's3', name: { fr: 'Basse',   en: 'Bass',    mg: 'Basy',    kr: '베이스' },  color: '#b91c1c', icon: 'musical-notes', audioFile: null },
              { id: 's4', name: { fr: 'Voix',    en: 'Voice',   mg: 'Feo',     kr: '보이스' },  color: '#f87171', icon: 'musical-note',  audioFile: null },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Équinoxe', en: 'Equinox', mg: 'Isan-taona', kr: '춘분' },
            bpm: 88, key: 'Am', duration: 240,
            description: { fr: 'Point d\'équilibre entre tradition et modernité.', en: 'Balance point between tradition and modernity.', mg: 'Fifampitahana ny nentim-paharazana sy ny maoderina.', kr: '전통과 현대 사이의 균형점.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Tablas',  en: 'Tablas', mg: 'Tablas', kr: '타블라' }, color: '#dc2626', icon: 'radio',         audioFile: null },
              { id: 's2', name: { fr: 'Sitar',   en: 'Sitar',  mg: 'Sitar',  kr: '시타르' }, color: '#ef4444', icon: 'musical-notes', audioFile: null },
              { id: 's3', name: { fr: 'Synth',   en: 'Synth',  mg: 'Synthe', kr: '신스' },   color: '#f97316', icon: 'flash',         audioFile: null },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Désert Rouge', en: 'Red Desert', mg: 'Efia-mena', kr: '붉은 사막' },
            bpm: 100, key: 'E', duration: 215,
            description: { fr: 'Chaleur et solitude d\'un paysage brûlant.', en: 'Heat and solitude of a burning landscape.', mg: 'Hafanana sy fahantonana amin\'ny tany mamy.', kr: '타오르는 풍경의 열기와 고독.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Oud',     en: 'Oud',    mg: 'Oud',   kr: '우드' },   color: '#ef4444', icon: 'musical-notes', audioFile: null },
              { id: 's2', name: { fr: 'Darbuka', en: 'Darbuka', mg: 'Darbuka', kr: '다르부카' }, color: '#dc2626', icon: 'radio',     audioFile: null },
              { id: 's3', name: { fr: 'Drones',  en: 'Drones', mg: 'Drone',  kr: '드론' },   color: '#fca5a5', icon: 'water',         audioFile: null },
            ],
          },
        ],
      },
      {
        id: 'alb-24-3',
        title:    { fr: 'CHROMOS',  en: 'CHROMOS', mg: 'CHROMOS',  kr: '크로모스' },
        category: { fr: 'IDM',      en: 'IDM',     mg: 'IDM',      kr: 'IDM' },
        color: '#a855f7',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Algorithme', en: 'Algorithm', mg: 'Fitsipi-piasa', kr: '알고리즘' },
            bpm: 160, key: 'Bb', duration: 195,
            description: { fr: 'Structures rythmiques complexes générées algorithmiquement.', en: 'Complex rhythmic structures algorithmically generated.', mg: 'Rindran-kira sarotra noforonin\'ny algoritme.', kr: '알고리즘적으로 생성된 복잡한 리듬 구조.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Glitch',   en: 'Glitch',  mg: 'Glitch',  kr: '글리치' }, color: '#a855f7', icon: 'flash',         audioFile: null },
              { id: 's2', name: { fr: 'Rythme',   en: 'Rhythm',  mg: 'Rindran-kira', kr: '리듬' }, color: '#7c3aed', icon: 'radio',       audioFile: null },
              { id: 's3', name: { fr: 'Mélodies', en: 'Melodies', mg: 'Feon-kira', kr: '멜로디' }, color: '#c084fc', icon: 'musical-note', audioFile: null },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Fragmenté', en: 'Fragmented', mg: 'Tapaka', kr: '단편화' },
            bpm: 175, key: 'F#', duration: 175,
            description: { fr: 'Morceaux épars d\'une mélodie brisée reconstituée.', en: 'Scattered pieces of a broken melody reconstructed.', mg: 'Singa tapaka amin\'ny feon-kira rava voalamina indray.', kr: '재구성된 깨진 멜로디의 흩어진 조각들.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Beats',   en: 'Beats',   mg: 'Beats',   kr: '비트' },   color: '#7c3aed', icon: 'radio',         audioFile: null },
              { id: 's2', name: { fr: 'Glitch',  en: 'Glitch',  mg: 'Glitch',  kr: '글리치' }, color: '#a855f7', icon: 'flash',         audioFile: null },
              { id: 's3', name: { fr: 'Ambiant', en: 'Ambient', mg: 'Ambient', kr: '앰비언트' }, color: '#d8b4fe', icon: 'water',        audioFile: null },
            ],
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 2023
  // ──────────────────────────────────────────────────────────
  {
    year: '2023',
    coverImage: null, // require('../assets/images/years/2023.jpg')
    albums: [
      {
        id: 'alb-23-1',
        title:    { fr: 'CIRCUIT',  en: 'CIRCUIT', mg: 'CIRCUIT', kr: '회로' },
        category: { fr: 'Techno',   en: 'Techno',  mg: 'Techno',  kr: '테크노' },
        color: '#f97316',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Impulsion', en: 'Impulse', mg: 'Fanosehana', kr: '충동' },
            bpm: 145, key: 'Am', duration: 360,
            description: { fr: 'Four-on-the-floor hypnotique aux accents acides.', en: 'Hypnotic four-on-the-floor with acid accents.', mg: 'Four-on-the-floor manohintohina misy akidra asida.', kr: '산성 악센트의 최면적인 포온더플로어.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Kick',  en: 'Kick',  mg: 'Daka',   kr: '킥' },    color: '#ea580c', icon: 'radio',         audioFile: null },
              { id: 's2', name: { fr: 'Hi-hat', en: 'Hi-hat', mg: 'Hi-hat', kr: '하이햇' }, color: '#f97316', icon: 'radio',        audioFile: null },
              { id: 's3', name: { fr: 'Acid',  en: 'Acid',  mg: 'Asida',  kr: '애시드' }, color: '#fb923c', icon: 'flash',         audioFile: null },
              { id: 's4', name: { fr: 'Basse', en: 'Bass',  mg: 'Basy',   kr: '베이스' }, color: '#c2410c', icon: 'musical-notes', audioFile: null },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Overload', en: 'Overload', mg: 'Fahafenoana', kr: '과부하' },
            bpm: 152, key: 'Cm', duration: 320,
            description: { fr: 'Saturation totale et tension maximale du dancefloor.', en: 'Total saturation and maximum dancefloor tension.', mg: 'Fahatanterahan\'ny feno sy ny hafainganam-po.', kr: '댄스플로어의 완전한 포화와 최대 긴장.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Kick',   en: 'Kick',  mg: 'Daka',   kr: '킥' },   color: '#c2410c', icon: 'radio', audioFile: null },
              { id: 's2', name: { fr: 'Synth',  en: 'Synth', mg: 'Synthe', kr: '신스' },  color: '#f97316', icon: 'flash', audioFile: null },
              { id: 's3', name: { fr: 'FX',     en: 'FX',    mg: 'FX',     kr: '효과음' }, color: '#fed7aa', icon: 'water', audioFile: null },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Réseau', en: 'Network', mg: 'Tambajotra', kr: '네트워크' },
            bpm: 138, key: 'G', duration: 280,
            description: { fr: 'Interconnexion de motifs rythmiques en boucle.', en: 'Interconnected rhythmic patterns in loop.', mg: 'Fifandraisana amin\'ny rindran-kira miverimberina.', kr: '루프에서 상호 연결된 리듬 패턴.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Percus', en: 'Perc',  mg: 'Percussion', kr: '퍼커션' }, color: '#ea580c', icon: 'radio',         audioFile: null },
              { id: 's2', name: { fr: 'Basse',  en: 'Bass',  mg: 'Basy',       kr: '베이스' }, color: '#f97316', icon: 'musical-notes', audioFile: null },
              { id: 's3', name: { fr: 'Lead',   en: 'Lead',  mg: 'Fitarihana',  kr: '리드' },   color: '#fdba74', icon: 'flash',         audioFile: null },
            ],
          },
        ],
      },
      {
        id: 'alb-23-2',
        title:    { fr: 'MEMBRANE',     en: 'MEMBRANE',     mg: 'MEMBRANE',     kr: '막' },
        category: { fr: 'Expérimental', en: 'Experimental', mg: 'Andrana',      kr: '실험음악' },
        color: '#ec4899',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Porosité', en: 'Porosity', mg: 'Fifandraisana', kr: '다공성' },
            bpm: 78, key: 'Db', duration: 265,
            description: { fr: 'Frontières perméables entre le son et le silence.', en: 'Permeable boundaries between sound and silence.', mg: 'Sisin\'ny feo sy ny fahanginana mifanentana.', kr: '소리와 침묵 사이의 투과성 경계.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Préparé',  en: 'Prepared', mg: 'Vonona',    kr: '준비된 피아노' }, color: '#be185d', icon: 'musical-note',  audioFile: null },
              { id: 's2', name: { fr: 'Électro',  en: 'Electro',  mg: 'Elektronika', kr: '전자음' }, color: '#ec4899', icon: 'flash',           audioFile: null },
              { id: 's3', name: { fr: 'Texture',  en: 'Texture',  mg: 'Texture',   kr: '텍스처' }, color: '#f9a8d4', icon: 'water',           audioFile: null },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Osmose', en: 'Osmosis', mg: 'Fifanakalozan-javatra', kr: '삼투' },
            bpm: 65, key: 'B', duration: 290,
            description: { fr: 'Passage subtil d\'un univers sonore à un autre.', en: 'Subtle passage from one sonic universe to another.', mg: 'Fihodinana malemilemy amin\'ny tontolon-kira iray mankany amin\'ny hafa.', kr: '한 소닉 우주에서 다른 우주로의 미묘한 이동.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Violon',  en: 'Violin', mg: 'Violin', kr: '바이올린' }, color: '#db2777', icon: 'musical-notes', audioFile: null },
              { id: 's2', name: { fr: 'Voix',    en: 'Voice',  mg: 'Feo',    kr: '보이스' },   color: '#ec4899', icon: 'musical-note',  audioFile: null },
              { id: 's3', name: { fr: 'Espace',  en: 'Space',  mg: 'Habaka', kr: '공간' },     color: '#fbcfe8', icon: 'water',         audioFile: null },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Catalyse', en: 'Catalyst', mg: 'Fampifandraisana', kr: '촉매' },
            bpm: 90, key: 'F', duration: 240,
            description: { fr: 'Réactions en chaîne dans un laboratoire sonore.', en: 'Chain reactions in a sonic laboratory.', mg: 'Fahasamihafahana amin\'ny laboratoaran-kira.', kr: '음향 실험실의 연쇄 반응.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Électro',  en: 'Electro',  mg: 'Elektronika', kr: '전자음' }, color: '#ec4899', icon: 'flash',  audioFile: null },
              { id: 's2', name: { fr: 'Organique', en: 'Organic', mg: 'Voajanahary', kr: '유기적' }, color: '#be185d', icon: 'water',  audioFile: null },
              { id: 's3', name: { fr: 'Percus',    en: 'Perc',    mg: 'Percussion',  kr: '퍼커션' }, color: '#f9a8d4', icon: 'radio',  audioFile: null },
            ],
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 2022
  // ──────────────────────────────────────────────────────────
  {
    year: '2022',
    coverImage: null, // require('../assets/images/years/2022.jpg')
    albums: [
      {
        id: 'alb-22-1',
        title:    { fr: 'ORIGINES',  en: 'ORIGINS',  mg: 'NY NIANDOHANA', kr: '기원' },
        category: { fr: 'Acoustique', en: 'Acoustic', mg: 'Akoustika',    kr: '어쿠스틱' },
        color: '#84cc16',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Racines Profondes', en: 'Deep Roots', mg: 'Fakany Lalina', kr: '깊은 뿌리' },
            bpm: 75, key: 'G', duration: 245,
            description: { fr: 'Guitare acoustique et chants traditionnels entremêlés.', en: 'Acoustic guitar and traditional songs intertwined.', mg: 'Gitara akoustika sy hira nentim-paharazana.', kr: '어쿠스틱 기타와 전통 노래의 교차.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Guitare',  en: 'Guitar',  mg: 'Gitara',  kr: '기타' },  color: '#65a30d', icon: 'musical-notes', audioFile: null },
              { id: 's2', name: { fr: 'Voix',     en: 'Voice',   mg: 'Feo',     kr: '목소리' }, color: '#84cc16', icon: 'musical-note',  audioFile: null },
              { id: 's3', name: { fr: 'Percus',   en: 'Perc',    mg: 'Percussion', kr: '퍼커션' }, color: '#a3e635', icon: 'radio',       audioFile: null },
              { id: 's4', name: { fr: 'Cordes',   en: 'Strings', mg: 'Kofehy',  kr: '현악' },  color: '#bef264', icon: 'pulse',         audioFile: null },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Terre', en: 'Earth', mg: 'Tany', kr: '대지' },
            bpm: 82, key: 'D', duration: 220,
            description: { fr: 'La musique de la terre — simple, directe, honnête.', en: 'The music of the earth — simple, direct, honest.', mg: 'Mozika ny tany — tsotra, mivantana, mahatoky.', kr: '대지의 음악 — 단순하고, 직접적이며, 솔직한.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Acoustique', en: 'Acoustic', mg: 'Akoustika', kr: '어쿠스틱' }, color: '#4d7c0f', icon: 'musical-notes', audioFile: null },
              { id: 's2', name: { fr: 'Basse',      en: 'Bass',     mg: 'Basy',      kr: '베이스' },    color: '#84cc16', icon: 'musical-notes', audioFile: null },
              { id: 's3', name: { fr: 'Ambiance',   en: 'Ambient',  mg: 'Feo-manodidina', kr: '앰비언트' }, color: '#d9f99d', icon: 'water',     audioFile: null },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Forêt', en: 'Forest', mg: 'Ala', kr: '숲' },
            bpm: 68, key: 'Am', duration: 270,
            description: { fr: 'Sons de sous-bois et respirations de l\'espace sauvage.', en: 'Understory sounds and breath of wild space.', mg: 'Feo an\'ala sy fofonaina ny habaka an\'ala.', kr: '숲의 소리와 야생 공간의 숨결.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Nature',  en: 'Nature',  mg: 'Zavaboary', kr: '자연' },  color: '#65a30d', icon: 'water',         audioFile: null },
              { id: 's2', name: { fr: 'Guitare', en: 'Guitar',  mg: 'Gitara',    kr: '기타' },  color: '#84cc16', icon: 'musical-notes', audioFile: null },
            ],
          },
          {
            id: 't4',
            name: { fr: 'Cendres', en: 'Ashes', mg: 'Lavenona', kr: '재' },
            bpm: 60, key: 'Bm', duration: 295,
            description: { fr: 'Ce qui reste après le feu — beau dans sa fragilité.', en: 'What remains after fire — beautiful in its fragility.', mg: 'Izay tavela aorian\'ny afo — tsara amin\'ny fadiranovany.', kr: '불 이후에 남은 것 — 취약함 속의 아름다움.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Piano',  en: 'Piano',  mg: 'Pianô',  kr: '피아노' }, color: '#a3e635', icon: 'musical-note', audioFile: null },
              { id: 's2', name: { fr: 'Drones', en: 'Drones', mg: 'Drones', kr: '드론' },   color: '#84cc16', icon: 'water',        audioFile: null },
              { id: 's3', name: { fr: 'Voix',   en: 'Voice',  mg: 'Feo',    kr: '목소리' }, color: '#d9f99d', icon: 'musical-note', audioFile: null },
            ],
          },
        ],
      },
      {
        id: 'alb-22-2',
        title:    { fr: 'SKYLINE',   en: 'SKYLINE',  mg: 'RIVOTRA AVO', kr: '스카이라인' },
        category: { fr: 'Chillout',  en: 'Chillout', mg: 'Chillout',    kr: '칠아웃' },
        color: '#06b6d4',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Altitude', en: 'Altitude', mg: 'Haavony', kr: '고도' },
            bpm: 90, key: 'C', duration: 235,
            description: { fr: 'Vue panoramique depuis les hauteurs d\'une ville qui s\'endort.', en: 'Panoramic view from the heights of a sleeping city.', mg: 'Fijery midanadana avy amin\'ny haavon\'ny tanàna matory.', kr: '잠드는 도시의 높이에서 바라본 파노라마.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Pads',   en: 'Pads',   mg: 'Pad',    kr: '패드' },    color: '#0891b2', icon: 'water',         audioFile: null },
              { id: 's2', name: { fr: 'Beats',  en: 'Beats',  mg: 'Beats',  kr: '비트' },    color: '#06b6d4', icon: 'radio',         audioFile: null },
              { id: 's3', name: { fr: 'Lead',   en: 'Lead',   mg: 'Fitarihana', kr: '리드' }, color: '#67e8f9', icon: 'musical-note',  audioFile: null },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Nuages', en: 'Clouds', mg: 'Rahona', kr: '구름' },
            bpm: 85, key: 'Eb', duration: 250,
            description: { fr: 'Formes éphémères qui se dissolvent dans le ciel.', en: 'Ephemeral shapes dissolving into the sky.', mg: 'Endri-javatra vetivety mirefarefa amin\'ny lanitra.', kr: '하늘 속으로 사라지는 덧없는 형태들.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Arpeges', en: 'Arps',  mg: 'Arpège', kr: '아르페지오' }, color: '#22d3ee', icon: 'flash',        audioFile: null },
              { id: 's2', name: { fr: 'Nappe',   en: 'Pad',   mg: 'Nappe',  kr: '패드' },       color: '#06b6d4', icon: 'water',        audioFile: null },
              { id: 's3', name: { fr: 'Basse',   en: 'Bass',  mg: 'Basy',   kr: '베이스' },     color: '#0e7490', icon: 'musical-notes', audioFile: null },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Crépuscule', en: 'Dusk', mg: 'Takariva', kr: '황혼' },
            bpm: 78, key: 'F#m', duration: 275,
            description: { fr: 'La transition entre jour et nuit, capturée dans un groove doux.', en: 'The transition between day and night in a gentle groove.', mg: 'Ny fihodinana eo amin\'ny andro sy ny alina.', kr: '부드러운 그루브 속의 낮과 밤의 전환.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Batterie', en: 'Drums',  mg: 'Amponga', kr: '드럼' }, color: '#0891b2', icon: 'radio',         audioFile: null },
              { id: 's2', name: { fr: 'Rhodes',   en: 'Rhodes', mg: 'Rhodes',  kr: '로즈' }, color: '#06b6d4', icon: 'musical-note',  audioFile: null },
              { id: 's3', name: { fr: 'Voix',     en: 'Voice',  mg: 'Feo',     kr: '보이스' }, color: '#a5f3fc', icon: 'musical-note', audioFile: null },
            ],
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 2021
  // ──────────────────────────────────────────────────────────
  {
    year: '2021',
    coverImage: null, // require('../assets/images/years/2021.jpg')
    albums: [
      {
        id: 'alb-21-1',
        title:    { fr: 'BRUT',       en: 'RAW',        mg: 'HENJANA',       kr: '날것' },
        category: { fr: 'Industriel', en: 'Industrial', mg: 'Indostrialy',   kr: '인더스트리얼' },
        color: '#78716c',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Forge', en: 'Forge', mg: 'Sain-vy', kr: '용광로' },
            bpm: 130, key: 'Dm', duration: 250,
            description: { fr: 'Métal battu et vapeur — la musique de l\'usine.', en: 'Hammered metal and steam — the music of the factory.', mg: 'Vy voakapoka sy rivotra — mozika ny orinasa.', kr: '두드린 금속과 증기 — 공장의 음악.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Métal',  en: 'Metal',  mg: 'Vy',     kr: '금속' },   color: '#57534e', icon: 'radio',  audioFile: null },
              { id: 's2', name: { fr: 'Basse',  en: 'Bass',   mg: 'Basy',   kr: '베이스' }, color: '#78716c', icon: 'musical-notes', audioFile: null },
              { id: 's3', name: { fr: 'Vapeur', en: 'Steam',  mg: 'Rivotra', kr: '증기' },  color: '#a8a29e', icon: 'water',  audioFile: null },
              { id: 's4', name: { fr: 'FX',     en: 'FX',     mg: 'FX',     kr: '효과음' }, color: '#d6d3d1', icon: 'flash',  audioFile: null },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Engrenage', en: 'Gears', mg: 'Zironona', kr: '기어' },
            bpm: 142, key: 'Em', duration: 230,
            description: { fr: 'Mécanique de précision — chaque son à sa place exacte.', en: 'Precision mechanics — each sound in its exact place.', mg: 'Masinina marina — feo tsirairay amin\'ny toerany.', kr: '정밀 역학 — 각 소리가 정확한 위치에.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Mécanique', en: 'Mechanical', mg: 'Masinina', kr: '기계음' }, color: '#44403c', icon: 'radio',  audioFile: null },
              { id: 's2', name: { fr: 'Basse',     en: 'Bass',       mg: 'Basy',     kr: '베이스' }, color: '#78716c', icon: 'musical-notes', audioFile: null },
              { id: 's3', name: { fr: 'Lead',      en: 'Lead',       mg: 'Fitarihana', kr: '리드' }, color: '#a8a29e', icon: 'flash', audioFile: null },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Rouille', en: 'Rust', mg: 'Harafesina', kr: '녹' },
            bpm: 95, key: 'G#m', duration: 275,
            description: { fr: 'La beauté de ce qui se dégrade lentement.', en: 'The beauty of what slowly deteriorates.', mg: 'Ny hatsaran\'izay mih-ova moramora.', kr: '천천히 부식되는 것의 아름다움.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Texture',  en: 'Texture',  mg: 'Texture',  kr: '텍스처' }, color: '#78716c', icon: 'water',   audioFile: null },
              { id: 's2', name: { fr: 'Drones',   en: 'Drones',   mg: 'Drone',    kr: '드론' },   color: '#57534e', icon: 'water',   audioFile: null },
              { id: 's3', name: { fr: 'Percus',   en: 'Perc',     mg: 'Percussion', kr: '퍼커션' }, color: '#a8a29e', icon: 'radio',  audioFile: null },
            ],
          },
        ],
      },
      {
        id: 'alb-21-2',
        title:    { fr: 'FLEURS DE NUIT', en: 'NIGHT FLOWERS', mg: 'VONIN\'ALINA', kr: '밤의 꽃' },
        category: { fr: 'Dream Pop',     en: 'Dream Pop',     mg: 'Dream Pop',  kr: '드림 팝' },
        color: '#d946ef',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Pétales', en: 'Petals', mg: 'Ravon-vonin\'ahitra', kr: '꽃잎' },
            bpm: 76, key: 'Ab', duration: 235,
            description: { fr: 'Délicate et éphémère comme des pétales dans le vent.', en: 'Delicate and ephemeral like petals in the wind.', mg: 'Malemy sy vetivety toy ny ravon\'ahitra amin\'ny rivotra.', kr: '바람 속 꽃잎처럼 섬세하고 덧없는.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Voix',    en: 'Voice',  mg: 'Feo',    kr: '보이스' },  color: '#c026d3', icon: 'musical-note',  audioFile: null },
              { id: 's2', name: { fr: 'Guitare', en: 'Guitar', mg: 'Gitara', kr: '기타' },    color: '#d946ef', icon: 'musical-notes', audioFile: null },
              { id: 's3', name: { fr: 'Reverb',  en: 'Reverb', mg: 'Reverb', kr: '리버브' },  color: '#f0abfc', icon: 'water',         audioFile: null },
              { id: 's4', name: { fr: 'Synthé',  en: 'Synth',  mg: 'Synthe', kr: '신스' },    color: '#e879f9', icon: 'flash',         audioFile: null },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Clair de Lune', en: 'Moonlight', mg: 'Hazavan\'ny Volana', kr: '달빛' },
            bpm: 70, key: 'F#m', duration: 260,
            description: { fr: 'Lumière lunaire reflétée sur une surface d\'eau immobile.', en: 'Moonlight reflected on still water.', mg: 'Hazavan\'ny volana miseho amin\'ny rano mangina.', kr: '잔잔한 물에 반사된 달빛.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Piano',  en: 'Piano',  mg: 'Pianô',  kr: '피아노' }, color: '#a21caf', icon: 'musical-note',  audioFile: null },
              { id: 's2', name: { fr: 'Nappe',  en: 'Pad',    mg: 'Nappe',  kr: '패드' },   color: '#d946ef', icon: 'water',         audioFile: null },
              { id: 's3', name: { fr: 'Voix',   en: 'Voice',  mg: 'Feo',    kr: '보이스' }, color: '#f0abfc', icon: 'musical-note',  audioFile: null },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Rosée', en: 'Dew', mg: 'Oram-bato', kr: '이슬' },
            bpm: 65, key: 'E', duration: 215,
            description: { fr: 'Fraîcheur du petit matin cristallisée dans le son.', en: 'Early morning freshness crystallized in sound.', mg: 'Hamandoan\'ny maraina voatahiry amin\'ny feo.', kr: '소리로 결정화된 이른 아침의 신선함.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Harpe',  en: 'Harp',   mg: 'Harpe', kr: '하프' },     color: '#d946ef', icon: 'musical-notes', audioFile: null },
              { id: 's2', name: { fr: 'Cordes', en: 'Strings', mg: 'Kofehy', kr: '현악' },   color: '#e879f9', icon: 'musical-notes', audioFile: null },
              { id: 's3', name: { fr: 'Piano',  en: 'Piano',   mg: 'Pianô',  kr: '피아노' }, color: '#c026d3', icon: 'musical-note',  audioFile: null },
            ],
          },
        ],
      },
    ],
  },

  // ──────────────────────────────────────────────────────────
  // 2020
  // ──────────────────────────────────────────────────────────
  {
    year: '2020',
    coverImage: null, // require('../assets/images/years/2020.jpg')
    albums: [
      {
        id: 'alb-20-1',
        title:    { fr: 'PREMIER SOUFFLE', en: 'FIRST BREATH', mg: 'VOALOHANY',  kr: '첫 숨결' },
        category: { fr: 'Lo-fi',           en: 'Lo-fi',        mg: 'Lo-fi',      kr: '로파이' },
        color: '#34d399',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Début', en: 'Beginning', mg: 'Nanombohana', kr: '시작' },
            bpm: 70, key: 'C', duration: 215,
            description: { fr: 'Premier enregistrement — brut et sincère.', en: 'First recording — raw and sincere.', mg: 'Firaketana voalohany — henjana sy marina.', kr: '첫 번째 녹음 — 날것 그대로, 진심으로.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Piano',   en: 'Piano',  mg: 'Pianô',   kr: '피아노' }, color: '#059669', icon: 'musical-note',  audioFile: null },
              { id: 's2', name: { fr: 'Batterie', en: 'Drums', mg: 'Amponga', kr: '드럼' },   color: '#34d399', icon: 'radio',         audioFile: null },
              { id: 's3', name: { fr: 'Basse',   en: 'Bass',   mg: 'Basy',    kr: '베이스' }, color: '#6ee7b7', icon: 'musical-notes', audioFile: null },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Esquisses', en: 'Sketches', mg: 'Sary Angano', kr: '스케치' },
            bpm: 80, key: 'G', duration: 200,
            description: { fr: 'Idées musicales à l\'état brut — notes de carnet.', en: 'Raw musical ideas — notebook notes.', mg: 'Hevitra mozika henjana — fanamarihana.', kr: '날것의 음악적 아이디어 — 노트 메모.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Guitare',  en: 'Guitar', mg: 'Gitara',  kr: '기타' },  color: '#10b981', icon: 'musical-notes', audioFile: null },
              { id: 's2', name: { fr: 'Ambiance', en: 'Ambient', mg: 'Ambient', kr: '앰비언트' }, color: '#6ee7b7', icon: 'water',       audioFile: null },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Fin de Journée', en: 'End of Day', mg: 'Fiafaran\'andro', kr: '하루의 끝' },
            bpm: 65, key: 'Am', duration: 240,
            description: { fr: 'Le soulagement du soir après une longue journée.', en: 'Evening relief after a long day.', mg: 'Fampiononana ny hariva aorian\'ny andro lava.', kr: '긴 하루 후 저녁의 안도.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Piano',   en: 'Piano',  mg: 'Pianô',  kr: '피아노' }, color: '#34d399', icon: 'musical-note',  audioFile: null },
              { id: 's2', name: { fr: 'Nature',  en: 'Nature', mg: 'Zavaboary', kr: '자연' }, color: '#6ee7b7', icon: 'water',         audioFile: null },
              { id: 's3', name: { fr: 'Batterie', en: 'Drums', mg: 'Amponga', kr: '드럼' },   color: '#a7f3d0', icon: 'radio',         audioFile: null },
            ],
          },
        ],
      },
      {
        id: 'alb-20-2',
        title:    { fr: 'BÉTON',    en: 'CONCRETE', mg: 'BETON',   kr: '콘크리트' },
        category: { fr: 'Hip-hop',  en: 'Hip-hop',  mg: 'Hip-hop', kr: '힙합' },
        color: '#374151',
        coverImage: null,
        tracks: [
          {
            id: 't1',
            name: { fr: 'Asphalte', en: 'Asphalt', mg: 'Lalana', kr: '아스팔트' },
            bpm: 90, key: 'Cm', duration: 225,
            description: { fr: 'Rues urbaines et beats lo-fi granuleux.', en: 'Urban streets and grainy lo-fi beats.', mg: 'Lalana an-tanàna sy beats lo-fi misy voana.', kr: '도시 거리와 거친 로파이 비트.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Batterie', en: 'Drums', mg: 'Amponga',  kr: '드럼' },   color: '#1f2937', icon: 'radio',         audioFile: null },
              { id: 's2', name: { fr: 'Basse',    en: 'Bass',  mg: 'Basy',     kr: '베이스' }, color: '#374151', icon: 'musical-notes', audioFile: null },
              { id: 's3', name: { fr: 'Sample',   en: 'Sample', mg: 'Sample',  kr: '샘플' },   color: '#6b7280', icon: 'pulse',         audioFile: null },
              { id: 's4', name: { fr: 'Voix',     en: 'Voice', mg: 'Feo',      kr: '보이스' }, color: '#9ca3af', icon: 'musical-note',  audioFile: null },
            ],
          },
          {
            id: 't2',
            name: { fr: 'Nuit Urbaine', en: 'Urban Night', mg: 'Alina An-tanàna', kr: '도시의 밤' },
            bpm: 85, key: 'Gm', duration: 210,
            description: { fr: 'Néons et bitume — l\'atmosphère d\'une ville endormie.', en: 'Neons and tarmac — the atmosphere of a sleeping city.', mg: 'Neona sy asphalte — tontolo tanàna matory.', kr: '네온과 타르맥 — 잠든 도시의 분위기.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Kicks',  en: 'Kicks', mg: 'Daka',  kr: '킥' },   color: '#111827', icon: 'radio',         audioFile: null },
              { id: 's2', name: { fr: 'Synth',  en: 'Synth', mg: 'Synthe', kr: '신스' }, color: '#374151', icon: 'flash',         audioFile: null },
              { id: 's3', name: { fr: 'Cordes', en: 'Strings', mg: 'Kofehy', kr: '현악' }, color: '#6b7280', icon: 'musical-notes', audioFile: null },
            ],
          },
          {
            id: 't3',
            name: { fr: 'Freestyle', en: 'Freestyle', mg: 'Laharam-po', kr: '프리스타일' },
            bpm: 95, key: 'Fm', duration: 195,
            description: { fr: 'Improvisation pure sur un beat minimal et hypnotique.', en: 'Pure improvisation over a minimal hypnotic beat.', mg: 'Famoharana madio amin\'ny beat kely manohintohina.', kr: '최소한의 최면적 비트 위의 순수한 즉흥.' },
            audioFile: null,
            stems: [
              { id: 's1', name: { fr: 'Beat',  en: 'Beat',  mg: 'Beat',  kr: '비트' },   color: '#374151', icon: 'radio',  audioFile: null },
              { id: 's2', name: { fr: 'Voix',  en: 'Voice', mg: 'Feo',   kr: '보이스' }, color: '#6b7280', icon: 'musical-note', audioFile: null },
              { id: 's3', name: { fr: 'Vinyl', en: 'Vinyl', mg: 'Vinyl', kr: '바이닐' }, color: '#9ca3af', icon: 'pulse',  audioFile: null },
            ],
          },
        ],
      },
    ],
  },
];

// ============================================================
// HELPERS
// ============================================================

export function findYear(year: string): YearEntry | undefined {
  return MUSIC_DATA.find((d) => d.year === year);
}

export function findAlbum(albumId: string): { album: Album; yearEntry: YearEntry } | null {
  for (const yearEntry of MUSIC_DATA) {
    const album = yearEntry.albums.find((a) => a.id === albumId);
    if (album) return { album, yearEntry };
  }
  return null;
}

export function findTrack(
  albumId: string,
  trackId: string
): { track: Track; album: Album; yearEntry: YearEntry } | null {
  const result = findAlbum(albumId);
  if (!result) return null;
  const track = result.album.tracks.find((t) => t.id === trackId);
  if (!track) return null;
  return { track, album: result.album, yearEntry: result.yearEntry };
}
