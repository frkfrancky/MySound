# Fichiers Images

## Organisation des dossiers

```
images/
└── covers/
    └── [albumId].jpg   ← Pochette d'album (carrée recommandée)
```

## Exemple concret

```
images/
└── covers/
    ├── alb-26-1.jpg
    ├── alb-25-1.jpg
    └── alb-25-2.jpg
```

## Comment activer une image dans le code

Dans `data/music.ts`, remplacez `null` par le chemin `require(...)` :

```typescript
// Avant
coverImage: null,

// Après
coverImage: require('../assets/images/covers/alb-26-1.jpg'),
```

## Formats supportés

- JPG / JPEG (recommandé)
- PNG (avec transparence si besoin)
- WebP (meilleure compression)

## Dimensions recommandées

- **Pochette album** : 600×600 px minimum (ratio 1:1 carré)
- Exporter en JPG qualité 85% pour un bon équilibre taille/qualité
