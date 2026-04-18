/**
 * INTERFACE D'ADMINISTRATION — CRUD + import de fichiers
 * Pour désactiver : mettre SHOW_ADMIN = false dans index.tsx
 *
 * Import de fichiers : Chrome/Edge uniquement (File System Access API)
 * → Cliquer "Connecter assets/" → sélectionner le dossier assets/ du projet
 * → Les fichiers importés seront copiés automatiquement au bon endroit
 */

import React, { useState } from 'react';
import {
  Alert,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  AdminYear, AdminAlbum, AdminTrack, AdminStem,
  loadAdminData, saveAdminData, resetAdminData,
  generateTypeScript, downloadText,
} from '../utils/adminData';
import {
  isFileSystemSupported, hasAssetsDir, getAssetsDirName,
  selectAssetsDir, writeAudioFile, writeImageFile, pickFile,
  imageExists, audioExists,
} from '../utils/fileSystem';

// ── Types de navigation ───────────────────────────────────────────────────────

type AdminView =
  | { mode: 'list' }
  | { mode: 'year-form';    yearIdx: number | null }
  | { mode: 'album-form';   yearIdx: number; albumIdx: number | null }
  | { mode: 'track-form';   yearIdx: number; albumIdx: number; trackIdx: number | null }
  | { mode: 'track-detail'; yearIdx: number; albumIdx: number; trackIdx: number };

// ── Constantes ────────────────────────────────────────────────────────────────

const PRESET_COLORS = [
  '#1A1A1A', '#3f3f46', '#71717a', '#a1a1aa', '#d4d4d8',
  '#ef4444', '#f97316', '#eab308', '#22c55e', '#14b8a6',
  '#3b82f6', '#8b5cf6', '#ec4899', '#f43f5e', '#84cc16',
  '#06b6d4', '#6366f1', '#d97706', '#059669', '#dc2626',
];

const ICON_OPTIONS = [
  'musical-notes', 'musical-note', 'radio', 'mic', 'headset',
  'volume-high', 'flash', 'water', 'pulse', 'layers',
  'disc', 'cloud', 'heart', 'star', 'shuffle',
  'repeat', 'settings', 'add-circle', 'ear', 'bonfire',
];

const LANGS = ['fr', 'en', 'mg', 'kr'] as const;
type Lang = typeof LANGS[number];

// ── Helpers ───────────────────────────────────────────────────────────────────

function uid() { return Math.random().toString(36).slice(2, 8); }
function emptyML() { return { fr: '', en: '', mg: '', kr: '' }; }

// ── Champ fichier avec bouton d'import ────────────────────────────────────────

type FileStatus = null | 'picking' | 'writing' | 'ok' | 'error' | 'nodir';

function AudioFileField({ label, value, onChange, suggestedPath }: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  suggestedPath?: string; // ex: "alb-26-1/t1-bass.mp3"
}) {
  const [status, setStatus] = useState<FileStatus>(null);

  const handleImport = async () => {
    if (Platform.OS !== 'web') return;
    setStatus('picking');
    const file = await pickFile('audio/*,.mp3,.wav,.aac,.flac,.ogg');
    if (!file) { setStatus(null); return; }

    // Calcul du chemin
    const ext = file.name.split('.').pop() || 'mp3';
    let path = value.trim();
    if (!path) {
      path = suggestedPath
        ? suggestedPath.replace(/\.[^.]+$/, `.${ext}`)
        : file.name;
    }
    onChange(path);

    if (hasAssetsDir()) {
      setStatus('writing');
      const ok = await writeAudioFile(path, file);
      setStatus(ok ? 'ok' : 'error');
      if (ok) setTimeout(() => setStatus(null), 3000);
    } else {
      setStatus('nodir');
    }
  };

  return (
    <View style={fi.wrap}>
      <Text style={fi.label}>{label}</Text>
      <View style={fff.row}>
        <TextInput
          style={[fi.input, { flex: 1 }]}
          value={value}
          onChangeText={v => { onChange(v); setStatus(null); }}
          placeholder={suggestedPath ?? 'chemin/fichier.mp3'}
          placeholderTextColor="#a1a1aa"
          autoCapitalize="none"
          autoCorrect={false}
        />
        {Platform.OS === 'web' && (
          <TouchableOpacity
            style={[fff.importBtn, (status === 'picking' || status === 'writing') && fff.importBtnBusy]}
            onPress={handleImport}
            disabled={status === 'picking' || status === 'writing'}
          >
            <Ionicons
              name={status === 'ok' ? 'checkmark' : status === 'error' ? 'close' : 'attach'}
              size={17}
              color="#ffffff"
            />
          </TouchableOpacity>
        )}
      </View>
      <FileStatusLine status={status} dir="audio" noDir={!hasAssetsDir()} />
    </View>
  );
}

function ImageFileField({ label, value, onChange, suggestedPath }: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  suggestedPath?: string; // ex: "covers/alb-26-1.jpg"
}) {
  const [status, setStatus] = useState<FileStatus>(null);

  const handleImport = async () => {
    if (Platform.OS !== 'web') return;
    setStatus('picking');
    const file = await pickFile('image/*,.jpg,.jpeg,.png,.webp');
    if (!file) { setStatus(null); return; }

    const ext = file.name.split('.').pop() || 'jpg';
    let path = value.trim();
    if (!path) {
      path = suggestedPath
        ? suggestedPath.replace(/\.[^.]+$/, `.${ext}`)
        : file.name;
    }
    onChange(path);

    if (hasAssetsDir()) {
      setStatus('writing');
      const ok = await writeImageFile(path, file);
      setStatus(ok ? 'ok' : 'error');
      if (ok) setTimeout(() => setStatus(null), 3000);
    } else {
      setStatus('nodir');
    }
  };

  return (
    <View style={fi.wrap}>
      <Text style={fi.label}>{label}</Text>
      <View style={fff.row}>
        <TextInput
          style={[fi.input, { flex: 1 }]}
          value={value}
          onChangeText={v => { onChange(v); setStatus(null); }}
          placeholder={suggestedPath ?? 'chemin/image.jpg'}
          placeholderTextColor="#a1a1aa"
          autoCapitalize="none"
          autoCorrect={false}
        />
        {Platform.OS === 'web' && (
          <TouchableOpacity
            style={[fff.importBtn, fff.importBtnImg, (status === 'picking' || status === 'writing') && fff.importBtnBusy]}
            onPress={handleImport}
            disabled={status === 'picking' || status === 'writing'}
          >
            <Ionicons
              name={status === 'ok' ? 'checkmark' : status === 'error' ? 'close' : 'image'}
              size={17}
              color="#ffffff"
            />
          </TouchableOpacity>
        )}
      </View>
      <FileStatusLine status={status} dir="images" noDir={!hasAssetsDir()} />
    </View>
  );
}

