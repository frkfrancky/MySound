import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Linking,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Audio } from 'expo-av';
import { Asset } from 'expo-asset';
import AppHeader from '../components/AppHeader';
import ScreenWrapper from '../components/ScreenWrapper';
import { useLang, gt } from '../context/LangContext';
import { UI_TRANSLATIONS } from '../data/translations';
import { findTrack, Stem } from '../data/music';

// ────────────────────────────────────────────────
// Helpers
// ────────────────────────────────────────────────

function formatTime(ms: number): string {
  if (!isFinite(ms) || isNaN(ms) || ms < 0) return '0:00';
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// ────────────────────────────────────────────────
// StemTile — carré interactif pour la grille (desktop)
// ────────────────────────────────────────────────

interface StemTileProps {
  stem: Stem;
  isMuted: boolean;
  onToggle: () => void;
  lang: string;
  tileSize: number;
}

function StemTile({ stem, isMuted, onToggle, lang, tileSize }: StemTileProps) {
  const name = gt(stem.name, lang as any);
  const unavailable = stem.audioFile === null;
  return (
    <Pressable
      onPress={unavailable ? undefined : onToggle}
      style={({ pressed }) => [
        tileStyles.tile,
        { width: tileSize, height: tileSize * 0.85 },
        unavailable
          ? tileStyles.tileUnavailable
          : isMuted ? tileStyles.tileMuted : { backgroundColor: stem.color + '22', borderColor: stem.color },
        !unavailable && pressed && tileStyles.tilePressed,
      ]}
    >
      <View style={[tileStyles.topBar, { backgroundColor: unavailable ? '#e4e4e7' : isMuted ? '#e4e4e7' : stem.color }]} />
      <View style={tileStyles.iconWrap}>
        <Ionicons
          name={stem.icon as any}
          size={tileSize * 0.18}
          color={unavailable ? '#d1d5db' : isMuted ? '#9ca3af' : stem.color}
        />
      </View>
      <Text
        style={[tileStyles.name, (isMuted || unavailable) && tileStyles.nameMuted, { fontSize: tileSize * 0.13 }]}
        numberOfLines={1}
      >
        {name}
      </Text>
      <View style={[tileStyles.badge, unavailable ? tileStyles.badgeUnavailable : isMuted ? tileStyles.badgeMuted : { backgroundColor: stem.color }]}>
        <Text style={[tileStyles.badgeText, (isMuted || unavailable) && tileStyles.badgeTextMuted]}>
          {unavailable ? 'N/A' : isMuted ? 'OFF' : 'ON'}
        </Text>
      </View>
    </Pressable>
  );
}

const tileStyles = StyleSheet.create({
  tile: {
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#e4e4e7',
    backgroundColor: '#f9fafb',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    overflow: 'hidden',
    position: 'relative',
  },
  tileMuted: {
    backgroundColor: '#f4f4f5',
    borderColor: '#e4e4e7',
    opacity: 0.6,
  },
  tileUnavailable: {
    backgroundColor: '#f9fafb',
    borderColor: '#e4e4e7',
    opacity: 0.45,
  },
  tilePressed: {
    transform: [{ scale: 0.95 }],
  },
  topBar: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    height: 5,
  },
  iconWrap: {
    marginTop: 14,
  },
  name: {
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    color: '#1A1A1A',
  },
  nameMuted: {
    color: '#9ca3af',
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    marginBottom: 6,
  },
  badgeMuted: {
    backgroundColor: '#e4e4e7',
  },
  badgeUnavailable: {
    backgroundColor: '#e4e4e7',
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
    color: '#ffffff',
    textTransform: 'uppercase',
  },
  badgeTextMuted: {
    color: '#9ca3af',
  },
});

// ────────────────────────────────────────────────
// StemRow — ligne pour le layout mobile
// ────────────────────────────────────────────────

interface StemRowProps {
  stem: Stem;
  isMuted: boolean;
  onToggle: () => void;
  lang: string;
  albumColor: string;
}

