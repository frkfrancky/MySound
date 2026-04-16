import { Platform } from 'react-native';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { LangProvider } from '../context/LangContext';

// Désactiver la sélection de texte sur le web
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = [
    '* { user-select: none !important; -webkit-user-select: none !important; cursor: default; }',
    'input, textarea { user-select: text !important; -webkit-user-select: text !important; cursor: text; }',
    'a { cursor: pointer; }',
  ].join('\n');
  document.head.appendChild(style);
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <LangProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            // Transition fluide : slide horizontal + estompage
            animation: 'slide_from_right',
            animationDuration: 260,
            // Swipe pour revenir en arrière (iOS)
            gestureEnabled: true,
            gestureDirection: 'horizontal',
            // Fond transparent pour que la transition soit visible
            contentStyle: { backgroundColor: '#F8F7F2' },
          }}
        />
      </LangProvider>
    </GestureHandlerRootView>
  );
}
