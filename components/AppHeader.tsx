import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Lang } from '../data/music';

const LANGS: Lang[] = ['fr', 'en', 'mg', 'kr'];

export interface Crumb {
  label: string;
  active?: boolean;
}

interface Props {
  title: string;
  lang: Lang;
  setLang: (l: Lang) => void;
  crumbs?: Crumb[];
}

export default function AppHeader({ title, lang, setLang, crumbs }: Props) {
  return (
    <View style={styles.header}>
      {/* Left: title + breadcrumb */}
      <View style={styles.left}>
        <Text style={styles.appTitle}>• {title}</Text>
        {crumbs && crumbs.length > 0 && (
          <View style={styles.breadcrumbRow}>
            {crumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && (
                  <Ionicons name="chevron-forward" size={13} color="#d1d5db" />
                )}
                <Text
                  style={crumb.active ? styles.crumbActive : styles.crumbInactive}
                  numberOfLines={1}
                >
                  {crumb.label}
                </Text>
              </React.Fragment>
            ))}
          </View>
        )}
      </View>

      {/* Right: lang switcher */}
      <View style={styles.langRow}>
        {LANGS.map((l) => (
          <TouchableOpacity
            key={l}
            onPress={() => setLang(l)}
            style={[styles.langBtn, lang === l && styles.langBtnActive]}
          >
            <Text style={[styles.langBtnText, lang === l && styles.langBtnTextActive]}>
              {l.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
  breadcrumbRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 6,
    flexWrap: 'wrap',
  },
  crumbInactive: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 2,
    color: '#d1d5db',
  },
  crumbActive: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    color: '#52525b',
    maxWidth: 200,
  },
  langRow: {
    flexDirection: 'row',
    gap: 5,
    paddingTop: 8,
  },
  langBtn: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#e4e4e7',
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
  langBtnTextActive: {
    color: '#ffffff',
  },
});
