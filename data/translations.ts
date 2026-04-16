import { Lang } from './music';

export interface UITranslation {
  title: string;
  index: string;
  browse: string;
  choose_album: string;
  stems_title: string;
  back: string;
  on: string;
  off: string;
  timeline: string;
  track_prefix: string;
  bpm_suffix: string;
  studio_mode: string;
  footer_tag: string;
  copy_link: string;
  share: string;
  download: string;
  locale: string;
  albums: string;
  tracks: string;
  tap_to_open: string;
}

export const UI_TRANSLATIONS: Record<Lang, UITranslation> = {
  fr: {
    title:       'ARCHIVE MUSICALE',
    index:       'Index',
    browse:      'Parcourir',
    choose_album:'Choisir l\'album',
    stems_title: 'COUCHES',
    back:        'Retour',
    on:          'ON',
    off:         'OFF',
    timeline:    'CHRONOLOGIE',
    track_prefix:'Piste',
    bpm_suffix:  'BPM',
    studio_mode: 'Studio Actif',
    footer_tag:  'Laboratoire d\'Archive Sonore',
    copy_link:   'Lien copié !',
    share:       'Partager',
    download:    'Télécharger',
    locale:      'fr-FR',
    albums:      'Albums',
    tracks:      'Pistes',
    tap_to_open: 'Appuyer pour ouvrir',
  },
  en: {
    title:       'MUSICAL ARCHIVE',
    index:       'Index',
    browse:      'Browse',
    choose_album:'Choose Album',
    stems_title: 'LAYERS',
    back:        'Back',
    on:          'ON',
    off:         'OFF',
    timeline:    'TIMELINE',
    track_prefix:'Track',
    bpm_suffix:  'BPM',
    studio_mode: 'Studio Active',
    footer_tag:  'Sonic Archive Lab',
    copy_link:   'Link copied!',
    share:       'Share',
    download:    'Download',
    locale:      'en-US',
    albums:      'Albums',
    tracks:      'Tracks',
    tap_to_open: 'Tap to open',
  },
  mg: {
    title:       'TAHIRY MOZIKA',
    index:       'Fidirana',
    browse:      'Hijery',
    choose_album:'Mifidy rakikira',
    stems_title: 'LAYERS',
    back:        'Miverina',
    on:          'ON',
    off:         'OFF',
    timeline:    'TANTARA',
    track_prefix:'Hira',
    bpm_suffix:  'BPM',
    studio_mode: 'Mandeha ny Studio',
    footer_tag:  'Laboratoara Tahiry Mozika',
    copy_link:   'Voadika ny rohy!',
    share:       'Zaraina',
    download:    'Hisintona',
    locale:      'mg-MG',
    albums:      'Rakikira',
    tracks:      'Hira',
    tap_to_open: 'Tsindrio hanokatra',
  },
  kr: {
    title:       '음악 아카이브',
    index:       '인덱스',
    browse:      '탐색하기',
    choose_album:'앨범 선택',
    stems_title: '레이어',
    back:        '뒤로',
    on:          '켜짐',
    off:         '꺼짐',
    timeline:    '타임라인',
    track_prefix:'트랙',
    bpm_suffix:  'BPM',
    studio_mode: '스튜디오 모드',
    footer_tag:  '소닉 아카이브 랩',
    copy_link:   '링크가 복사되었습니다!',
    share:       '공유하기',
    download:    '다운로드',
    locale:      'ko-KR',
    albums:      '앨범',
    tracks:      '트랙',
    tap_to_open: '열려면 탭하세요',
  },
};
