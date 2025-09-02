// app/login.tsx
import { useEffect, useRef, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, Keyboard, ActivityIndicator, Animated
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { validateCode } from '../src/utils/codeValidator';
import { setSession } from '../src/store/roleStore';

export default function Login() {
  const [code, setCode] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // micro-animasyon (card scale-in)
  const scale = useRef(new Animated.Value(0.94)).current;
  useEffect(() => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 6, tension: 90 }).start();
  }, []);

  const onSubmit = async () => {
    Keyboard.dismiss();
    setErr(null);
    await Haptics.selectionAsync();

    const res = validateCode(code);
    if (!res.ok) {
      setErr(res.reason || 'Kod hatalı');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }
    setLoading(true);

    setSession({ role: res.role!, code: code.trim().toUpperCase() });

    setTimeout(async () => {
      setLoading(false);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace(res.role === 'control' ? '/(control)' : '/(display)');
    }, 250);
  };

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {/* full gradient background */}
      <LinearGradient
        colors={['#0b0f23', '#0a1350', '#0b0f23']}
        start={{ x: 0.1, y: 0.0 }}
        end={{ x: 0.9, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      {/* dekoratif katmanlar */}
      <View style={[styles.blob, { top: -140, right: -120 }]} />
      <View style={[styles.blob, { bottom: -160, left: -120 }]} />

      {/* içerik */}
      <View style={styles.center}>
        <Animated.View style={[styles.cardWrap, { transform: [{ scale }] }]}>
          <LinearGradient
            colors={['#0e1530d0', '#0b1228d0']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
          >
            {/* logo & başlık */}
            <View style={styles.head}>
              <View style={styles.logoCircle}>
                <Ionicons name="shield-checkmark" size={22} color="#a6c8ff" />
              </View>
              <Text style={styles.title}>Giriş</Text>
            </View>

            {/* input */}
            <View style={styles.inputWrap}>
              <Ionicons name="key-outline" size={18} color="#6f86a9" style={{ marginRight: 8 }} />
              <TextInput
                value={code}
                onChangeText={(t) => setCode(t.toUpperCase())}
                placeholder=""
                placeholderTextColor="#6f86a9"
                autoCapitalize="characters"
                autoCorrect={false}
                style={styles.input}
                returnKeyType="go"
                onSubmitEditing={onSubmit}
              />
              <TouchableOpacity onPress={() => setCode('')} style={styles.clearBtn} hitSlop={8}>
                {!!code && <Ionicons name="close" size={16} color="#6f86a9" />}
              </TouchableOpacity>
            </View>

            {/* error */}
            {!!err && <Text style={styles.error}>{err}</Text>}

            {/* button */}
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={onSubmit}
              style={[styles.btn, loading && { opacity: 0.7 }]}
              disabled={loading}
            >
              <LinearGradient
                colors={['#2c6efc', '#5c8bff']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.btnBg}
              >
                {loading ? (
                  <ActivityIndicator />
                ) : (
                  <View style={styles.btnRow}>
                    <Ionicons name="log-in-outline" size={18} color="#fff" />
                    <Text style={styles.btnText}>Giriş Yap</Text>
                  </View>
                )}
              </LinearGradient>
            </TouchableOpacity>

            {/* alt bilgi */}
            <Text style={styles.hint}>
              Yanlış kod? <Text style={styles.hintAccent}>Yöneticinizle iletişime geçin.</Text>
            </Text>
          </LinearGradient>
        </Animated.View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0b0f23' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },

  blob: {
    position: 'absolute',
    width: 340, height: 340,
    borderRadius: 999,
    backgroundColor: '#3652d5',
    opacity: 0.18,
    filter: 'blur(40px)' as any 
  },

  cardWrap: { width: '100%', maxWidth: 460 },
  card: {
    padding: 22,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#1e2a4a',
    backgroundColor: '#0e1530cc',
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8
  },

  head: { alignItems: 'flex-start', marginBottom: 12, gap: 6 },
  logoCircle: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: '#13204a',
    borderWidth: 1, borderColor: '#233463',
    alignItems: 'center', justifyContent: 'center', marginBottom: 4
  },
  title: { color: '#e8eef9', fontSize: 26, fontWeight: '900' },
  subtitle: { color: '#8ea4c7' },

  inputWrap: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0f1a3a',
    borderColor: '#233463',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 48
  },
  input: {
    flex: 1,
    color: '#e6edf3',
    fontSize: 16,
    letterSpacing: 0.5
  },
  clearBtn: {
    padding: 6,
    borderRadius: 8
  },

  error: { color: '#ff6b6b', marginTop: 10, fontWeight: '600' },

  btn: { marginTop: 16, borderRadius: 14, overflow: 'hidden' },
  btnBg: { paddingVertical: 14, alignItems: 'center', justifyContent: 'center' },
  btnRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  btnText: { color: '#fff', fontWeight: '800', fontSize: 16, letterSpacing: 0.3 },

  hint: { marginTop: 12, color: '#7e93b8', textAlign: 'center' },
  hintAccent: { color: '#a6c8ff', fontWeight: '700' }
});