function FileStatusLine({ status, dir, noDir }: { status: FileStatus; dir: string; noDir: boolean }) {
  if (status === 'writing') return <Text style={fff.hint}>Copie en cours…</Text>;
  if (status === 'ok')      return <Text style={[fff.hint, fff.hintOk]}>✓ Copié dans assets/{dir}/</Text>;
  if (status === 'error')   return <Text style={[fff.hint, fff.hintErr]}>✗ Erreur — vérifiez les permissions</Text>;
  if (status === 'nodir')   return <Text style={[fff.hint, fff.hintErr]}>⚠ Fichier NON copié — connectez d'abord le dossier assets/ (bouton en haut)</Text>;
  if (noDir && Platform.OS === 'web' && isFileSystemSupported()) {
    return <Text style={fff.hint}>Connectez le dossier assets/ pour copier automatiquement</Text>;
  }
  return null;
}

// ── Bannière dossier assets ───────────────────────────────────────────────────

function AssetsBanner({ onConnect }: { onConnect: () => void }) {
  if (Platform.OS !== 'web') return null;
  const dirName = getAssetsDirName();
  const supported = isFileSystemSupported();

  if (!supported) {
    return (
      <View style={[ab.banner, ab.bannerWarn]}>
        <Ionicons name="information-circle-outline" size={16} color="#d97706" />
        <Text style={[ab.txt, ab.txtWarn]}>
          Import direct : Chrome / Edge uniquement. Saisissez les chemins manuellement.
        </Text>
      </View>
    );
  }

  if (dirName) {
    return (
      <View style={[ab.banner, ab.bannerOk]}>
        <Ionicons name="folder-open" size={16} color="#059669" />
        <Text style={[ab.txt, ab.txtOk]}>assets/ connecté — "{dirName}"</Text>
        <TouchableOpacity onPress={onConnect} style={ab.changeBtn}>
          <Text style={ab.changeBtnTxt}>Changer</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <TouchableOpacity style={[ab.banner, ab.bannerAction]} onPress={onConnect} activeOpacity={0.8}>
      <Ionicons name="folder-outline" size={16} color="#3b82f6" />
      <Text style={[ab.txt, ab.txtAction]}>
        Connecter le dossier assets/ pour importer les fichiers directement
      </Text>
      <Ionicons name="chevron-forward" size={14} color="#3b82f6" />
    </TouchableOpacity>
  );
}

// ── LangInput ─────────────────────────────────────────────────────────────────

function LangInput({ label, value, onChange }: {
  label: string;
  value: { fr: string; en: string; mg: string; kr: string };
  onChange: (v: { fr: string; en: string; mg: string; kr: string }) => void;
}) {
  const [active, setActive] = useState<Lang>('fr');
  return (
    <View style={fi.wrap}>
      <Text style={fi.label}>{label}</Text>
      <View style={fi.tabs}>
        {LANGS.map(l => (
          <TouchableOpacity key={l} onPress={() => setActive(l)}
            style={[fi.tab, active === l && fi.tabOn]}>
            <Text style={[fi.tabTxt, active === l && fi.tabTxtOn]}>{l.toUpperCase()}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TextInput
        style={fi.input}
        value={value[active]}
        onChangeText={t => onChange({ ...value, [active]: t })}
        placeholder={`Texte ${active}…`}
        placeholderTextColor="#a1a1aa"
      />
    </View>
  );
}

// ── ColorPicker ───────────────────────────────────────────────────────────────

function ColorPicker({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <View style={fi.wrap}>
      <Text style={fi.label}>{label}</Text>
      <View style={cp.grid}>
        {PRESET_COLORS.map(c => (
          <TouchableOpacity key={c} onPress={() => onChange(c)}
            style={[cp.swatch, { backgroundColor: c }, value === c && cp.swatchOn]} />
        ))}
      </View>
      <View style={cp.hexRow}>
        <View style={[cp.preview, { backgroundColor: value }]} />
        <TextInput style={[fi.input, { flex: 1 }]} value={value}
          onChangeText={onChange} placeholder="#1A1A1A" placeholderTextColor="#a1a1aa" maxLength={7} />
      </View>
    </View>
  );
}

// ── IconPicker ────────────────────────────────────────────────────────────────

function IconPicker({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <View style={fi.wrap}>
      <Text style={fi.label}>{label}</Text>
      <View style={ip.grid}>
        {ICON_OPTIONS.map(icon => (
          <TouchableOpacity key={icon} onPress={() => onChange(icon)}
            style={[ip.btn, value === icon && ip.btnOn]}>
            <Ionicons name={icon as any} size={18} color={value === icon ? '#ffffff' : '#52525b'} />
          </TouchableOpacity>
        ))}
      </View>
      <TextInput style={fi.input} value={value} onChangeText={onChange}
        placeholder="nom-icone Ionicons" placeholderTextColor="#a1a1aa" />
    </View>
  );
}

// ── Field simple ──────────────────────────────────────────────────────────────

function Field({ label, value, onChange, placeholder, numeric }: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; numeric?: boolean;
}) {
  return (
    <View style={fi.wrap}>
      <Text style={fi.label}>{label}</Text>
      <TextInput style={fi.input} value={value} onChangeText={onChange}
        placeholder={placeholder} placeholderTextColor="#a1a1aa"
        keyboardType={numeric ? 'numeric' : 'default'} />
    </View>
  );
}

// ── Sous-composants formulaires ───────────────────────────────────────────────

function FormHeader({ title, onCancel }: { title: string; onCancel: () => void }) {
  return (
    <View style={frm.head}>
      <TouchableOpacity onPress={onCancel} style={frm.cancelBtn}>
        <Ionicons name="arrow-back" size={20} color="#1A1A1A" />
      </TouchableOpacity>
      <Text style={frm.title}>{title}</Text>
    </View>
  );
}

function SaveBtn({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity style={frm.saveBtn} onPress={onPress}>
      <Text style={frm.saveBtnTxt}>ENREGISTRER</Text>
    </TouchableOpacity>
  );
}

// ── Formulaire Année ──────────────────────────────────────────────────────────

function YearForm({ initial, onSave, onCancel }: {
  initial: AdminYear | null;
  onSave: (y: Omit<AdminYear, 'albums'>) => void;
  onCancel: () => void;
}) {
  const [year, setYear]             = useState(initial?.year ?? '');
  const [coverImage, setCoverImage] = useState(initial?.coverImage ?? '');
  return (
    <ScrollView contentContainerStyle={frm.scroll}>
      <FormHeader title={initial ? "Modifier l'année" : 'Nouvelle année'} onCancel={onCancel} />
      <Field label="Année" value={year} onChange={setYear} numeric placeholder="2026" />
      <ImageFileField
        label="Image de l'année"
        value={coverImage}
        onChange={setCoverImage}
        suggestedPath={year ? `years/${year}.jpg` : 'years/YYYY.jpg'}
      />
      <SaveBtn onPress={() => onSave({ year, coverImage: coverImage.trim() || null })} />
    </ScrollView>
  );
}

// ── Formulaire Album ──────────────────────────────────────────────────────────

function AlbumForm({ initial, onSave, onCancel }: {
  initial: AdminAlbum | null;
  onSave: (a: Omit<AdminAlbum, 'tracks'>) => void;
  onCancel: () => void;
}) {
  const [id, setId]                 = useState(initial?.id ?? `alb-${uid()}`);
  const [title, setTitle]           = useState(initial?.title ?? emptyML());
  const [category, setCategory]     = useState(initial?.category ?? emptyML());
  const [color, setColor]           = useState(initial?.color ?? '#3b82f6');
  const [coverImage, setCoverImage] = useState(initial?.coverImage ?? '');
  return (
    <ScrollView contentContainerStyle={frm.scroll}>
      <FormHeader title={initial ? "Modifier l'album" : 'Nouvel album'} onCancel={onCancel} />
      <Field label="ID" value={id} onChange={setId} placeholder="alb-26-1" />
      <LangInput label="Titre" value={title} onChange={setTitle} />
      <LangInput label="Catégorie" value={category} onChange={setCategory} />
      <ColorPicker label="Couleur" value={color} onChange={setColor} />
      <ImageFileField
        label="Pochette album"
        value={coverImage}
        onChange={setCoverImage}
        suggestedPath={`covers/${id}.jpg`}
      />
      <SaveBtn onPress={() => onSave({
        id, title: title as any, category: category as any,
        color, coverImage: coverImage.trim() || null,
      })} />
    </ScrollView>
  );
}

// ── Formulaire Piste (métadonnées) ────────────────────────────────────────────

function TrackForm({ initial, albumId, onSave, onCancel }: {
  initial: AdminTrack | null;
  albumId: string;
  onSave: (t: Omit<AdminTrack, 'stems'>) => void;
  onCancel: () => void;
}) {
  const [id, setId]                   = useState(initial?.id ?? `t${uid()}`);
  const [name, setName]               = useState(initial?.name ?? emptyML());
  const [bpm, setBpm]                 = useState(String(initial?.bpm ?? 120));
  const [key, setKey]                 = useState(initial?.key ?? 'C');
  const [duration, setDuration]       = useState(String(initial?.duration ?? 180));
  const [description, setDescription] = useState(initial?.description ?? emptyML());
  const [audioFile, setAudioFile]     = useState(initial?.audioFile ?? '');
  return (
    <ScrollView contentContainerStyle={frm.scroll}>
      <FormHeader title={initial ? 'Modifier la piste' : 'Nouvelle piste'} onCancel={onCancel} />
      <Field label="ID" value={id} onChange={setId} placeholder="t1" />
      <LangInput label="Nom" value={name} onChange={setName} />
      <Field label="BPM" value={bpm} onChange={setBpm} numeric placeholder="120" />
      <Field label="Tonalité" value={key} onChange={setKey} placeholder="Cm" />
      <Field label="Durée (secondes)" value={duration} onChange={setDuration} numeric placeholder="180" />
      <LangInput label="Description" value={description} onChange={setDescription} />
      <AudioFileField
        label="Audio complet"
        value={audioFile}
        onChange={setAudioFile}
        suggestedPath={`${albumId}/${id}-full.mp3`}
      />
      <SaveBtn onPress={() => onSave({
        id, name: name as any, bpm: parseInt(bpm) || 0, key,
        duration: parseInt(duration) || 0, description: description as any,
        audioFile: audioFile.trim() || null,
      })} />
    </ScrollView>
  );
}

// ── Carte Stem (dans TrackDetailView) ─────────────────────────────────────────

function StemCard({ stem, albumId, trackId, isOpen, onToggle, onChange, onRemove }: {
  stem: AdminStem;
  albumId: string;
  trackId: string;
  isOpen: boolean;
  onToggle: () => void;
  onChange: (partial: Partial<AdminStem>) => void;
  onRemove: () => void;
}) {
  return (
    <View style={sc.card}>
      <View style={sc.row}>
        <TouchableOpacity onPress={onToggle} style={sc.rowToggle} activeOpacity={0.7}>
          <View style={[sc.iconBadge, { backgroundColor: stem.color || '#3b82f6' }]}>
            <Ionicons name={(stem.icon || 'musical-note') as any} size={16} color="#ffffff" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={sc.name}>{stem.name?.fr || stem.id || '—'}</Text>
            <Text style={sc.meta}>
              {stem.id || '…'} · {stem.audioFile ? '✓ audio' : '○ manquant'}
            </Text>
          </View>
          <Text style={sc.chevron}>{isOpen ? '▴' : '▾'}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onRemove} style={sc.removeBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Ionicons name="trash-outline" size={14} color="#ef4444" />
        </TouchableOpacity>
      </View>

      {isOpen && (
        <View style={sc.body}>
          <Field label="ID du stem" value={stem.id}
            onChange={v => onChange({ id: v })} placeholder="bass" />
          <LangInput label="Nom" value={stem.name ?? emptyML()}
            onChange={v => onChange({ name: v as any })} />
          <IconPicker label="Icône" value={stem.icon ?? 'musical-note'}
            onChange={v => onChange({ icon: v })} />
          <ColorPicker label="Couleur" value={stem.color ?? '#3b82f6'}
            onChange={v => onChange({ color: v })} />
          <AudioFileField
            label="Fichier audio du stem"
            value={stem.audioFile ?? ''}
            onChange={v => onChange({ audioFile: v.trim() || null })}
            suggestedPath={`${albumId}/${trackId}-${stem.id || 'stem'}.mp3`}
          />
        </View>
      )}
    </View>
  );
}

// ── Vue Détail Piste ──────────────────────────────────────────────────────────

function TrackDetailView({ data, yearIdx, albumIdx, trackIdx, onSave, onBack, onEditMeta }: {
  data: AdminYear[];
  yearIdx: number; albumIdx: number; trackIdx: number;
  onSave: (track: AdminTrack) => void;
  onBack: () => void;
  onEditMeta: () => void;
}) {
  const track = data[yearIdx].albums[albumIdx].tracks[trackIdx];
  const album = data[yearIdx].albums[albumIdx];

  const [draftAudio, setDraftAudio] = useState(track.audioFile ?? '');
  const [stems, setStems]           = useState<AdminStem[]>(() =>
    JSON.parse(JSON.stringify(track.stems)),
  );
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const updateStem = (idx: number, partial: Partial<AdminStem>) =>
    setStems(prev => prev.map((s, i) => i === idx ? { ...s, ...partial } : s));

  const addStem = () => {
    setStems(prev => {
      const next = [...prev, {
        id: uid(), name: emptyML() as any,
        color: '#3b82f6', icon: 'musical-note', audioFile: null,
      }];
      setOpenIdx(next.length - 1);
      return next;
    });
  };

  const removeStem = (idx: number) => {
    const doRemove = () => {
      setStems(prev => prev.filter((_, i) => i !== idx));
      setOpenIdx(prev => prev === idx ? null : prev !== null && prev > idx ? prev - 1 : prev);
    };
    if (Platform.OS === 'web') {
      if (window.confirm('Supprimer ce stem ?')) doRemove();
    } else {
      Alert.alert('Supprimer', 'Supprimer ce stem ?', [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Supprimer', style: 'destructive', onPress: doRemove },
      ]);
    }
  };

  const audioOk   = draftAudio.trim().length > 0;
  const stemsDone = stems.filter(s => s.audioFile).length;

  return (
    <ScrollView contentContainerStyle={td.scroll} showsVerticalScrollIndicator={false}>

      {/* Header */}
      <View style={td.header}>
        <TouchableOpacity onPress={onBack} style={td.backBtn}>
          <Ionicons name="arrow-back" size={20} color="#1A1A1A" />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={td.trackTitle}>{track.name?.fr || track.id}</Text>
          <Text style={td.trackSub}>{album.title?.fr || album.id} · {track.bpm} BPM · {track.key}</Text>
        </View>
        <TouchableOpacity onPress={onEditMeta} style={td.metaBtn}>
          <Ionicons name="pencil" size={13} color="#3b82f6" />
          <Text style={td.metaBtnTxt}>Métadonnées</Text>
        </TouchableOpacity>
      </View>

      {/* Jauge */}
      <View style={td.gauge}>
        <View style={td.gaugePart}>
          <Text style={[td.gaugeVal, audioOk && td.gaugeValOk]}>{audioOk ? '✓' : '○'}</Text>
          <Text style={td.gaugeLbl}>Audio complet</Text>
        </View>
        <View style={td.gaugeSep} />
        <View style={td.gaugePart}>
          <Text style={[td.gaugeVal,
            stemsDone === stems.length && stems.length > 0 ? td.gaugeValOk :
            stemsDone > 0 ? td.gaugeValPartial : undefined]}>
            {stemsDone}/{stems.length}
          </Text>
          <Text style={td.gaugeLbl}>Stems audio</Text>
        </View>
        <View style={td.gaugeSep} />
        <View style={td.gaugePart}>
          <Text style={td.gaugeVal}>{stems.length}</Text>
          <Text style={td.gaugeLbl}>Stems total</Text>
        </View>
      </View>

      {/* Audio complet */}
      <View style={td.section}>
        <Text style={td.secLabel}>AUDIO COMPLET</Text>
        <AudioFileField
          label=""
          value={draftAudio}
          onChange={setDraftAudio}
          suggestedPath={`${album.id}/${track.id}-full.mp3`}
        />
      </View>

      {/* Stems */}
      <View style={td.stemsHead}>
        <View>
          <Text style={td.secLabel}>STEMS</Text>
          <Text style={td.stemsHint}>Touchez un stem pour éditer</Text>
        </View>
        <TouchableOpacity onPress={addStem} style={td.addBtn}>
          <Ionicons name="add" size={15} color="#3b82f6" />
          <Text style={td.addBtnTxt}>Ajouter</Text>
        </TouchableOpacity>
      </View>

      {stems.length === 0 && (
        <View style={td.empty}>
          <Ionicons name="layers-outline" size={32} color="#d4d4d8" />
          <Text style={td.emptyTxt}>Aucun stem.{'\n'}Cliquez "Ajouter" pour commencer.</Text>
        </View>
      )}

      {stems.map((stem, idx) => (
        <StemCard
          key={idx}
          stem={stem}
          albumId={album.id}
          trackId={track.id}
          isOpen={openIdx === idx}
          onToggle={() => setOpenIdx(openIdx === idx ? null : idx)}
          onChange={partial => updateStem(idx, partial)}
          onRemove={() => removeStem(idx)}
        />
      ))}

      <View style={{ height: 16 }} />

      <TouchableOpacity
        style={td.saveBtn}
        onPress={() => onSave({ ...track, audioFile: draftAudio.trim() || null, stems })}
      >
        <Ionicons name="checkmark" size={18} color="#ffffff" />
        <Text style={td.saveBtnTxt}>ENREGISTRER TOUT</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

// ── Vue liste ─────────────────────────────────────────────────────────────────

function RowBtn({ icon, tint, onPress }: { icon: string; tint: string; onPress: () => void }) {
  return (
    <TouchableOpacity onPress={onPress} style={lv.rowBtn}>
      <Ionicons name={icon as any} size={13} color={tint} />
    </TouchableOpacity>
  );
}

function StatBadge({ label, value }: { label: string; value: number }) {
  return (
    <View style={lv.stat}>
      <Text style={lv.statVal}>{value}</Text>
      <Text style={lv.statLbl}>{label}</Text>
    </View>
  );
}

function ListView({ data, onNav, onDelete, onExport, onReset, onConnectAssets }: {
  data: AdminYear[];
  onNav: (v: AdminView) => void;
  onDelete: (yIdx: number, aIdx?: number, tIdx?: number) => void;
  onExport: () => void;
  onReset: () => void;
  onConnectAssets: () => void;
}) {
  const [openY, setOpenY] = useState<number | null>(null);
  const [openA, setOpenA] = useState<string | null>(null);

  const totalAlbums = data.reduce((n, y) => n + y.albums.length, 0);
  const totalTracks = data.reduce((n, y) => n + y.albums.reduce((m, a) => m + a.tracks.length, 0), 0);
  const totalStems  = data.reduce((n, y) => n + y.albums.reduce((m, a) => m + a.tracks.reduce((k, t) => k + t.stems.length, 0), 0), 0);

  return (
    <ScrollView contentContainerStyle={lv.scroll} showsVerticalScrollIndicator={false}>

      {/* Bannière assets */}
      <AssetsBanner onConnect={onConnectAssets} />

      <View style={lv.statsRow}>
        <StatBadge label="Années" value={data.length} />
        <StatBadge label="Albums" value={totalAlbums} />
        <StatBadge label="Pistes" value={totalTracks} />
        <StatBadge label="Stems"  value={totalStems} />
      </View>

      <View style={lv.actRow}>
        <TouchableOpacity style={lv.exportBtn} onPress={onExport}>
          <Ionicons name="download-outline" size={15} color="#ffffff" />
          <Text style={lv.exportTxt}>EXPORTER music.ts</Text>
        </TouchableOpacity>
        <TouchableOpacity style={lv.resetBtn} onPress={onReset}>
          <Ionicons name="refresh-outline" size={15} color="#ef4444" />
          <Text style={lv.resetTxt}>RESET</Text>
        </TouchableOpacity>
      </View>

      {/* Années */}
      <View style={lv.secHead}>
        <Text style={lv.secTitle}>ANNÉES</Text>
        <TouchableOpacity style={lv.addBtn}
          onPress={() => onNav({ mode: 'year-form', yearIdx: null })}>
          <Ionicons name="add" size={14} color="#3b82f6" />
          <Text style={lv.addTxt}>Ajouter</Text>
        </TouchableOpacity>
      </View>

      {data.map((yr, yIdx) => (
        <View key={yr.year} style={lv.yearCard}>
          <TouchableOpacity onPress={() => setOpenY(openY === yIdx ? null : yIdx)} style={lv.yearRow}>
            <Text style={lv.yearLbl}>{yr.year}</Text>
            <Text style={lv.metaTxt}>
              {yr.albums.length} album{yr.albums.length !== 1 ? 's' : ''}
              {yr.coverImage ? ' · ✓ img' : ' · ○ img'}
            </Text>
            <View style={lv.rowBtns}>
              <RowBtn icon="pencil" tint="#3b82f6"
                onPress={() => onNav({ mode: 'year-form', yearIdx: yIdx })} />
              <RowBtn icon="trash" tint="#ef4444"
                onPress={() => onDelete(yIdx)} />
              <Text style={lv.chevron}>{openY === yIdx ? '▴' : '▾'}</Text>
            </View>
          </TouchableOpacity>

          {openY === yIdx && (
            <View style={lv.inner}>
              <View style={lv.secHead}>
                <Text style={lv.subTitle}>ALBUMS</Text>
                <TouchableOpacity style={lv.addBtn}
                  onPress={() => onNav({ mode: 'album-form', yearIdx: yIdx, albumIdx: null })}>
                  <Ionicons name="add" size={13} color="#3b82f6" />
                  <Text style={lv.addTxt}>Ajouter</Text>
                </TouchableOpacity>
              </View>

              {yr.albums.map((alb, aIdx) => {
                const aKey = `${yIdx}-${aIdx}`;
                const tracksOk = alb.tracks.filter(t => t.audioFile).length;
                return (
                  <View key={alb.id} style={lv.albCard}>
                    <TouchableOpacity
                      onPress={() => setOpenA(openA === aKey ? null : aKey)}
                      style={lv.albRow}>
                      <View style={[lv.dot, { backgroundColor: alb.color }]} />
                      <View style={{ flex: 1 }}>
                        <Text style={lv.albName}>{alb.title?.fr || alb.id}</Text>
                        <Text style={lv.metaTxt}>
                          {alb.id} · {alb.tracks.length} piste{alb.tracks.length !== 1 ? 's' : ''}
                          {' · '}{tracksOk}/{alb.tracks.length} audio
                        </Text>
                      </View>
                      <View style={lv.rowBtns}>
                        <RowBtn icon="pencil" tint="#3b82f6"
                          onPress={() => onNav({ mode: 'album-form', yearIdx: yIdx, albumIdx: aIdx })} />
                        <RowBtn icon="trash" tint="#ef4444"
                          onPress={() => onDelete(yIdx, aIdx)} />
                        <Text style={lv.chevron}>{openA === aKey ? '▴' : '▾'}</Text>
                      </View>
                    </TouchableOpacity>

                    {openA === aKey && (
                      <View style={lv.inner}>
                        <View style={lv.secHead}>
                          <Text style={lv.subTitle}>PISTES</Text>
                          <TouchableOpacity style={lv.addBtn}
                            onPress={() => onNav({ mode: 'track-form', yearIdx: yIdx, albumIdx: aIdx, trackIdx: null })}>
                            <Ionicons name="add" size={13} color="#3b82f6" />
                            <Text style={lv.addTxt}>Ajouter</Text>
                          </TouchableOpacity>
                        </View>

                        {alb.tracks.map((trk, tIdx) => {
                          const stemsOk = trk.stems.filter(s => s.audioFile).length;
                          return (
                            <TouchableOpacity
                              key={trk.id}
                              style={lv.trkCard}
                              onPress={() => onNav({ mode: 'track-detail', yearIdx: yIdx, albumIdx: aIdx, trackIdx: tIdx })}
                              activeOpacity={0.75}
                            >
                              <View style={[lv.trkAccent, { backgroundColor: alb.color }]} />
                              <View style={{ flex: 1 }}>
                                <Text style={lv.trkName}>{trk.name?.fr || trk.id}</Text>
                                <Text style={lv.metaTxt}>
                                  {trk.bpm} BPM · {trk.key}
                                  {' · '}{trk.audioFile ? '✓' : '○'} audio
                                  {' · '}{stemsOk}/{trk.stems.length} stems
                                </Text>
                              </View>
                              <View style={lv.rowBtns}>
                                <RowBtn icon="pencil" tint="#a1a1aa"
                                  onPress={() => onNav({ mode: 'track-form', yearIdx: yIdx, albumIdx: aIdx, trackIdx: tIdx })} />
                                <RowBtn icon="trash" tint="#ef4444"
                                  onPress={() => onDelete(yIdx, aIdx, tIdx)} />
                                <View style={lv.trkArrow}>
                                  <Ionicons name="chevron-forward" size={14} color="#3b82f6" />
                                </View>
                              </View>
                            </TouchableOpacity>
                          );
                        })}
                      </View>
                    )}
                  </View>
                );
              })}
            </View>
          )}
        </View>
      ))}

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

// ── Écran racine ──────────────────────────────────────────────────────────────

export default function AdminScreen() {
  const router = useRouter();
  const [data, setData] = useState<AdminYear[]>(() => loadAdminData());
  const [view, setView] = useState<AdminView>({ mode: 'list' });
  const [dirConnected, setDirConnected] = useState(hasAssetsDir());

  React.useEffect(() => { saveAdminData(data); }, [data]);

  const mutate = (next: AdminYear[]) => setData(next);

  // Connexion dossier assets
  const handleConnectAssets = async () => {
    const result = await selectAssetsDir();
    if (result === 'ok') {
      setDirConnected(true);
      Alert.alert('✓ Connecté', `Dossier "${getAssetsDirName()}" sélectionné.\nLes fichiers importés seront copiés automatiquement.`);
    } else if (result === 'unsupported') {
      Alert.alert('Non supporté', 'Cette fonctionnalité nécessite Chrome ou Edge.');
    }
  };

  // Export
  const handleExport = async () => {
    const verifiedImages = new Set<string>();
    const verifiedAudio = new Set<string>();

    if (hasAssetsDir()) {
      // Collecter et vérifier les images
      const imagePaths: string[] = [];
      for (const year of data) {
        if (year.coverImage) imagePaths.push(year.coverImage);
        for (const album of year.albums) {
          if (album.coverImage) imagePaths.push(album.coverImage);
        }
      }
      // Collecter et vérifier les fichiers audio
      const audioPaths: string[] = [];
      for (const year of data) {
        for (const album of year.albums) {
          for (const track of album.tracks) {
            if (track.audioFile) audioPaths.push(track.audioFile);
            for (const stem of track.stems) {
              if (stem.audioFile) audioPaths.push(stem.audioFile);
            }
          }
        }
      }
      await Promise.all([
        ...imagePaths.map(async (p) => { if (await imageExists(p)) verifiedImages.add(p); }),
        ...audioPaths.map(async (p) => { if (await audioExists(p)) verifiedAudio.add(p); }),
      ]);
    }

    const ts = generateTypeScript(data, verifiedImages, verifiedAudio);
    const ok = downloadText('music.ts', ts);
    if (!ok) {
      Alert.alert('Export non disponible', 'Disponible sur le web uniquement. Code affiché dans la console.');
      console.log('=== music.ts ===\n', ts);
    }
  };

  // Reset
  const handleReset = () => {
    const doReset = () => { setData(resetAdminData()); setView({ mode: 'list' }); };
    if (Platform.OS === 'web') {
      if (window.confirm('Réinitialiser ? Toutes les modifications seront perdues.')) doReset();
    } else {
      Alert.alert('Réinitialiser', 'Recharger les données statiques ? Toutes les modifications seront perdues.', [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Réinitialiser', style: 'destructive', onPress: doReset },
      ]);
    }
  };

  // Delete
  const handleDelete = (yIdx: number, aIdx?: number, tIdx?: number) => {
    const label = tIdx !== undefined ? 'cette piste' : aIdx !== undefined ? 'cet album' : 'cette année';
    const doDelete = () => {
      const next = JSON.parse(JSON.stringify(data)) as AdminYear[];
      if (tIdx !== undefined && aIdx !== undefined)   next[yIdx].albums[aIdx].tracks.splice(tIdx, 1);
      else if (aIdx !== undefined)                    next[yIdx].albums.splice(aIdx, 1);
      else                                            next.splice(yIdx, 1);
      mutate(next);
    };
    if (Platform.OS === 'web') {
      if (window.confirm(`Supprimer ${label} ?`)) doDelete();
    } else {
      Alert.alert('Supprimer', `Supprimer ${label} ?`, [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Supprimer', style: 'destructive', onPress: doDelete },
      ]);
    }
  };

  // Sauvegarde formulaires
  const saveYear = (v: AdminView & { mode: 'year-form' }, partial: Omit<AdminYear, 'albums'>) => {
    const next = JSON.parse(JSON.stringify(data)) as AdminYear[];
    if (v.yearIdx === null) next.push({ ...partial, albums: [] });
    else next[v.yearIdx] = { ...partial, albums: next[v.yearIdx].albums };
    mutate(next);
    setView({ mode: 'list' });
  };

  const saveAlbum = (v: AdminView & { mode: 'album-form' }, partial: Omit<AdminAlbum, 'tracks'>) => {
    const next = JSON.parse(JSON.stringify(data)) as AdminYear[];
    if (v.albumIdx === null) next[v.yearIdx].albums.push({ ...partial, tracks: [] });
    else next[v.yearIdx].albums[v.albumIdx] = { ...partial, tracks: next[v.yearIdx].albums[v.albumIdx].tracks };
    mutate(next);
    setView({ mode: 'list' });
  };

  const saveTrackMeta = (v: AdminView & { mode: 'track-form' }, partial: Omit<AdminTrack, 'stems'>) => {
    const next = JSON.parse(JSON.stringify(data)) as AdminYear[];
    if (v.trackIdx === null) {
      next[v.yearIdx].albums[v.albumIdx].tracks.push({ ...partial, stems: [] });
      mutate(next);
      setView({ mode: 'list' });
    } else {
      const stems = next[v.yearIdx].albums[v.albumIdx].tracks[v.trackIdx].stems;
      next[v.yearIdx].albums[v.albumIdx].tracks[v.trackIdx] = { ...partial, stems };
      mutate(next);
      setView({ mode: 'track-detail', yearIdx: v.yearIdx, albumIdx: v.albumIdx, trackIdx: v.trackIdx });
    }
  };

  const saveTrackFull = (v: AdminView & { mode: 'track-detail' }, track: AdminTrack) => {
    const next = JSON.parse(JSON.stringify(data)) as AdminYear[];
    next[v.yearIdx].albums[v.albumIdx].tracks[v.trackIdx] = track;
    mutate(next);
    setView({ mode: 'list' });
  };

  const renderBody = () => {
    if (view.mode === 'list') {
      return <ListView data={data} onNav={setView}
        onDelete={handleDelete} onExport={handleExport} onReset={handleReset}
        onConnectAssets={handleConnectAssets} />;
    }
    if (view.mode === 'year-form') {
      const v = view;
      return <YearForm
        initial={v.yearIdx !== null ? data[v.yearIdx] : null}
        onSave={y => saveYear(v, y)}
        onCancel={() => setView({ mode: 'list' })} />;
    }
    if (view.mode === 'album-form') {
      const v = view;
      return <AlbumForm
        initial={v.albumIdx !== null ? data[v.yearIdx].albums[v.albumIdx] : null}
        onSave={a => saveAlbum(v, a)}
        onCancel={() => setView({ mode: 'list' })} />;
    }
    if (view.mode === 'track-form') {
      const v = view;
      const albumId = data[v.yearIdx]?.albums[v.albumIdx]?.id ?? '';
      return <TrackForm
        initial={v.trackIdx !== null ? data[v.yearIdx].albums[v.albumIdx].tracks[v.trackIdx] : null}
        albumId={albumId}
        onSave={t => saveTrackMeta(v, t)}
        onCancel={() => setView({ mode: 'list' })} />;
    }
    if (view.mode === 'track-detail') {
      const v = view;
      return <TrackDetailView
        data={data}
        yearIdx={v.yearIdx} albumIdx={v.albumIdx} trackIdx={v.trackIdx}
        onSave={t => saveTrackFull(v, t)}
        onBack={() => setView({ mode: 'list' })}
        onEditMeta={() => setView({ mode: 'track-form', yearIdx: v.yearIdx, albumIdx: v.albumIdx, trackIdx: v.trackIdx })}
      />;
    }
    return null;
  };

  return (
    <SafeAreaView style={root.container}>
      {view.mode === 'list' && (
        <View style={root.topBar}>
          <TouchableOpacity onPress={() => router.back()} style={root.backBtn}>
            <Ionicons name="arrow-back" size={20} color="#1A1A1A" />
          </TouchableOpacity>
          <View>
            <Text style={root.title}>BASE DE DONNÉES</Text>
            <Text style={root.subtitle}>Interface d'administration</Text>
          </View>
        </View>
      )}
      {renderBody()}
    </SafeAreaView>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const root = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7F2' },
  topBar: {
    flexDirection: 'row', alignItems: 'center', gap: 16,
    paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8,
  },
  backBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: '#ffffff', borderWidth: 1.5, borderColor: '#e4e4e7',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  title: {
    fontSize: 22, fontWeight: '900', textTransform: 'uppercase',
    letterSpacing: -0.5, color: '#1A1A1A',
  },
  subtitle: {
    fontSize: 11, fontWeight: '700', textTransform: 'uppercase',
    letterSpacing: 2, color: '#a1a1aa', marginTop: 2,
  },
});

const frm = StyleSheet.create({
  scroll: { padding: 24, paddingBottom: 60 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 28 },
  cancelBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: '#ffffff', borderWidth: 1.5, borderColor: '#e4e4e7',
    alignItems: 'center', justifyContent: 'center',
  },
  title: {
    fontSize: 20, fontWeight: '900', textTransform: 'uppercase',
    letterSpacing: -0.5, color: '#1A1A1A',
  },
  saveBtn: {
    backgroundColor: '#1A1A1A', borderRadius: 12,
    paddingVertical: 16, alignItems: 'center',
  },
  saveBtnTxt: {
    fontSize: 13, fontWeight: '900', textTransform: 'uppercase',
    letterSpacing: 2, color: '#ffffff',
  },
});

const fi = StyleSheet.create({
  wrap: { marginBottom: 20 },
  label: {
    fontSize: 10, fontWeight: '900', textTransform: 'uppercase',
    letterSpacing: 2, color: '#a1a1aa', marginBottom: 8,
  },
  input: {
    backgroundColor: '#ffffff', borderRadius: 10,
    borderWidth: 1.5, borderColor: '#e4e4e7',
    paddingHorizontal: 14, paddingVertical: 12,
    fontSize: 14, color: '#1A1A1A',
  },
  tabs: { flexDirection: 'row', gap: 6, marginBottom: 8 },
  tab: {
    paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 20, borderWidth: 1.5, borderColor: '#e4e4e7',
    backgroundColor: '#ffffff',
  },
  tabOn:    { backgroundColor: '#1A1A1A', borderColor: '#1A1A1A' },
  tabTxt:   { fontSize: 10, fontWeight: '900', letterSpacing: 1, color: '#a1a1aa' },
  tabTxtOn: { color: '#ffffff' },
});

// FileField styles
const fff = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  importBtn: {
    width: 44, height: 44, borderRadius: 10,
    backgroundColor: '#3b82f6', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  importBtnImg: { backgroundColor: '#8b5cf6' },
  importBtnBusy: { opacity: 0.5 },
  hint: {
    fontSize: 10, color: '#a1a1aa', marginTop: 5, paddingHorizontal: 2,
  },
  hintOk:  { color: '#22c55e' },
  hintErr: { color: '#ef4444' },
});

// AssetsBanner styles
const ab = StyleSheet.create({
  banner: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    borderRadius: 10, padding: 12, marginBottom: 14,
    borderWidth: 1,
  },
  bannerOk:     { backgroundColor: '#f0fdf4', borderColor: '#bbf7d0' },
  bannerWarn:   { backgroundColor: '#fffbeb', borderColor: '#fde68a' },
  bannerAction: { backgroundColor: '#eff6ff', borderColor: '#bfdbfe' },
  txt: { flex: 1, fontSize: 12, fontWeight: '600', lineHeight: 17 },
  txtOk:     { color: '#166534' },
  txtWarn:   { color: '#92400e' },
  txtAction: { color: '#1d4ed8' },
  changeBtn: {
    paddingHorizontal: 8, paddingVertical: 4,
    backgroundColor: '#dcfce7', borderRadius: 6,
  },
  changeBtnTxt: { fontSize: 11, fontWeight: '700', color: '#166534' },
});

const cp = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  swatch: {
    width: 28, height: 28, borderRadius: 6, borderWidth: 2, borderColor: 'transparent',
  },
  swatchOn: { borderColor: '#1A1A1A' },
  hexRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  preview: {
    width: 36, height: 36, borderRadius: 8, borderWidth: 1, borderColor: '#e4e4e7', flexShrink: 0,
  },
});

const ip = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 10 },
  btn: {
    width: 40, height: 40, borderRadius: 8,
    backgroundColor: '#ffffff', borderWidth: 1.5, borderColor: '#e4e4e7',
    alignItems: 'center', justifyContent: 'center',
  },
  btnOn: { backgroundColor: '#1A1A1A', borderColor: '#1A1A1A' },
});

