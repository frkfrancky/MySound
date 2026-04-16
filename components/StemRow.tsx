import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Stem, Lang } from '../data/music';
import { gt } from '../context/LangContext';
import { UI_TRANSLATIONS } from '../data/translations';

interface Props {
  stem: Stem;
  isMuted: boolean;
  onToggle: () => void;
  lang: Lang;
}

export default function StemRow({ stem, isMuted, onToggle, lang }: Props) {
  const t = UI_TRANSLATIONS[lang];
  const name = gt(stem.name, lang);

  return (
    <Pressable
      onPress={onToggle}
      style={({ pressed }) => [
        styles.container,
        isMuted && styles.containerMuted,
        pressed && styles.containerPressed,
      ]}
    >
      <View style={styles.left}>
        {/* Indicateur couleur */}
        <View
          style={[
            styles.colorDot,
            { backgroundColor: isMuted ? '#d1d5db' : stem.color },
          ]}
        />
        {/* Icône */}
        <View style={[styles.iconBox, isMuted ? styles.iconBoxMuted : styles.iconBoxActive]}>
          <Ionicons
            name={stem.icon as any}
            size={14}
            color={isMuted ? '#9ca3af' : '#4f46e5'}
          />
        </View>
        {/* Nom */}
        <Text style={[styles.name, isMuted && styles.nameMuted]}>{name}</Text>
      </View>

      {/* Statut ON/OFF */}
      <Text style={[styles.status, isMuted ? styles.statusOff : styles.statusOn]}>
        {isMuted ? t.off : t.on}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#F0F0FA',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  containerMuted: {
    backgroundColor: '#f9fafb',
    opacity: 0.55,
  },
  containerPressed: {
    transform: [{ scale: 0.97 }],
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  colorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  iconBox: {
    padding: 6,
    borderRadius: 10,
  },
  iconBoxActive: {
    backgroundColor: '#ffffff',
  },
  iconBoxMuted: {
    backgroundColor: '#e5e7eb',
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: '#27272a',
    letterSpacing: 0.2,
  },
  nameMuted: {
    color: '#9ca3af',
  },
  status: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  statusOn: {
    color: '#4f46e5',
  },
  statusOff: {
    color: '#d1d5db',
  },
});
