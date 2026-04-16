# Fichiers Audio

## Organisation des dossiers

```
audio/
└── [albumId]/
    ├── [trackId]-full.mp3       ← Mix complet de la piste
    ├── [trackId]-[stemId].mp3   ← Stem individuel
    └── ...
```

## Exemple concret pour alb-26-1 / t1

```
audio/
└── alb-26-1/
    ├── t1-full.mp3
    ├── t1-s1.mp3    ← Drums
    ├── t1-s2.mp3    ← Basse
    ├── t1-s3.mp3    ← Piano
    └── t1-s4.mp3    ← Ambiance
```

## Comment activer un fichier dans le code

Dans `data/music.ts`, remplacez `null` par le chemin `require(...)` :

```typescript
// Avant
audioFile: null,

// Après
audioFile: require('../assets/audio/alb-26-1/t1-s1.mp3'),
```

## Formats supportés

- MP3 (recommandé)
- AAC / M4A
- WAV (fichiers lourds, éviter pour mobile)
- OGG (Android seulement)

## Conseil

Pour le mode stems, tous les fichiers d'une même piste doivent avoir
la même durée exacte afin de rester synchronisés lors de la lecture.
