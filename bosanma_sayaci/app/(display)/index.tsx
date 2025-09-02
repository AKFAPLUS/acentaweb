// app/(display)/index.tsx
import { useRef, useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Modal, Animated, StyleProp, ViewStyle, ScrollView
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import { useCounter, setCounter } from '../../src/store/counterStore';
import { useInfoList, replaceInfo } from '../../src/store/infoStore';
import { clearSession, getSession } from '../../src/store/roleStore';
import { getMood } from '../../src/store/moodEngine';

import { subscribeState, codeToRoomId } from '../../src/sync/firebaseSync';

export default function DisplayHome() {
  const { value: count } = useCounter();
  const mood = getMood(count);
  const info = useInfoList();
  const router = useRouter();
  const session = getSession();

  // --- Firebase: oda kodundan subscribe
  useEffect(() => {
    const rid = codeToRoomId(session?.code ?? '');
    if (!rid) return;
    const unsub = subscribeState(rid, (cloud) => {
      // Buluttan gelen state'i lokalde uygula (kalıcı)
      setCounter(cloud.count);
      replaceInfo((cloud.info || []).map(([behavior, points]) => ({ behavior, points })));
    });
    return unsub;
  }, [session?.code]);

  // Modal state + anim
  const [open, setOpen] = useState(false);
  const scale = useRef(new Animated.Value(0.9)).current;
  const fade  = useRef(new Animated.Value(0)).current;

  const openModal = () => {
    setOpen(true);
    Animated.parallel([
      Animated.timing(fade,  { toValue: 1, duration: 160, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 7 })
    ]).start();
  };

  const closeModal = () => {
    Animated.parallel([
      Animated.timing(fade,  { toValue: 0, duration: 140, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 0.9, duration: 140, useNativeDriver: true })
    ]).start(() => setOpen(false));
  };

  const Pill = ({ style, children, onPress }: { style?: StyleProp<ViewStyle>, children: any, onPress?: ()=>void }) => (
    <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={[styles.pill, style]}>{children}</TouchableOpacity>
  );

  return (
    <View style={styles.root}>
      <LinearGradient
        colors={['#0b0f23', '#0a1350', '#0b0f23']}
        start={{ x: 0.1, y: 0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      {/* header actions */}
      <View style={styles.topBar}>
        <Pill style={styles.exitBtn} onPress={() => { clearSession(); router.replace('/login'); }}>
          <Ionicons name="log-out-outline" size={18} color="#fff" />
          <Text style={styles.exitText}>Çıkış</Text>
        </Pill>

        <Pill style={styles.infoBtn} onPress={openModal}>
          <Ionicons name="information-circle" size={20} color="#a6c8ff" />
          <Text style={styles.infoText}>Bilgi</Text>
        </Pill>
      </View>

      {/* main value */}
      <View style={styles.center}>
        <Text style={styles.badge}>DISPLAY</Text>

        <Text style={[styles.value, count >= 0 ? styles.good : styles.bad]}>
          {count > 0 ? '+' : ''}{count}
        </Text>

        <Text style={[styles.state, { backgroundColor: mood.badgeBg, color: mood.badgeFg }]}>
          {mood.title}
        </Text>

        <Text style={styles.moodMsg}>{mood.messages[0]}</Text>
      </View>

      {/* Info Modal */}
      <Modal visible={open} transparent animationType="none" onRequestClose={closeModal} statusBarTranslucent>
        <Animated.View style={[styles.backdrop, { opacity: fade }]} />
        <View style={styles.modalWrap} pointerEvents="box-none">
          <Animated.View style={[styles.modalCard, { transform: [{ scale }] }]}>
            <LinearGradient colors={['#0e1530', '#0b1228']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.modalInner}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Bilgilendirme Kuralları</Text>
                <TouchableOpacity onPress={closeModal} style={styles.closeBtn} hitSlop={8}>
                  <Ionicons name="close" size={20} color="#e6edf3" />
                </TouchableOpacity>
              </View>

              <Text style={styles.modalHint}>Bu liste sadece bilgilendirme amaçlıdır; sayacı otomatik değiştirmez.</Text>

              <ScrollView contentContainerStyle={{ paddingVertical: 8 }}>
                {info.length === 0 ? (
                  <Text style={styles.emptyText}>Henüz kural yok. Control panelinden ekleyebilirsin.</Text>
                ) : info.map(item => (
                  <View key={item.id} style={styles.ruleRow}>
                    <View style={{ flex: 1, paddingRight: 12 }}>
                      <Text style={styles.ruleText} numberOfLines={3}>{item.behavior}</Text>
                    </View>
                    <View style={[styles.ruleBadge, item.points >= 0 ? styles.rbGood : styles.rbBad]}>
                      <Text style={[styles.rulePts, item.points >= 0 ? styles.rpGood : styles.rpBad]}>
                        {item.points > 0 ? '+' : ''}{item.points}
                      </Text>
                    </View>
                  </View>
                ))}
              </ScrollView>
            </LinearGradient>
          </Animated.View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0b0f23' },

  topBar: {
    position: 'absolute', top: 20, left: 20, right: 20,
    flexDirection: 'row', justifyContent: 'space-between', zIndex: 2
  },
  pill: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    borderRadius: 999, paddingHorizontal: 16, paddingVertical: 12
  },
  exitBtn: { backgroundColor: '#ef4444' },
  exitText: { color: '#fff', fontWeight: '900', fontSize: 16 },

  infoBtn: { backgroundColor: '#0f1a3a', borderWidth: 1, borderColor: '#233463' },
  infoText: { color: '#a6c8ff', fontWeight: '900', fontSize: 16 },

  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  badge: { color: '#a6c8ff', letterSpacing: 3, marginBottom: 14, fontWeight: '900', fontSize: 18 },
  value: { fontSize: 160, fontWeight: '900' },            // kontrol ekranından belirgin büyük
  good: { color: '#22c55e' },
  bad: { color: '#ef4444' },

  state: {
    marginTop: 12, fontWeight: '900', fontSize: 22,
    paddingHorizontal: 18, paddingVertical: 10, borderRadius: 999, overflow: 'hidden'
  },
  moodMsg: { marginTop: 10, color: '#c6d2e3', textAlign: 'center', fontSize: 18, fontStyle: 'italic' },

  // Modal
  backdrop: {
    ...StyleSheet.absoluteFillObject, backgroundColor: '#000', opacity: 0.5
  },
  modalWrap: {
    ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center', padding: 28
  },
  modalCard: {
    width: '100%', maxWidth: 560, borderRadius: 22, overflow: 'hidden',
    shadowColor: '#000', shadowOpacity: 0.45, shadowRadius: 22, shadowOffset: { width: 0, height: 10 }, elevation: 12
  },
  modalInner: {
    borderWidth: 1, borderColor: '#1e2a4a', padding: 16, borderRadius: 22
  },
  modalHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8
  },
  modalTitle: { color: '#e6edf3', fontSize: 22, fontWeight: '900' },
  closeBtn: {
    backgroundColor: '#17223f', padding: 10, borderRadius: 12, borderWidth: 1, borderColor: '#233463'
  },
  modalHint: { color: '#8ea4c7', marginBottom: 12, fontSize: 16 },

  ruleRow: {
    flexDirection: 'row', alignItems: 'center',
    borderBottomWidth: 1, borderColor: '#1e2a4a', paddingVertical: 12, gap: 10
  },
  ruleText: { color: '#e6edf3', fontWeight: '800', fontSize: 18 },
  ruleBadge: { minWidth: 72, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, alignItems: 'center' },
  rbGood: { backgroundColor: '#193b2a' },
  rbBad: { backgroundColor: '#3b1a1a' },
  rulePts: { fontWeight: '900', fontSize: 20 },
  rpGood: { color: '#a7f3d0' },
  rpBad: { color: '#fecaca' },

  emptyText: { color: '#8ea4c7', textAlign: 'center', paddingVertical: 12, fontSize: 16 }
});
