import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  const { user, logout } = useAuth();
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.primary, borderBottomColor: colors.border }]}>
      <View style={styles.left}>
        <Text style={styles.title}>{title}</Text>
        {user && (
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user.name}</Text>
            <View style={[styles.badge, { backgroundColor: user.role === 'admin' ? '#F59E0B' : '#10B981' }]}>
              <Text style={styles.badgeText}>{user.role}</Text>
            </View>
          </View>
        )}
      </View>
      <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
        <Text style={styles.logoutText}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: 48,
  },
  left: { flex: 1 },
  title: { color: '#fff', fontSize: 20, fontWeight: '700' },
  userInfo: { flexDirection: 'row', alignItems: 'center', marginTop: 2, gap: 8 },
  userName: { color: 'rgba(255,255,255,0.85)', fontSize: 13 },
  badge: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '600', textTransform: 'uppercase' },
  logoutBtn: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  logoutText: { color: '#fff', fontWeight: '600', fontSize: 14 },
});
