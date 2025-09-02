// app/(control)/index.tsx
import { useRef, useState, useEffect, useMemo } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Animated, ActivityIndicator, TextInput, Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';

import { clearSession, getSession } from '../../src/store/roleStore';
import { useCounter, incCounter, resetCounter, addCounter } from '../../src/store/counterStore';
import { useInfoList, addInfo, removeInfo, InfoItem } from '../../src/store/infoStore';
import { getMood } from '../../src/store/moodEngine';
import { publishState, codeToRoomId } from '../../src/sync/firebaseSync';

export default function ControlHome() {
  const session = getSession();
  const router = useRouter();

  // oda kimliği (CTRL-XXXX / DISP-XXXX -> XXXX)
  const roomId = codeToRoomId(session?.code ?? '');

  // Tabs
  type Tab = 'counter' | 'info';
  const [tab, setTab] = useState<Tab>('counter');
  const tabAnim = useRef(new Animated.Value(0)).current;
  const switchTab = (t: Tab) => {
    setTab(t);
    Haptics.selectionAsync();
    Animated.timing(tabAnim, { toValue: t === 'counter' ? 0 : 1, duration: 220, useNativeDriver: false }).start();
  };
  const indicatorLeft = tabAnim.interpolate({ inputRange: [0, 1], outputRange: ['2%', '50%'] });

  // Counter (kalıcı & reaktif)
  const { value: count } = useCounter();
  const [busy, setBusy] = useState(false);
  const inc = () => { incCounter(); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); };
  const reset = () => { resetCounter(); Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); };

  // BURST (– butonu)
  const holdingRef = useRef(false);
  const repeatRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const escalateRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stepRef = useRef(5);

  const stopBurst = () => {
    holdingRef.current = false;
    if (repeatRef.current) { clearInterval(repeatRef.current); repeatRef.current = null; }
    if (escalateRef.current) { clearTimeout(escalateRef.current); escalateRef.current = null; }
    stepRef.current = 5;
  };

  const onDecPress = () => {
    if (holdingRef.current) return; // uzun basılıyken tek tıkı yok say
    addCounter(-1);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const onDecLongPress = async () => {
    if (holdingRef.current) return;
    holdingRef.current = true;
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    stepRef.current = 5; // başlangıç
    repeatRef.current = setInterval(() => addCounter(-stepRef.current), 80);
    // 1.3s sonra 10'a yükselt
    escalateRef.current = setTimeout(async () => {
      stepRef.current = 10;
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    }, 1300);
  };

  // Mood
  const mood = getMood(count);

  // Info list & form
  const info = useInfoList();
  const [behavior, setBehavior] = useState('');
  const [points, setPoints] = useState(0);

  const addRule = () => {
    const b = behavior.trim();
    if (!b) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }
    addInfo(b, points);
    setBehavior('');
    setPoints(0);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const deleteRule = (item: InfoItem) => {
    Alert.alert('Sil', `"${item.behavior}" kuralını silmek istiyor musun?`, [
      { text: 'İptal', style: 'cancel' },
      { text: 'Sil', style: 'destructive', onPress: () => { removeInfo(item.id); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } },
    ]);
  };

  // --- CLOUD PUBLISH (debounce + minimal payload)
  // info'yu sadece {behavior, points} şekline indir (id/tarih yok)
  const infoSlim = useMemo(
    () => info.map(i => ({ behavior: i.behavior, points: i.points })),
    [info]
  );

  // Değişiklik oldukça hemen publish (içeride debounce + duplicate guard var)
  useEffect(() => {
    if (!roomId) return;
    publishState(roomId, { count, info: infoSlim });
  }, [roomId, count, infoSlim]);

  // --- HEARTBEAT: offline'da kaçan değişiklikleri online olunca yakala ---
  // En güncel snapshot'ı ref'te tut (interval yeniden kurulmasın)
  const latestRef = useRef<{ count: number; info: { behavior: string; points: number }[] }>({ count, info: infoSlim });
  useEffect(() => { latestRef.current = { count, info: infoSlim }; }, [count, infoSlim]);

  useEffect(() => {
    if (!roomId) return;
    const iv = setInterval(() => {
      const snap = latestRef.current;
      publishState(roomId, { count: snap.count, info: snap.info });
    }, 10000); // 10s
    return () => clearInterval(iv);
  }, [roomId]);

  return (
    <View style={styles.root}>
      {/* BG */}
      <LinearGradient colors={['#0b0f23', '#0a1350', '#0b0f23']} start={{ x: 0.1, y: 0 }} end={{ x: 0.9, y: 1 }} style={StyleSheet.absoluteFill} />
      <View style={[styles.blob, { top: -120, right: -110 }]} />
      <View style={[styles.blob, { bottom: -140, left: -110 }]} />

      {/* header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Kontrol Paneli</Text>
          <Text style={styles.meta}>Kod: {session?.code ?? '-'}</Text>
        </View>
        <TouchableOpacity onPress={() => { clearSession(); router.replace('/login'); }} style={styles.logout} activeOpacity={0.9}>
          <Ionicons name="log-out-outline" size={16} color="#fff" />
          <Text style={styles.logoutText}>Çıkış</Text>
        </TouchableOpacity>
      </View>

      {/* tabs */}
      <View style={styles.tabsWrap}>
        <View style={styles.tabs}>
          <Animated.View style={[styles.tabIndicator, { left: indicatorLeft }]} />
          <TouchableOpacity style={styles.tabBtn} onPress={() => switchTab('counter')}>
            <Ionicons name="speedometer-outline" size={16} color={tab === 'counter' ? '#e9f0ff' : '#8ea4c7'} />
            <Text style={[styles.tabText, tab === 'counter' && styles.tabTextActive]}>Sayaç</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabBtn} onPress={() => switchTab('info')}>
            <Ionicons name="information-circle-outline" size={16} color={tab === 'info' ? '#e9f0ff' : '#8ea4c7'} />
            <Text style={[styles.tabText, tab === 'info' && styles.tabTextActive]}>Info</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* content */}
      {tab === 'counter' ? (
        <View style={styles.section}>
          <LinearGradient colors={['#0e1530d0', '#0b1228d0']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
            <Text style={styles.cardTitle}>Mevcut Durum</Text>

            <View style={styles.counterWrap}>
              <Text style={[styles.counter, count >= 0 ? styles.good : styles.bad]}>
                {count > 0 ? '+' : ''}{count}
              </Text>

              {/* Mood rozeti ve mesajı */}
              <Text style={[styles.stateBadge, { backgroundColor: mood.badgeBg, color: mood.badgeFg }]}>
                {mood.title}
              </Text>
              <Text style={styles.moodMsg}>{mood.messages[0]}</Text>
            </View>

            <View style={styles.actionsRow}>
              {/* – : tek tık -1, uzun basılı: 5→10 burst */}
              <TouchableOpacity
                style={[styles.actionBtn, styles.decBtn]}
                onPress={onDecPress}
                onLongPress={onDecLongPress}
                delayLongPress={400}
                onPressOut={stopBurst}
                activeOpacity={0.9}
              >
                <Ionicons name="remove" size={20} color="#fff" />
                <Text style={styles.actionText}>Azalt</Text>
              </TouchableOpacity>

              {/* + */}
              <TouchableOpacity style={[styles.actionBtn, styles.incBtn]} onPress={inc} activeOpacity={0.9}>
                <Ionicons name="add" size={20} color="#fff" />
                <Text style={styles.actionText}>Arttır</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.resetBtn}
              onPress={() => { setBusy(true); setTimeout(() => { reset(); setBusy(false); }, 250); }}
              activeOpacity={0.9}
            >
              <LinearGradient colors={['#233463', '#1b2b54']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.resetBg}>
                {busy ? <ActivityIndicator /> : (<><Ionicons name="refresh" size={16} color="#e8eef9" /><Text style={styles.resetText}>Sıfırla</Text></>)}
              </LinearGradient>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      ) : (
        <View style={styles.section}>
          <LinearGradient colors={['#0e1530d0', '#0b1228d0']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
            <Text style={styles.cardTitle}>Bilgilendirme Kuralları</Text>

            {/* ekleme formu */}
            <View style={styles.formRow}>
              <View style={styles.formBehavior}>
                <Ionicons name="create-outline" size={16} color="#6f86a9" style={{ marginRight: 6 }} />
                <TextInput
                  placeholder="Davranış (örn: Sabah yürüyüşü)"
                  placeholderTextColor="#6f86a9"
                  value={behavior}
                  onChangeText={setBehavior}
                  style={styles.input}
                />
              </View>

              <View style={styles.formPoints}>
                <TouchableOpacity onPress={() => setPoints(p => p - 1)} style={styles.stepBtn} hitSlop={8}>
                  <Ionicons name="remove" size={16} color="#e6edf3" />
                </TouchableOpacity>
                <Text style={[styles.pointsVal, points >= 0 ? styles.good : styles.bad]}>
                  {points > 0 ? '+' : ''}{points}
                </Text>
                <TouchableOpacity onPress={() => setPoints(p => p + 1)} style={styles.stepBtn} hitSlop={8}>
                  <Ionicons name="add" size={16} color="#e6edf3" />
                </TouchableOpacity>
              </View>

              <TouchableOpacity onPress={addRule} style={styles.addBtn} activeOpacity={0.9}>
                <Ionicons name="checkmark" size={16} color="#fff" />
                <Text style={styles.addText}>Ekle</Text>
              </TouchableOpacity>
            </View>

            {/* liste */}
            <View style={{ marginTop: 12 }}>
              {info.length === 0 ? (
                <Text style={{ color: '#8ea4c7' }}>Henüz kural yok. Yukarıdan ekleyebilirsin.</Text>
              ) : info.map(item => (
                <View key={item.id} style={styles.infoRow}>
                  <View style={{ flex: 1, paddingRight: 8 }}>
                    <Text style={styles.infoBehavior} numberOfLines={2}>{item.behavior}</Text>
                  </View>
                  <View style={[styles.pointsBadge, item.points >= 0 ? styles.pbGood : styles.pbBad]}>
                    <Text style={[styles.pointsText, item.points >= 0 ? styles.ptGood : styles.ptBad]}>
                      {item.points > 0 ? '+' : ''}{item.points}
                    </Text>
                  </View>
                  <TouchableOpacity onPress={() => deleteRule(item)} style={styles.trashBtn} hitSlop={8}>
                    <Ionicons name="trash-outline" size={18} color="#ef9a9a" />
                  </TouchableOpacity>
                </View>
              ))}
            </View>

            <View style={styles.noteBox}>
              <Ionicons name="information-circle-outline" size={16} color="#a6c8ff" style={{ marginRight: 6 }} />
              <Text style={styles.noteText}>
                Bu kurallar **sadece bilgilendirme içindir**; sayacı otomatik değiştirmez. İstersen ileride “Uygula” butonları ekleyip sayaca etki ettirebiliriz.
              </Text>
            </View>
          </LinearGradient>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0b0f23' },

  blob: {
    position: 'absolute', width: 320, height: 320, borderRadius: 999,
    backgroundColor: '#3652d5', opacity: 0.16, filter: 'blur(40px)' as any
  },

  header: {
    paddingHorizontal: 20, paddingTop: 18, paddingBottom: 8,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'
  },
  title: { color: '#e6edf3', fontSize: 22, fontWeight: '900' },
  meta: { color: '#8ea4c7', marginTop: 4, fontSize: 12 },

  logout: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#ef4444', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 14
  },
  logoutText: { color: '#fff', fontWeight: '800' },

  tabsWrap: { paddingHorizontal: 20, marginTop: 8 },
  tabs: {
    backgroundColor: '#0f1a3a', borderRadius: 16, borderWidth: 1, borderColor: '#233463',
    flexDirection: 'row', alignItems: 'center', padding: 6, position: 'relative'
  },
  tabIndicator: {
    position: 'absolute', top: 6, bottom: 6, width: '48%',
    backgroundColor: '#1a2a5a', borderRadius: 12
  },
  tabBtn: {
    flex: 1, flexDirection: 'row', gap: 8, justifyContent: 'center', alignItems: 'center', paddingVertical: 8
  },
  tabText: { color: '#8ea4c7', fontWeight: '700' },
  tabTextActive: { color: '#e9f0ff' },

  section: { padding: 20 },
  card: {
    borderRadius: 22, borderWidth: 1, borderColor: '#1e2a4a', padding: 18,
    backgroundColor: '#0e1530cc', shadowColor: '#000', shadowOpacity: 0.35,
    shadowRadius: 16, shadowOffset: { width: 0, height: 10 }, elevation: 8
  },
  cardTitle: { color: '#e6edf3', fontWeight: '900', fontSize: 16 },

  // Sayaç
  counterWrap: { alignItems: 'center', marginTop: 10, marginBottom: 16, gap: 8 },
  counter: { fontSize: 64, fontWeight: '900' },
  good: { color: '#22c55e' },
  bad: { color: '#ef4444' },
  stateBadge: {
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, fontWeight: '800', overflow: 'hidden',
    alignSelf: 'center'
  },
  moodMsg: { marginTop: 6, color: '#8ea4c7', fontStyle: 'italic' },

  actionsRow: { flexDirection: 'row', gap: 12 },
  actionBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    paddingVertical: 14, borderRadius: 16
  },
  incBtn: { backgroundColor: '#2563eb' },
  decBtn: { backgroundColor: '#334155' },
  actionText: { color: '#fff', fontWeight: '800' },

  resetBtn: { marginTop: 12, borderRadius: 14, overflow: 'hidden' },
  resetBg: {
    paddingVertical: 12, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8
  },
  resetText: { color: '#e8eef9', fontWeight: '800' },

  // Info formu
  formRow: { marginTop: 12, gap: 10 },
  formBehavior: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#0f1a3a', borderWidth: 1, borderColor: '#233463', borderRadius: 12, paddingHorizontal: 12, height: 44
  },
  input: { flex: 1, color: '#e6edf3', fontSize: 15 },

  formPoints: { marginTop: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  stepBtn: {
    backgroundColor: '#1a2a5a', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 8, borderWidth: 1, borderColor: '#233463'
  },
  pointsVal: { fontWeight: '900', fontSize: 18 },

  addBtn: {
    marginTop: 8, alignSelf: 'flex-end', flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: '#2563eb', paddingHorizontal: 14, paddingVertical: 12, borderRadius: 12
  },
  addText: { color: '#fff', fontWeight: '800' },

  // Info list
  infoRow: {
    flexDirection: 'row', alignItems: 'center',
    borderBottomWidth: 1, borderColor: '#1e2a4a', paddingVertical: 10, gap: 8
  },
  infoBehavior: { color: '#e6edf3', fontWeight: '700' },

  pointsBadge: {
    minWidth: 56, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, alignItems: 'center', justifyContent: 'center'
  },
  pbGood: { backgroundColor: '#193b2a' },
  pbBad: { backgroundColor: '#3b1a1a' },
  pointsText: { fontWeight: '900' },
  ptGood: { color: '#a7f3d0' },
  ptBad: { color: '#fecaca' },

  trashBtn: { padding: 8, borderRadius: 10, backgroundColor: '#2a1a1a33' },

  // Not kutusu
  noteBox: {
    marginTop: 12, flexDirection: 'row', alignItems: 'flex-start', gap: 6,
    backgroundColor: '#0f1a3a', borderWidth: 1, borderColor: '#233463', borderRadius: 12, padding: 12
  },
  noteText: { color: '#8ea4c7' }
});