const td = StyleSheet.create({
  scroll: { padding: 20, paddingTop: 16 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  backBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: '#ffffff', borderWidth: 1.5, borderColor: '#e4e4e7',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  trackTitle: {
    fontSize: 20, fontWeight: '900', color: '#1A1A1A',
    textTransform: 'uppercase', letterSpacing: -0.3,
  },
  trackSub: { fontSize: 11, color: '#a1a1aa', fontWeight: '600', marginTop: 2 },
  metaBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    paddingHorizontal: 10, paddingVertical: 6,
    backgroundColor: '#eff6ff', borderRadius: 20, borderWidth: 1, borderColor: '#bfdbfe',
  },
  metaBtnTxt: { fontSize: 11, fontWeight: '700', color: '#3b82f6' },

  gauge: {
    flexDirection: 'row', backgroundColor: '#ffffff',
    borderRadius: 12, borderWidth: 1, borderColor: '#e4e4e7', padding: 14, marginBottom: 20,
  },
  gaugePart: { flex: 1, alignItems: 'center', gap: 4 },
  gaugeSep: { width: 1, backgroundColor: '#f4f4f5' },
  gaugeVal:         { fontSize: 18, fontWeight: '900', color: '#d4d4d8' },
  gaugeValOk:       { color: '#22c55e' },
  gaugeValPartial:  { color: '#f59e0b' },
  gaugeLbl: {
    fontSize: 9, fontWeight: '700', textTransform: 'uppercase',
    letterSpacing: 1, color: '#a1a1aa',
  },

  section: { marginBottom: 4 },
  secLabel: {
    fontSize: 10, fontWeight: '900', textTransform: 'uppercase',
    letterSpacing: 2.5, color: '#a1a1aa', marginBottom: 8,
  },

  stemsHead: {
    flexDirection: 'row', alignItems: 'flex-end',
    justifyContent: 'space-between', marginBottom: 10, marginTop: 8,
  },
  stemsHint: { fontSize: 10, color: '#a1a1aa', marginTop: 2 },
  addBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 12, paddingVertical: 6,
    backgroundColor: '#eff6ff', borderRadius: 20, borderWidth: 1, borderColor: '#bfdbfe',
  },
  addBtnTxt: { fontSize: 12, fontWeight: '700', color: '#3b82f6' },

  empty: {
    alignItems: 'center', paddingVertical: 32, gap: 10, marginBottom: 16,
    backgroundColor: '#ffffff', borderRadius: 14, borderWidth: 1, borderColor: '#f4f4f5',
  },
  emptyTxt: { fontSize: 13, color: '#a1a1aa', textAlign: 'center', lineHeight: 20 },

  saveBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: '#1A1A1A', borderRadius: 12, paddingVertical: 16,
  },
  saveBtnTxt: {
    fontSize: 13, fontWeight: '900', textTransform: 'uppercase',
    letterSpacing: 2, color: '#ffffff',
  },
});