function StemRow({ stem, isMuted, onToggle, lang, albumColor }: StemRowProps) {
  const name = gt(stem.name, lang as any);
  const unavailable = stem.audioFile === null;
  return (
    <Pressable
      onPress={unavailable ? undefined : onToggle}
      style={({ pressed }) => [
        rowStyles.container,
        (isMuted || unavailable) && rowStyles.containerMuted,
        !unavailable && pressed && rowStyles.containerPressed,
      ]}
    >
      <View style={rowStyles.left}>
        <View style={[rowStyles.colorDot, { backgroundColor: unavailable ? '#e4e4e7' : isMuted ? '#d1d5db' : stem.color }]} />
        <View style={[rowStyles.iconBox, (isMuted || unavailable) ? rowStyles.iconBoxMuted : rowStyles.iconBoxActive]}>
          <Ionicons name={stem.icon as any} size={16} color={(isMuted || unavailable) ? '#9ca3af' : albumColor} />
        </View>
        <Text style={[rowStyles.name, (isMuted || unavailable) && rowStyles.nameMuted]}>{name}</Text>
      </View>
      <Text style={[rowStyles.status, (!isMuted && !unavailable) ? rowStyles.statusOn : rowStyles.statusOff]}>
        {unavailable ? 'N/A' : isMuted ? 'OFF' : 'ON'}
      </Text>
    </Pressable>
  );
}

const rowStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 16,
    backgroundColor: '#F0F0FA',
    borderRadius: 28,
  },
  containerMuted: { backgroundColor: '#f9fafb', opacity: 0.55 },
  containerPressed: { transform: [{ scale: 0.97 }] },
  left: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  colorDot: { width: 10, height: 10, borderRadius: 5 },
  iconBox: { padding: 7, borderRadius: 12 },
  iconBoxActive: { backgroundColor: '#ffffff' },
  iconBoxMuted: { backgroundColor: '#e5e7eb' },
  name: { fontSize: 16, fontWeight: '700', color: '#27272a', letterSpacing: 0.2 },
  nameMuted: { color: '#9ca3af' },
  status: { fontSize: 12, fontWeight: '900', letterSpacing: 2, textTransform: 'uppercase' },
  statusOn: { color: '#4f46e5' },
  statusOff: { color: '#d1d5db' },
});

// ────────────────────────────────────────────────
// Écran principal
// ────────────────────────────────────────────────

