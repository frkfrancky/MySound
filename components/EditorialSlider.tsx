import React, { useRef, useEffect } from 'react';
import {
  Animated,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  useWindowDimensions,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const GAP = 20;

interface Props<T extends object> {
  items: T[];
  activeIndex: number;
  onChange: (index: number) => void;
  renderItem: (item: T, isCenter: boolean, index: number, cardSize: number) => React.ReactNode;
}

export default function EditorialSlider<T extends object>({
  items,
  activeIndex,
  onChange,
  renderItem,
}: Props<T>) {
  const { width } = useWindowDimensions();
  const cardSize    = Math.min(Math.round(width * 0.70), 380);
  const snapInterval = cardSize + GAP;
  const sidePadding  = (width - cardSize) / 2 - GAP / 2;

  const scrollX   = useRef(new Animated.Value(0)).current;
  const scrollRef = useRef<ScrollView>(null);

  // Drag souris (web) ─────────────────────────────────────────────
  const isDragging  = useRef(false);
  const dragStartX  = useRef(0);
  const dragScrollX = useRef(0);

  const mouseHandlers = Platform.OS === 'web' ? {
    onMouseDown: (e: any) => {
      isDragging.current  = true;
      dragStartX.current  = e.clientX;
      dragScrollX.current = activeIndex * snapInterval;
    },
    onMouseMove: (e: any) => {
      if (!isDragging.current) return;
      const delta = dragStartX.current - e.clientX;
      scrollRef.current?.scrollTo({ x: dragScrollX.current + delta, animated: false });
    },
    onMouseUp: (e: any) => {
      if (!isDragging.current) return;
      isDragging.current = false;
      const delta = dragStartX.current - e.clientX;
      if (delta > 60 && activeIndex < items.length - 1) onChange(activeIndex + 1);
      else if (delta < -60 && activeIndex > 0) onChange(activeIndex - 1);
      else scrollRef.current?.scrollTo({ x: activeIndex * snapInterval, animated: true });
    },
    onMouseLeave: () => {
      if (!isDragging.current) return;
      isDragging.current = false;
      scrollRef.current?.scrollTo({ x: activeIndex * snapInterval, animated: true });
    },
  } : {};
  // ────────────────────────────────────────────────────────────────

  // Scroll programmatique vers activeIndex
  useEffect(() => {
    scrollRef.current?.scrollTo({ x: activeIndex * snapInterval, animated: true });
  }, [activeIndex, snapInterval]);

  const goTo = (idx: number) => {
    onChange(Math.max(0, Math.min(idx, items.length - 1)));
  };

  return (
    // Wrapper de hauteur fixe = cardSize → permet à justifyContent:center de fonctionner
    <View style={[styles.wrapper, { height: cardSize }]}>

      {/* ── Bouton PRÉCÉDENT ── */}
      <View style={[styles.navSide, styles.navLeft]} pointerEvents="box-none">
        <Animated.View style={{ opacity: activeIndex === 0 ? 0 : 1 }}>
          <TouchableOpacity
            onPress={() => goTo(activeIndex - 1)}
            style={styles.navBtn}
            disabled={activeIndex === 0}
            activeOpacity={0.8}
          >
            <Ionicons name="chevron-back" size={26} color="#ffffff" />
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* ── Slider (tactile + souris) ── */}
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={snapInterval}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: sidePadding }}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: true }
        )}
        onMomentumScrollEnd={(e) => {
          const raw = e.nativeEvent.contentOffset.x / snapInterval;
          onChange(Math.max(0, Math.min(Math.round(raw), items.length - 1)));
        }}
        style={{ cursor: 'grab' } as any}
        {...mouseHandlers}
      >
        {items.map((item, idx) => {
          const inputRange = [
            (idx - 1) * snapInterval,
            idx * snapInterval,
            (idx + 1) * snapInterval,
          ];
          const scale = scrollX.interpolate({
            inputRange, outputRange: [0.80, 1, 0.80], extrapolate: 'clamp',
          });
          const opacity = scrollX.interpolate({
            inputRange, outputRange: [0.35, 1, 0.35], extrapolate: 'clamp',
          });

          return (
            <Animated.View
              key={String(idx)}
              style={{ width: cardSize, marginHorizontal: GAP / 2, transform: [{ scale }], opacity }}
            >
              {renderItem(item, idx === activeIndex, idx, cardSize)}
            </Animated.View>
          );
        })}
      </ScrollView>

      {/* ── Bouton SUIVANT ── */}
      <View style={[styles.navSide, styles.navRight]} pointerEvents="box-none">
        <Animated.View style={{ opacity: activeIndex === items.length - 1 ? 0 : 1 }}>
          <TouchableOpacity
            onPress={() => goTo(activeIndex + 1)}
            style={styles.navBtn}
            disabled={activeIndex === items.length - 1}
            activeOpacity={0.8}
          >
            <Ionicons name="chevron-forward" size={26} color="#ffffff" />
          </TouchableOpacity>
        </Animated.View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    width: '100%',
    // La hauteur fixe (cardSize) passée inline permet au parent justifyContent:center de travailler
  },
  // Zones nav — positionnées par-dessus le slider
  navSide: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    zIndex: 20,
  },
  navLeft:  { left: 14 },
  navRight: { right: 14 },
  navBtn: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 12,
    elevation: 8,
  },
});
