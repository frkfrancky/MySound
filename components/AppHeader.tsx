import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Lang } from '../data/music';

const LANGS: Lang[] = ['fr', 'en', 'mg', 'kr'];

export interface Crumb {
  label: string;
  active?: boolean;    // crumb courant — pas cliquable, style distinct
  onPress?: () => void; // si fourni → cliquable
}

interface Props {
  title: string;
  lang: Lang;
  setLang: (l: Lang) => void;
  crumbs?: Crumb[];
}

const LangSelector = ({ lang, setLang, compact }: { lang: Lang; setLang: (l: Lang) => void; compact?: boolean }) => (
  <View style={[styles.langRow, compact && styles.langRowCompact]}>
    {LANGS.map((l) => (
      <TouchableOpacity
        key={l}
        onPress={() => setLang(l)}
        style={[
          styles.langBtn,
          compact && styles.langBtnCompact,
          lang === l && styles.langBtnActive,
        ]}
      >
        <Text style={[
          styles.langBtnText,
          compact && styles.langBtnTextCompact,
          lang === l && styles.langBtnTextActive,
        ]}>
          {l.toUpperCase()}
        </Text>
      </TouchableOpacity>
    ))}
  </View>
);

const BreadcrumbRow = ({ crumbs }: { crumbs: Crumb[] }) => (
  <View style={styles.breadcrumbRow}>
    {crumbs.map((crumb, idx) => (
      <React.Fragment key={idx}>
        {idx > 0 && <Ionicons name="chevron-forward" size={12} color="#d1d5db" />}
        {crumb.onPress ? (
          <TouchableOpacity onPress={crumb.onPress} activeOpacity={0.6} style={styles.crumbBtn}>
            <Text style={styles.crumbLink}>{crumb.label}</Text>
          </TouchableOpacity>
        ) : crumb.active ? (
          <Text style={styles.crumbActive} numberOfLines={1}>{crumb.label}</Text>
        ) : (
          <Text style={styles.crumbInactive} numberOfLines={1}>{crumb.label}</Text>
        )}
      </React.Fragment>
    ))}
  </View>
);

export default function AppHeader({ title, lang, setLang, crumbs }: Props) {
  const { width } = useWindowDimensions();
  const isMobile = width < 680;

  if (isMobile) {
    return (
      <View style={styles.headerMobile}>
        {/* Row 1: titre + lang compact */}
        <View style={styles.mobileTopRow}>
          <Text style={styles.appTitleMobile} numberOfLines={1} adjustsFontSizeToFit>• {title}</Text>
          <LangSelector lang={lang} setLang={setLang} compact />
        </View>
        {/* Row 2: breadcrumb */}
        {crumbs && crumbs.length > 0 && <BreadcrumbRow crumbs={crumbs} />}
      </View>
    );
  }

  return (
    <View style={styles.header}>
      <View style={styles.left}>
        <Text style={styles.appTitle}>• {title}</Text>
        {crumbs && crumbs.length > 0 && <BreadcrumbRow crumbs={crumbs} />}
      </View>
      <LangSelector lang={lang} setLang={setLang} />
    </View>
  );
}

const styles = StyleSheet.create({
  // Desktop layout
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 28,
    paddingTop: 18,
    paddingBottom: 6,
  },
  left: {
    flex: 1,
    marginRight: 12,
  },
  appTitle: {
    fontSize: 42,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: -1,
    color: '#1A1A1A',
    lineHeight: 44,
  },

  // Mobile layout
  headerMobile: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 6,
    gap: 10,
  },
  mobileTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  appTitleMobile: {
    flex: 1,
    fontSize: 28,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: -0.5,
    color: '#1A1A1A',
    lineHeight: 32,
  },

  breadcrumbRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 8,
    flexWrap: 'wrap',
  },

  /* Crumb cliquable — pill distincte */
  crumbBtn: {
    backgroundColor: '#f4f4f5',
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#e4e4e7',
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  crumbLink: {
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    color: '#52525b',
    textDecorationLine: 'underline',
  },

  /* Crumb actif — position courante, sans interaction */
  crumbActive: {
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    color: '#1A1A1A',
    maxWidth: 200,
  },

  /* Crumb statique (sans action) */
  crumbInactive: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    color: '#d1d5db',
  },

  langRow: {
    flexDirection: 'row',
    gap: 5,
    paddingTop: 8,
  },
  langRowCompact: {
    paddingTop: 0,
    gap: 4,
  },
  langBtn: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#e4e4e7',
  },
  langBtnCompact: {
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  langBtnActive: {
    backgroundColor: '#1A1A1A',
    borderColor: '#1A1A1A',
  },
  langBtnText: {
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.5,
    color: '#a1a1aa',
  },
  langBtnTextCompact: {
    fontSize: 11,
  },
  langBtnTextActive: {
    color: '#ffffff',
  },
});
