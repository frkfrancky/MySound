import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import AppHeader from '../components/AppHeader';
import EditorialSlider from '../components/EditorialSlider';
import ScreenWrapper from '../components/ScreenWrapper';
import { useLang } from '../context/LangContext';
import { UI_TRANSLATIONS } from '../data/translations';
import { MUSIC_DATA } from '../data/music';

// ── Mettre false pour masquer le lien admin dans le footer ──
const SHOW_ADMIN = true;

export default function YearsScreen() {
  const router = useRouter();
  const { lang, setLang } = useLang();
  const t = UI_TRANSLATIONS[lang];
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <SafeAreaView style={styles.container}>
      <ScreenWrapper>

        {/* ── HEADER ── */}
        <AppHeader
          title={t.title}
          lang={lang}
          setLang={setLang}
          crumbs={[{ label: t.index, active: true }]}
        />

        {/* ── SLIDER ANNÉES ── */}
        <View style={styles.sliderArea}>
          <EditorialSlider
            items={MUSIC_DATA}
            activeIndex={activeIndex}
            onChange={setActiveIndex}
            renderItem={(item, isCenter, idx, cardSize) => (
              <TouchableOpacity
                activeOpacity={0.92}
                onPress={() => isCenter
                  ? router.push({ pathname: '/albums', params: { year: item.year } })
                  : setActiveIndex(idx)
                }
                style={[styles.card, { width: cardSize, height: cardSize }]}
              >
                {/* Image de couverture (quand disponible) */}
                {item.coverImage != null && (
                  <Image
                    source={item.coverImage}
                    style={StyleSheet.absoluteFillObject}
                    resizeMode="cover"
                  />
                )}
                {item.coverImage != null && <View style={styles.imageOverlay} />}

                {/* Filigrane (masqué si image) */}
                {item.coverImage == null && (
                  <Text style={[styles.bgYear, { fontSize: cardSize * 0.42 }]}>{item.year}</Text>
                )}

                <View style={styles.cardBody}>
                  <Text style={[
                    styles.cardLabel,
                    { fontSize: cardSize * 0.038 },
                    item.coverImage != null && styles.textOnImage,
                  ]}>{t.timeline}</Text>
                  <Text style={[
                    styles.cardYear,
                    { fontSize: cardSize * 0.22 },
                    item.coverImage != null && styles.textOnImage,
                  ]}>{item.year}</Text>
                  <Text style={[
                    styles.cardMeta,
                    { fontSize: cardSize * 0.045 },
                    item.coverImage != null && styles.textOnImage,
                  ]}>
                    {item.albums.length} album{item.albums.length > 1 ? 's' : ''}
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* ── DOTS ── */}
        <View style={styles.dots}>
          {MUSIC_DATA.map((_, idx) => (
            <View key={idx} style={[styles.dot, idx === activeIndex && styles.dotActive]} />
          ))}
        </View>

        {/* ── FOOTER ── */}
        <View style={styles.footer}>
          <Text style={styles.footerLeft}>{t.footer_tag} // V4.0</Text>
          <View style={styles.footerRight}>
            <Text style={styles.footerText}>Instagram · Spotify · Bandcamp</Text>
            {SHOW_ADMIN && (
              <TouchableOpacity onPress={() => router.push('/admin')} style={styles.adminBtn}>
                <Text style={styles.adminBtnText}>⚙ Admin</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

      </ScreenWrapper>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7F2' },

  // Slider
  sliderArea: {
    flex: 1,
    justifyContent: 'center',
  },

  // Carte Année
  card: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#1A1A1A',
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
  textOnImage: { color: '#ffffff' },
  bgYear: {
    position: 'absolute',
    fontWeight: '900',
    fontStyle: 'italic',
    color: '#1A1A1A',
    opacity: 0.045,
    top: '5%',
    left: '3%',
  },
  cardBody: { gap: 4 },
  cardLabel: {
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 4,
    color: '#a1a1aa',
  },
  cardYear: {
    fontWeight: '900',
    fontStyle: 'italic',
    textTransform: 'uppercase',
    letterSpacing: -2,
    lineHeight: undefined,
    color: '#1A1A1A',
  },
  cardMeta: {
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    color: '#a1a1aa',
  },

  // Dots
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
  },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#e4e4e7' },
  dotActive: { backgroundColor: '#1A1A1A', width: 24 },

  // Footer
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#e4e4e7',
  },
  footerLeft: {
    fontSize: 12, fontWeight: '900', textTransform: 'uppercase',
    letterSpacing: 3, color: '#1A1A1A', opacity: 0.3,
  },
  footerRight: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
  },
  footerText: {
    fontSize: 12, fontWeight: '700', textTransform: 'uppercase',
    letterSpacing: 1.5, color: '#1A1A1A', opacity: 0.25,
  },
  adminBtn: {
    paddingHorizontal: 10, paddingVertical: 5,
    backgroundColor: '#1A1A1A', borderRadius: 6,
  },
  adminBtnText: {
    fontSize: 10, fontWeight: '900', textTransform: 'uppercase',
    letterSpacing: 1.5, color: '#ffffff',
  },
});