export default function StudioScreen() {
  const router = useRouter();
  const { lang, setLang } = useLang();
  const t = UI_TRANSLATIONS[lang];
  const { width } = useWindowDimensions();
  const isDesktop = width >= 680;
  const isFocused = useIsFocused();

  const { albumId, trackId } = useLocalSearchParams<{ albumId: string; trackId: string }>();
  const result = findTrack(albumId ?? '', trackId ?? '');

  // ── État lecteur ──
  const [isPlaying, setIsPlaying]     = useState(false);
  const [isLooping, setIsLooping]     = useState(true);
  const [mutedStems, setMutedStems]   = useState<Record<string, boolean>>({});
  const [progressMs, setProgressMs]   = useState(0);
  const [barWidth, setBarWidth]       = useState(1);
  // durationMs est un state (pas un ref) pour que l'affichage se mette à jour
  const [durationMs, setDurationMs]   = useState(
    Math.max(1, (result?.track?.duration ?? 180) * 1000)
  );

  const soundsRef   = useRef<Record<string, Audio.Sound>>({});
  const timerRef    = useRef<ReturnType<typeof setInterval> | null>(null);
  const durationRef = useRef(result?.track?.duration ?? 180);
  const progressRef = useRef(0);       // miroir de progressMs sans stale closure
  const isLoopingRef = useRef(true);   // idem pour isLooping

  useEffect(() => { isLoopingRef.current = isLooping; }, [isLooping]);

  useEffect(() => {
    if (!result || !isFocused) return;
    // Durée initiale issue des données
    const dataDuration = Math.max(1, result.track.duration);
    durationRef.current = dataDuration;
    setDurationMs(dataDuration * 1000);
    setProgressMs(0);
    progressRef.current = 0;

    const load = async () => {
      await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
      const newSounds: Record<string, Audio.Sound> = {};
      let durFound = false;

      // Valide : fini, > 0, pas NaN.  NaN <= 0 = false en JS → le guard seul ne suffisait pas.
      const applyRealDuration = (ms: number | undefined | null) => {
        if (durFound) return;
        const n = ms ?? 0;
        if (!Number.isFinite(n) || n <= 0) return;
        durFound = true;
        durationRef.current = n / 1000;
        setDurationMs(n);
      };

      let firstSound: Audio.Sound | null = null;

      for (const stem of result.track.stems) {
        if (stem.audioFile !== null) {
          try {
            const { sound, status } = await Audio.Sound.createAsync(
              stem.audioFile,
              { shouldPlay: false, volume: 1 },
            );
            newSounds[stem.id] = sound;
            if (!firstSound) firstSound = sound;

            // Chemin synchrone (natif) : durée déjà présente dans le status
            if (status.isLoaded) applyRealDuration(status.durationMillis);
          } catch (e) {
            console.warn(`Impossible de charger ${stem.id}:`, e);
          }
        }
      }

      soundsRef.current = newSounds;

      // Chemin asynchrone (web) : écouter le premier son, se désabonner dès la durée trouvée
      if (!durFound && firstSound) {
        const s = firstSound; // capture pour le callback
        s.setOnPlaybackStatusUpdate((status) => {
          if (!status.isLoaded) return;
          applyRealDuration(status.durationMillis);
          if (durFound) s.setOnPlaybackStatusUpdate(null); // one-shot
        });
      }
    };
    load();
    return () => { cleanup(); };
  }, [albumId, trackId, isFocused]);

  // Spacebar → play/pause (web seulement, uniquement quand la page est active)
  const togglePlayRef = useRef<() => Promise<void>>();
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const handleKey = (e: KeyboardEvent) => {
      if (!isFocused) return;
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlayRef.current?.();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isFocused]);

  const cleanup = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    Object.values(soundsRef.current).forEach((s) => {
      s.stopAsync().catch(() => {}).then(() => s.unloadAsync().catch(() => {}));
    });
    soundsRef.current = {};
    setIsPlaying(false);
  };

  useFocusEffect(
    useCallback(() => {
      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
        const sounds = Object.values(soundsRef.current);
        soundsRef.current = {};
        sounds.forEach((s) => s.stopAsync().catch(() => {}).then(() => s.unloadAsync().catch(() => {})));
        setIsPlaying(false);
        setProgressMs(0);
      };
    }, [])
  );

  const togglePlay = async () => {
    if (isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      for (const s of Object.values(soundsRef.current)) await s.pauseAsync().catch(() => {});
      setIsPlaying(false);
    } else {
      if (progressRef.current >= durationRef.current * 1000) await seekTo(0);
      for (const s of Object.values(soundsRef.current)) await s.playAsync().catch(() => {});
      timerRef.current = setInterval(() => {
        const next = progressRef.current + 100;
        const endMs = durationRef.current * 1000;
        if (next >= endMs) {
          if (isLoopingRef.current) {
            progressRef.current = 0;
            setProgressMs(0);
            const sounds = Object.values(soundsRef.current);
            Promise.all(sounds.map(s => s.setPositionAsync(0).catch(() => {})))
              .then(() => Promise.all(sounds.map(s => s.playAsync().catch(() => {}))));
          } else {
            clearInterval(timerRef.current!);
            progressRef.current = endMs;
            setProgressMs(endMs);
            setIsPlaying(false);
          }
        } else {
          progressRef.current = next;
          setProgressMs(next);
        }
      }, 100);
      setIsPlaying(true);
    }
  };
  // Maintenir la référence à jour pour le listener spacebar
  togglePlayRef.current = togglePlay;

  // Téléchargement de l'audio complet
  const handleDownload = async () => {
    if (!result) return;
    const audioFile = result.track.audioFile;
    if (audioFile === null) return; // pas encore disponible

    try {
      const asset = Asset.fromModule(audioFile);
      await asset.downloadAsync();
      const uri = asset.uri;
      const filename = `${gt(result.track.name, lang).replace(/\s+/g, '_')}.mp3`;

      if (Platform.OS === 'web') {
        const a = document.createElement('a');
        a.href = uri;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else {
        if (await Linking.canOpenURL(uri)) {
          await Linking.openURL(uri);
        }
      }
    } catch (e) {
      console.warn('Téléchargement échoué :', e);
    }
  };

  const seekTo = async (ratio: number) => {
    const clamped = Math.max(0, Math.min(ratio, 1));
    const newMs   = Math.round(clamped * durationRef.current * 1000);
    progressRef.current = newMs;
    setProgressMs(newMs);
    for (const s of Object.values(soundsRef.current)) await s.setPositionAsync(newMs).catch(() => {});
  };

  const toggleMute = async (stemId: string) => {
    const nowMuted = !mutedStems[stemId];
    setMutedStems((prev) => ({ ...prev, [stemId]: nowMuted }));
    const sound = soundsRef.current[stemId];
    if (sound) {
      // Uniquement changer le volume — le son joue toujours en arrière-plan (vol=0),
      // donc la tête de lecture est déjà synchronisée avec les autres couches.
      await sound.setVolumeAsync(nowMuted ? 0 : 1).catch(() => {});
    }
  };

  // ────────────────────────────────────────────────
  if (!result) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Piste introuvable.</Text>
      </SafeAreaView>
    );
  }

  const { track, album, yearEntry } = result;
  const hasAudio = track.audioFile !== null && track.audioFile !== undefined;

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.push({ pathname: '/tracks', params: { albumId: album.id } });
    }
  };
  const activeStemCount = track.stems.filter((s) => !mutedStems[s.id]).length;
  const progress        = durationMs > 0 ? progressMs / durationMs : 0;
  const progressPx      = barWidth * progress;
  const thumbLeft       = progressPx - 10;

  // ─────────────────────────────────────────────────
  // LAYOUT DESKTOP (≥ 680 px)
  // ─────────────────────────────────────────────────
  if (isDesktop) {
    const tileSize = Math.min(Math.floor((width * 0.56 - 40) / 3 - 12), 160);

    return (
      <SafeAreaView style={styles.container}>
        <ScreenWrapper>
          <View style={desktop.root}>

            {/* ── HEADER ── */}
            <AppHeader
              title={t.title}
              lang={lang}
              setLang={setLang}
              crumbs={[
                { label: t.index, onPress: () => router.push('/') },
                { label: yearEntry.year, onPress: () => router.push({ pathname: '/albums', params: { year: yearEntry.year } }) },
                { label: gt(album.title, lang), onPress: () => router.push({ pathname: '/tracks', params: { albumId: album.id } }) },
                { label: gt(track.name, lang), active: true },
              ]}
            />

            {/* ── MAIN ROW ── */}
            <View style={desktop.mainRow}>

              {/* LEFT — Track info */}
              <View style={desktop.leftPanel}>
                {/* Stem activity indicator bars */}
                <View style={desktop.stemBars}>
                  {track.stems.map((stem) => (
                    <View
                      key={stem.id}
                      style={[
                        desktop.stemBar,
                        !mutedStems[stem.id]
                          ? { backgroundColor: stem.color, opacity: isPlaying ? 1 : 0.5 }
                          : { backgroundColor: '#e4e4e7' },
                      ]}
                    />
                  ))}
                </View>

                <Text style={desktop.trackName} numberOfLines={3}>
                  {gt(track.name, lang)}
                </Text>

                <Text style={desktop.albumName}>
                  {gt(album.title, lang)}
                </Text>

                <Text style={desktop.trackMeta}>
                  {track.bpm} {t.bpm_suffix} · {track.key}
                </Text>

                <Text style={desktop.trackDesc}>
                  "{gt(track.description, lang)}"
                </Text>

                {/* Active stems count */}
                <View style={desktop.activeBadge}>
                  <Text style={desktop.activeBadgeText}>
                    {activeStemCount}/{track.stems.length} {t.stems_title}
                  </Text>
                </View>
              </View>

              {/* RIGHT — Stem grid */}
              <View style={desktop.rightPanel}>
                <View style={desktop.stemGrid}>
                  {track.stems.map((stem: Stem) => (
                    <StemTile
                      key={stem.id}
                      stem={stem}
                      isMuted={!!mutedStems[stem.id]}
                      onToggle={() => toggleMute(stem.id)}
                      lang={lang}
                      tileSize={tileSize}
                    />
                  ))}
                </View>
              </View>

            </View>

            {/* ── BOTTOM PLAY BAR ── */}
            <View style={desktop.playBar}>

              {/* Play button */}
              <TouchableOpacity onPress={togglePlay} style={desktop.playBtn} activeOpacity={0.85}>
                <Ionicons
                  name={isPlaying ? 'pause' : 'play'}
                  size={30}
                  color="#ffffff"
                  style={isPlaying ? undefined : { marginLeft: 4 }}
                />
              </TouchableOpacity>

              {/* Progress + times */}
              <View style={desktop.progressArea}>
                <Text style={desktop.timeText}>{formatTime(progressMs)}</Text>
                <View
                  style={desktop.progressBar}
                  onLayout={(e) => setBarWidth(e.nativeEvent.layout.width)}
                  onStartShouldSetResponder={() => true}
                  onMoveShouldSetResponder={() => true}
                  onResponderGrant={(e) => seekTo(e.nativeEvent.locationX / barWidth)}
                  onResponderMove={(e)  => seekTo(e.nativeEvent.locationX / barWidth)}
                >
                  <View style={[desktop.progressFill, { width: progressPx }]} />
                  <View style={[desktop.progressThumb, { left: thumbLeft }]} />
                </View>
                <Text style={desktop.timeText}>{formatTime(durationMs)}</Text>
              </View>

              {/* Boucle */}
              <TouchableOpacity
                onPress={() => setIsLooping(v => !v)}
                style={[desktop.loopBtn, isLooping && desktop.loopBtnActive]}
              >
                <Ionicons name="repeat" size={18} color={isLooping ? '#ffffff' : '#a1a1aa'} />
              </TouchableOpacity>

              {/* Télécharger */}
              <TouchableOpacity
                onPress={handleDownload}
                style={[desktop.downloadBtn, !hasAudio && desktop.downloadBtnDisabled]}
                disabled={!hasAudio}
              >
                <Ionicons name="download-outline" size={18} color={hasAudio ? '#1A1A1A' : '#d1d5db'} />
                <Text style={[desktop.downloadBtnText, !hasAudio && desktop.downloadBtnTextDisabled]}>
                  {hasAudio ? t.download : 'N/A'}
                </Text>
              </TouchableOpacity>

              {/* Studio mode tag */}
              <View style={desktop.studioTag}>
                <Ionicons name="radio" size={14} color="#a1a1aa" />
                <Text style={desktop.studioTagText}>{t.studio_mode}</Text>
              </View>

            </View>

          </View>
        </ScreenWrapper>
      </SafeAreaView>
    );
  }

  // ─────────────────────────────────────────────────
  // LAYOUT MOBILE (< 680 px)
  // ─────────────────────────────────────────────────
  return (
    <SafeAreaView style={styles.container}>
      <ScreenWrapper>

        {/* ── HEADER ── */}
        <AppHeader
          title={t.title}
          lang={lang}
          setLang={setLang}
          crumbs={[
            { label: t.index, onPress: () => router.push('/') },
            { label: yearEntry.year, onPress: () => router.push({ pathname: '/albums', params: { year: yearEntry.year } }) },
            { label: gt(album.title, lang), onPress: () => router.push({ pathname: '/tracks', params: { albumId: album.id } }) },
            { label: gt(track.name, lang), active: true },
          ]}
        />

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

          {/* ── CARTE LECTEUR (fond sombre) ── */}
          <View style={styles.playerCard}>
            {/* Close + download */}
            <View style={styles.cardTopRow}>
              <TouchableOpacity onPress={handleBack} style={styles.closeBtn}>
                <Ionicons name="close" size={24} color="#ffffff" />
              </TouchableOpacity>

              <View style={styles.cardTopRight}>
                {/* Boucle */}
                <TouchableOpacity
                  onPress={() => setIsLooping(v => !v)}
                  style={[styles.loopBtn, isLooping && styles.loopBtnActive]}
                >
                  <Ionicons name="repeat" size={16} color={isLooping ? '#ffffff' : 'rgba(255,255,255,0.45)'} />
                </TouchableOpacity>

                {/* Télécharger */}
                <TouchableOpacity
                  onPress={handleDownload}
                  disabled={!hasAudio}
                  style={[styles.downloadBtn, !hasAudio && styles.downloadBtnDisabled]}
                >
                  <Ionicons name="download-outline" size={16} color={hasAudio ? '#ffffff' : 'rgba(255,255,255,0.3)'} />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.playerMeta}>
              <Text style={styles.playerMetaText}>
                {track.bpm} {t.bpm_suffix} · {track.key}
              </Text>
            </View>

            <View style={styles.playArea}>
              <TouchableOpacity onPress={togglePlay} style={styles.playBtn} activeOpacity={0.85}>
                <Ionicons
                  name={isPlaying ? 'pause' : 'play'}
                  size={42}
                  color="#ffffff"
                  style={isPlaying ? undefined : { marginLeft: 5 }}
                />
              </TouchableOpacity>
            </View>

            <Text style={styles.trackName}>{gt(track.name, lang)}</Text>
            <Text style={styles.trackDesc}>"{gt(track.description, lang)}"</Text>

            <View style={styles.stemBars}>
              {track.stems.map((stem) => (
                <View
                  key={stem.id}
                  style={[
                    styles.stemBar,
                    !mutedStems[stem.id]
                      ? { backgroundColor: '#7C3AED', opacity: isPlaying ? 1 : 0.6 }
                      : { backgroundColor: 'rgba(255,255,255,0.1)' },
                  ]}
                />
              ))}
            </View>
          </View>

          {/* ── CARTE CONTRÔLES ── */}
          <View style={[styles.controlCard, { backgroundColor: hexToRgba(album.color, 0.06) }]}>

            {/* Barre de progression */}
            <View style={styles.timelineSection}>
              <View
                style={styles.progressBar}
                onLayout={(e) => setBarWidth(e.nativeEvent.layout.width)}
                onStartShouldSetResponder={() => true}
                onMoveShouldSetResponder={() => true}
                onResponderGrant={(e) => seekTo(e.nativeEvent.locationX / barWidth)}
                onResponderMove={(e)  => seekTo(e.nativeEvent.locationX / barWidth)}
              >
                <View style={[styles.progressFill, { width: progressPx }]} />
                <View style={[styles.progressThumb, { left: thumbLeft }]} />
              </View>
              <View style={styles.timeLabels}>
                <Text style={styles.timeText}>{formatTime(progressMs)}</Text>
                <Text style={styles.timeText}>{formatTime(durationMs)}</Text>
              </View>
            </View>

            {/* Stems */}
            <View style={styles.stemsSection}>
              <Text style={styles.stemsTitle}>
                {t.stems_title} ({activeStemCount}/{track.stems.length})
              </Text>
              <View style={styles.stemsList}>
                {track.stems.map((stem: Stem) => (
                  <StemRow
                    key={stem.id}
                    stem={stem}
                    isMuted={!!mutedStems[stem.id]}
                    onToggle={() => toggleMute(stem.id)}
                    lang={lang}
                    albumColor={album.color}
                  />
                ))}
              </View>
            </View>

            {/* Bouton retour */}
            <TouchableOpacity onPress={handleBack} style={styles.backBtn}>
              <Text style={styles.backBtnText}>{t.back}</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </ScreenWrapper>
    </SafeAreaView>
  );
}

