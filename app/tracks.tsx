import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AppHeader from '../components/AppHeader';
import EditorialSlider from '../components/EditorialSlider';
import ScreenWrapper from '../components/ScreenWrapper';
import { useLang, gt } from '../context/LangContext';
import { UI_TRANSLATIONS } from '../data/translations';
import { findAlbum } from '../data/music';

export default function TracksScreen() {
  const router = useRouter();
  const { lang, setLang } = useLang();
  const t = UI_TRANSLATIONS[lang];
  const { albumId } = useLocalSearchParams<{ albumId: string }>();

  const result = findAlbum(albumId ?? '');
  const [activeIndex, setActiveIndex] = useState(0);

  if (!result) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Album introuvable.</Text>
      </SafeAreaView>
    );
  }

  const { album, yearEntry } = result;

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
            { label: gt(album.title, lang), active: true },
          ]}
        />

        {/* ── BOUTON RETOUR au-dessus du slider ── */}
        <View style={styles.backRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={22} color="#1A1A1A" />
            <Text style={styles.backBtnLabel}>{t.back}</Text>
          </TouchableOpacity>
        </View>

        {/* ── SLIDER PISTES ── */}
        <View style={styles.sliderArea}>
          <EditorialSlider
            items={album.tracks}
            activeIndex={activeIndex}
            onChange={setActiveIndex}
            renderItem={(track, isCenter, idx, cardSize) => (
              <TouchableOpacity
                activeOpacity={0.92}
                onPress={() => isCenter
                  ? router.push({ pathname: '/studio', params: { albumId: album.id, trackId: track.id } })
                  : setActiveIndex(idx)
                }
                style={[
                  styles.card,
                  {
                    width: cardSize,
                    height: cardSize,
                    backgroundColor: album.color + '0D',
                  },
                ]}
              >
                {/* Barre de couleur en haut */}
                <View style={[styles.colorBar, { backgroundColor: album.color }]} />

                {/* Icône musicale */}
                <View style={styles.iconArea}>
                  <View style={[
                    styles.iconCircle,
                    {
                      borderColor: album.color,
                      width: cardSize * 0.24,
                      height: cardSize * 0.24,
                      borderRadius: cardSize * 0.12,
                    },
                  ]}>
                    <Ionicons
                      name="musical-notes"
                      size={cardSize * 0.10}
                      color={album.color}
                    />
                  </View>
                </View>

                {/* Infos piste */}
                <View style={styles.cardBody}>
                  <Text style={[styles.cardNumber, { fontSize: Math.round(cardSize * 0.038) }]}>
                    {t.track_prefix} #{String(idx + 1).padStart(2, '0')}
                  </Text>
                  <Text
                    style={[styles.cardName, { fontSize: Math.round(cardSize * 0.085) }]}
                    numberOfLines={2}
                    adjustsFontSizeToFit
                  >
                    {gt(track.name, lang)}
                  </Text>
                  <Text style={[styles.cardMeta, { fontSize: Math.round(cardSize * 0.040) }]}>
                    {track.bpm} {t.bpm_suffix} · {track.key} · {track.stems.length} layers
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* ── DOTS ── */}
        <View style={styles.dots}>
          {album.tracks.map((_, idx) => (
            <View
              key={idx}
              style={[styles.dot, idx === activeIndex && { backgroundColor: album.color, width: 24 }]}
            />
          ))}
        </View>

        {/* ── FOOTER ── */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>{t.footer_tag} // V4.0</Text>
        </View>

      </ScreenWrapper>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7F2' },

  // Retour
  backRow: {
    paddingHorizontal: 28,
    paddingTop: 4,
    paddingBottom: 2,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: '#ffffff',
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: '#e4e4e7',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  backBtnLabel: {
    fontSize: 15,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 2,
    color: '#1A1A1A',
  },

  // Slider
  sliderArea: {
    flex: 1,
    justifyContent: 'center',
  },

  // Carte Track
  card: {
    borderWidth: 0,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 8,
  },
  colorBar: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    height: 8,
  },
  iconArea: {
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 110,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F8F7F2',
  },
  cardBody: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    padding: 26,
    gap: 4,
    backgroundColor: '#ffffff',
  },
  cardNumber: {
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 3,
    color: '#a1a1aa',
  },
  cardName: {
    fontWeight: '900',
    fontStyle: 'italic',
    textTransform: 'uppercase',
    letterSpacing: -0.5,
    color: '#1A1A1A',
  },
  cardMeta: {
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: '#a1a1aa',
    marginTop: 2,
  },

  // Dots
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
  },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#e4e4e7' },

  // Footer
  footer: {
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#e4e4e7',
  },
  footerText: {
    fontSize: 12, fontWeight: '900', textTransform: 'uppercase',
    letterSpacing: 3, color: '#1A1A1A', opacity: 0.3,
  },
});
