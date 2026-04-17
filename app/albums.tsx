import React, { useState } from 'react';
import {
  Image,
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
import { findYear } from '../data/music';

export default function AlbumsScreen() {
  const router = useRouter();
  const { lang, setLang } = useLang();
  const t = UI_TRANSLATIONS[lang];
  const { year } = useLocalSearchParams<{ year: string }>();

  const yearEntry = findYear(year ?? '');
  const [activeIndex, setActiveIndex] = useState(0);

  if (!yearEntry) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Année introuvable.</Text>
      </SafeAreaView>
    );
  }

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
            { label: yearEntry.year, active: true },
          ]}
        />

        {/* ── BOUTON RETOUR au-dessus du slider ── */}
        <View style={styles.backRow}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={22} color="#1A1A1A" />
            <Text style={styles.backBtnLabel}>{t.back}</Text>
          </TouchableOpacity>
        </View>

        {/* ── SLIDER ALBUMS ── */}
        <View style={styles.sliderArea}>
          <EditorialSlider
            items={yearEntry.albums}
            activeIndex={activeIndex}
            onChange={setActiveIndex}
            renderItem={(album, isCenter, idx, cardSize) => (
              <TouchableOpacity
                activeOpacity={0.92}
                onPress={() => isCenter
                  ? router.push({ pathname: '/tracks', params: { albumId: album.id } })
                  : setActiveIndex(idx)
                }
                style={[
                  styles.card,
                  {
                    width: cardSize,
                    height: cardSize,
                    borderTopColor: album.color,
                    backgroundColor: album.coverImage != null ? '#ffffff' : (album.color + '10'),
                  },
                ]}
              >
                {/* Image de couverture */}
                {album.coverImage != null && (
                  <Image
                    source={album.coverImage}
                    style={{ position: 'absolute', top: 0, left: 0, width: cardSize, height: cardSize }}
                    resizeMode="cover"
                  />
                )}
                {album.coverImage != null && <View style={styles.imageOverlay} />}

                {/* Contenu texte en bas */}
                <View style={styles.cardBody}>
                  <Text
                    style={[
                      styles.cardCategory,
                      { fontSize: Math.round(cardSize * 0.038) },
                      album.coverImage != null ? styles.textOnImage : null,
                    ]}
                  >
                    {gt(album.category, lang)}
                  </Text>
                  <Text
                    style={[
                      styles.cardTitle,
                      { fontSize: Math.round(cardSize * 0.115) },
                      album.coverImage != null ? styles.textOnImage : null,
                    ]}
                    numberOfLines={2}
                    adjustsFontSizeToFit
                  >
                    {gt(album.title, lang)}
                  </Text>
                  <Text
                    style={[
                      styles.cardMeta,
                      { fontSize: Math.round(cardSize * 0.042) },
                      album.coverImage != null ? styles.textOnImage : null,
                    ]}
                  >
                    {album.tracks.length} {t.tracks.toLowerCase()}
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* ── DOTS ── */}
        <View style={styles.dots}>
          {yearEntry.albums.map((alb, idx) => (
            <View
              key={idx}
              style={[
                styles.dot,
                idx === activeIndex && { backgroundColor: alb.color, width: 24 },
              ]}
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

  // Carte Album
  card: {
    borderTopWidth: 8,
    borderWidth: 0,
    justifyContent: 'flex-end',
    padding: 26,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 8,
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.42)',
  },
  cardBody: { gap: 5 },
  cardCategory: {
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 3.5,
    color: '#71717a',
  },
  cardTitle: {
    fontWeight: '900',
    fontStyle: 'italic',
    textTransform: 'uppercase',
    letterSpacing: -0.8,
    color: '#1A1A1A',
  },
  cardMeta: {
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    color: '#71717a',
    marginTop: 2,
  },
  textOnImage: { color: '#ffffff' },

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