// ────────────────────────────────────────────────
// Styles mobiles
// ────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7F2' },
  scroll: { paddingBottom: 28 },

  playerCard: {
    backgroundColor: '#101F3E',
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    padding: 32,
    paddingTop: 20,
    overflow: 'hidden',
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  closeBtn: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center', justifyContent: 'center',
  },
  cardTopRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  loopBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center', justifyContent: 'center',
  },
  loopBtnActive: {
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderColor: 'rgba(255,255,255,0.5)',
  },
  downloadBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
  },
  downloadBtnDisabled: {
    opacity: 0.4,
  },
  playerMeta: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginBottom: 36,
  },
  playerMetaText: {
    fontSize: 15, fontWeight: '700',
    color: 'rgba(255,255,255,0.55)',
    letterSpacing: 1.5, textTransform: 'uppercase',
  },
  playArea: { alignItems: 'center', marginBottom: 28 },
  playBtn: {
    width: 96, height: 96, borderRadius: 48,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
  },
  trackName: {
    fontSize: 38, fontWeight: '900', fontStyle: 'italic',
    textTransform: 'uppercase', letterSpacing: -1,
    color: '#ffffff', textAlign: 'center',
    lineHeight: 42, marginBottom: 12,
  },
  trackDesc: {
    fontSize: 15, color: 'rgba(255,255,255,0.45)',
    textAlign: 'center', fontStyle: 'italic',
    lineHeight: 22, marginBottom: 28, paddingHorizontal: 16,
  },
  stemBars: { flexDirection: 'row', gap: 4, height: 6 },
  stemBar: { flex: 1, borderRadius: 3 },

  controlCard: { padding: 32, paddingTop: 36 },

  timelineSection: { marginBottom: 32 },
  progressBar: {
    height: 12, backgroundColor: '#e4e4e7',
    borderRadius: 6, position: 'relative', overflow: 'visible',
  },
  progressFill: {
    position: 'absolute', top: 0, left: 0,
    height: 12, backgroundColor: '#1A1A1A', borderRadius: 6,
  },
  progressThumb: {
    position: 'absolute', top: -4,
    width: 20, height: 20, borderRadius: 10,
    backgroundColor: '#ffffff', borderWidth: 2, borderColor: '#1A1A1A',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2, shadowRadius: 4, elevation: 3,
  },
  timeLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  timeText: { fontSize: 14, fontWeight: '700', color: '#a1a1aa' },

  stemsSection: { marginBottom: 28 },
  stemsTitle: {
    fontSize: 13, fontWeight: '900', textTransform: 'uppercase',
    letterSpacing: 3.5, color: '#a1a1aa', marginBottom: 16,
  },
  stemsList: { gap: 10 },

  backBtn: {
    paddingVertical: 20, backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 32, alignItems: 'center',
  },
  backBtnText: {
    fontSize: 15, fontWeight: '900', textTransform: 'uppercase',
    letterSpacing: 4, color: '#71717a',
  },
});