const sc = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff', borderRadius: 12,
    borderWidth: 1.5, borderColor: '#e4e4e7', marginBottom: 8, overflow: 'hidden',
  },
  row: { flexDirection: 'row', alignItems: 'center', paddingRight: 10 },
  rowToggle: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12 },
  iconBadge: {
    width: 36, height: 36, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  name: { fontSize: 14, fontWeight: '800', color: '#1A1A1A' },
  meta: { fontSize: 11, color: '#a1a1aa', marginTop: 2 },
  removeBtn: {
    width: 32, height: 32, borderRadius: 8,
    backgroundColor: '#fff1f2', alignItems: 'center', justifyContent: 'center',
    flexShrink: 0,
  },
  chevron: { fontSize: 10, color: '#a1a1aa', width: 12, textAlign: 'center' },
  body: { padding: 14, borderTopWidth: 1, borderTopColor: '#f4f4f5', backgroundColor: '#fafafa' },
});

const lv = StyleSheet.create({
  scroll: { paddingHorizontal: 20, paddingBottom: 20 },
  statsRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  stat: {
    flex: 1, backgroundColor: '#ffffff', borderRadius: 10,
    padding: 10, alignItems: 'center', gap: 2, borderWidth: 1, borderColor: '#e4e4e7',
  },
  statVal: { fontSize: 20, fontWeight: '900', color: '#1A1A1A', letterSpacing: -0.5 },
  statLbl: { fontSize: 8, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.5, color: '#a1a1aa' },
  actRow: { flexDirection: 'row', gap: 10, marginBottom: 22 },
  exportBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#1A1A1A', borderRadius: 10, paddingVertical: 12, gap: 8,
  },
  exportTxt: {
    fontSize: 11, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.5, color: '#ffffff',
  },
  resetBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#fff1f2', borderRadius: 10,
    paddingVertical: 12, paddingHorizontal: 16, gap: 6,
    borderWidth: 1, borderColor: '#fecaca',
  },
  resetTxt: {
    fontSize: 11, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 1.5, color: '#ef4444',
  },
  secHead: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8,
  },
  secTitle: {
    fontSize: 10, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 3, color: '#a1a1aa',
  },
  subTitle: {
    fontSize: 9, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 2, color: '#c4c4c8',
  },
  addBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 10, paddingVertical: 4,
    backgroundColor: '#eff6ff', borderRadius: 20, borderWidth: 1, borderColor: '#bfdbfe',
  },
  addTxt: { fontSize: 11, fontWeight: '700', color: '#3b82f6' },
  yearCard: {
    borderWidth: 1.5, borderColor: '#e4e4e7', borderRadius: 14, marginBottom: 10, overflow: 'hidden',
  },
  yearRow: {
    flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, backgroundColor: '#ffffff',
  },
  yearLbl: {
    fontSize: 22, fontWeight: '900', fontStyle: 'italic', color: '#1A1A1A', letterSpacing: -0.5, width: 52,
  },
  albCard: {
    borderWidth: 1, borderColor: '#e4e4e7', borderRadius: 10, marginBottom: 6, overflow: 'hidden',
  },
  albRow: {
    flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, backgroundColor: '#ffffff',
  },
  albName: { fontSize: 13, fontWeight: '800', color: '#1A1A1A' },
  trkCard: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#ffffff', borderRadius: 8, borderWidth: 1, borderColor: '#f0f0f0',
    marginBottom: 5, overflow: 'hidden', paddingVertical: 9, paddingRight: 8,
  },
  trkAccent: { width: 3, alignSelf: 'stretch', marginRight: 8 },
  trkName: { fontSize: 12, fontWeight: '700', color: '#1A1A1A' },
  trkArrow: {
    width: 26, height: 26, borderRadius: 6,
    backgroundColor: '#eff6ff', alignItems: 'center', justifyContent: 'center',
  },
  inner: { padding: 10, backgroundColor: '#fafafa', borderTopWidth: 1, borderTopColor: '#f4f4f5' },
  dot: { width: 9, height: 9, borderRadius: 5, flexShrink: 0 },
  metaTxt: { fontSize: 10, color: '#a1a1aa', marginTop: 1 },
  rowBtns: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rowBtn: {
    width: 26, height: 26, borderRadius: 6,
    backgroundColor: '#f4f4f5', alignItems: 'center', justifyContent: 'center',
  },
  chevron: { fontSize: 10, color: '#a1a1aa', marginLeft: 2, width: 10 },
});
