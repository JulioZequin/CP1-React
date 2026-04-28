import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export function LoginScreen() {
  const { login } = useAuth();
  const { colors } = useTheme();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      setError('Preencha todos os campos.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await login(username.trim(), password.trim());
    } catch {
      setError('Usuário ou senha inválidos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.flex, { backgroundColor: colors.background }]}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.logoArea}>
          <Text style={styles.logo}>✅</Text>
          <Text style={[styles.appName, { color: colors.primary }]}>CP1- React</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Organize suas tarefas com eficiência
          </Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>USUÁRIO</Text>
          <TextInput
            value={username}
            onChangeText={setUsername}
            placeholder="Digite seu usuário"
            placeholderTextColor={colors.textSecondary}
            autoCapitalize="none"
            style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
          />

          <Text style={[styles.label, { color: colors.textSecondary, marginTop: 12 }]}>SENHA</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Digite sua senha"
            placeholderTextColor={colors.textSecondary}
            secureTextEntry
            style={[styles.input, { backgroundColor: colors.background, color: colors.text, borderColor: colors.border }]}
          />

          {error ? (
            <View style={[styles.errorBox, { backgroundColor: '#FEE2E2' }]}>
              <Text style={styles.errorText}>⚠️ {error}</Text>
            </View>
          ) : null}

          <TouchableOpacity
            onPress={handleLogin}
            disabled={loading}
            style={[styles.button, { backgroundColor: colors.primary }]}
            activeOpacity={0.85}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Entrar</Text>
            )}
          </TouchableOpacity>

          <Text style={[styles.hint, { color: colors.textSecondary }]}>
            Dica: admin/123 ou user/123
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  logoArea: { alignItems: 'center', marginBottom: 32 },
  logo: { fontSize: 64, marginBottom: 12 },
  appName: { fontSize: 36, fontWeight: '800', letterSpacing: -1 },
  subtitle: { fontSize: 15, marginTop: 6 },
  card: { borderRadius: 20, padding: 24, borderWidth: 1.5 },
  label: { fontSize: 12, fontWeight: '700', letterSpacing: 0.8, marginBottom: 6 },
  input: {
    borderWidth: 1.5, borderRadius: 12,
    paddingHorizontal: 16, paddingVertical: 13,
    fontSize: 15,
  },
  errorBox: { padding: 12, borderRadius: 10, marginTop: 12 },
  errorText: { color: '#DC2626', fontSize: 14, fontWeight: '500' },
  button: {
    marginTop: 20, borderRadius: 14,
    paddingVertical: 15, alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  hint: { textAlign: 'center', marginTop: 14, fontSize: 13 },
});