// ────────────────────────────────────────────────
// Styles desktop
// ────────────────────────────────────────────────

const desktop = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F8F7F2',
    flexDirection: 'column',
  },

  downloadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 9,
    paddingHorizontal: 16,
    backgroundColor: '#1A1A1A',
    borderRadius: 22,
  },
  downloadBtnDisabled: {
    backgroundColor: '#f4f4f5',
    borderWidth: 1.5,
    borderColor: '#e4e4e7',
  },
  downloadBtnText: {
    fontSize: 12, fontWeight: '900', textTransform: 'uppercase',
    letterSpacing: 1.5, color: '#ffffff',
  },
  downloadBtnTextDisabled: {
    color: '#d1d5db',
  },

  mainRow: {
    flex: 1,
    flexDirection: 'row',
  },

  leftPanel: {
    flex: 4,
    padding: 40,
    paddingTop: 0,
    justifyContent: 'center',
    borderRightWidth: 1,
    borderRightColor: '#e4e4e7',
  },
  stemBars: {
    flexDirection: 'row',
    gap: 5,
    height: 5,
    marginBottom: 36,
  },
  stemBar: {
    flex: 1,
    borderRadius: 3,
  },
  trackName: {
    fontSize: 64,
    fontWeight: '900',
    fontStyle: 'italic',
    textTransform: 'uppercase',
    letterSpacing: -2,
    color: '#1A1A1A',
    lineHeight: 68,
    marginBottom: 12,
  },
  albumName: {
    fontSize: 18,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 3,
    color: '#a1a1aa',
    marginBottom: 10,
  },
  trackMeta: {
    fontSize: 16,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 2,
    color: '#71717a',
    marginBottom: 20,
  },
  trackDesc: {
    fontSize: 17,
    fontStyle: 'italic',
    color: '#a1a1aa',
    lineHeight: 26,
    marginBottom: 32,
  },
  activeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#e4e4e7',
  },
  activeBadgeText: {
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 2.5,
    color: '#71717a',
  },

  rightPanel: {
    flex: 6,
    padding: 32,
    paddingTop: 0,
    justifyContent: 'center',
  },
  stemGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'flex-start',
  },

  // Play bar (bas)
  playBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    paddingHorizontal: 32,
    paddingVertical: 22,
    borderTopWidth: 1,
    borderTopColor: '#e4e4e7',
    backgroundColor: '#ffffff',
  },
  playBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 6,
  },
  progressArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#e4e4e7',
    borderRadius: 3,
    position: 'relative',
    overflow: 'visible',
    cursor: 'pointer' as any,
  },
  progressFill: {
    position: 'absolute', top: 0, left: 0,
    height: 6, backgroundColor: '#1A1A1A', borderRadius: 3,
  },
  progressThumb: {
    position: 'absolute', top: -7,
    width: 20, height: 20, borderRadius: 10,
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#1A1A1A',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15, shadowRadius: 4, elevation: 4,
  },
  timeText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#a1a1aa',
    flexShrink: 0,
  },
  loopBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f4f4f5',
    borderWidth: 1.5,
    borderColor: '#e4e4e7',
    flexShrink: 0,
  },
  loopBtnActive: {
    backgroundColor: '#1A1A1A',
    borderColor: '#1A1A1A',
  },
  studioTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexShrink: 0,
  },
  studioTagText: {
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 2,
    color: '#a1a1aa',
  },
});
