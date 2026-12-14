import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, SafeAreaView
} from 'react-native';

const people = [
  { name: 'Maya', age: 20, district: 'Rangamati', community: 'Chakma', emoji: '🌸', bio: 'Music, mountains & sunsets.' },
  { name: 'Rai', age: 21, district: 'Khagrachari', community: 'Marma', emoji: '🌙', bio: 'Finding beauty in little things.' },
  { name: 'Nila', age: 19, district: 'Bandarban', community: 'Tripura', emoji: '🦋', bio: 'Nature lover. Dream chaser.' },
];

export default function App() {
  const [tab, setTab] = useState('Discover');
  const [liked, setLiked] = useState([]);

  const like = (name) => {
    setLiked(old => old.includes(name) ? old : [...old, name]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>JUMORA ✦</Text>
          <Text style={styles.tagline}>Where Roots Meet New Vibes</Text>
        </View>
        <Text style={styles.bell}>♡</Text>
      </View>

      {tab === 'Discover' && (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.heading}>Find your vibe.</Text>
          <Text style={styles.sub}>Meet people from the hills 💜</Text>
          {people.map(person => (
            <View key={person.name} style={styles.card}>
              <View style={styles.avatar}>
                <Text style={styles.emoji}>{person.emoji}</Text>
              </View>
              <View style={styles.info}>
                <Text style={styles.name}>{person.name}, {person.age}</Text>
                <Text style={styles.detail}>📍 {person.district}</Text>
                <Text style={styles.detail}>{person.community}</Text>
                <Text style={styles.bio}>{person.bio}</Text>
                <TouchableOpacity
                  style={styles.likeButton}
                  onPress={() => like(person.name)}
                  accessibilityRole="button"
                  accessibilityLabel={`Like ${person.name}`}
                >
                  <Text style={styles.likeText}>
                    {liked.includes(person.name) ? '♥ Liked' : '♡ Like'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
          <Text style={styles.footer}>Made with 💜 in the hills</Text>
        </ScrollView>
      )}

      {tab === 'Likes' && (
        <View style={styles.center}>
          <Text style={styles.heading}>Your Likes 💜</Text>
          <Text style={styles.sub}>
            {liked.length ? liked.join(', ') : 'No likes yet. Explore Discover!'}
          </Text>
        </View>
      )}

      {tab === 'Chat' && (
        <View style={styles.center}>
          <Text style={styles.heading}>Messages</Text>
          <Text style={styles.sub}>Your conversations will appear here.</Text>
        </View>
      )}

      {tab === 'Profile' && (
        <View style={styles.center}>
          <Text style={styles.avatarBig}>🌺</Text>
          <Text style={styles.heading}>Your JUMORA Profile</Text>
          <Text style={styles.sub}>Your story starts here.</Text>
        </View>
      )}

      <View style={styles.nav}>
        {['Discover', 'Likes', 'Chat', 'Profile'].map(item => (
          <TouchableOpacity
            key={item}
            onPress={() => setTab(item)}
            style={styles.navItem}
            accessibilityRole="button"
            accessibilityState={{ selected: tab === item }}
          >
            <Text style={tab === item ? styles.active : styles.navText}>
              {item === 'Discover' ? '⌕' : item === 'Likes' ? '♡' : item === 'Chat' ? '✉' : '◉'}
            </Text>
            <Text style={tab === item ? styles.activeLabel : styles.navLabel}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, minHeight: '100vh', backgroundColor: '#100D1D' },
  header: {
    padding: 20, paddingTop: 15,
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', borderBottomWidth: 1,
    borderColor: '#302541'
  },
  logo: { color: '#D9B8FF', fontSize: 27, fontWeight: '900', letterSpacing: 2 },
  tagline: { color: '#A99AB8', fontSize: 11, marginTop: 4 },
  bell: { color: '#E8D5FF', fontSize: 30 },
  content: { padding: 18, paddingBottom: 30 },
  heading: { color: '#F5EDFF', fontSize: 27, fontWeight: 'bold' },
  sub: { color: '#B7A9C6', fontSize: 14, marginTop: 7, marginBottom: 20, textAlign: 'center' },
  card: {
    backgroundColor: '#211A30', borderRadius: 22,
    padding: 15, marginBottom: 16,
    borderWidth: 1, borderColor: '#49345E'
  },
  avatar: {
    height: 155, borderRadius: 17,
    backgroundColor: '#39294D',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 13
  },
  emoji: { fontSize: 75 },
  info: { paddingHorizontal: 3 },
  name: { color: '#F7EFFF', fontSize: 23, fontWeight: 'bold' },
  detail: { color: '#C8B6DA', marginTop: 5, fontSize: 13 },
  bio: { color: '#E2D5EF', marginTop: 12, fontSize: 14 },
  likeButton: {
    backgroundColor: '#9A65C9', padding: 13,
    borderRadius: 13, alignItems: 'center', marginTop: 15
  },
  likeText: { color: 'white', fontSize: 15, fontWeight: 'bold' },
  footer: { color: '#8D7B9E', textAlign: 'center', margin: 20 },
  nav: {
    flexDirection: 'row', justifyContent: 'space-around',
    paddingVertical: 12, backgroundColor: '#1B1527',
    borderTopWidth: 1, borderColor: '#392B49'
  },
  navItem: { alignItems: 'center', minWidth: 65 },
  navText: { color: '#A99BB8', fontSize: 23 },
  active: { color: '#D9B8FF', fontSize: 23 },
  navLabel: { color: '#A99BB8', fontSize: 11, marginTop: 3 },
  activeLabel: { color: '#D9B8FF', fontSize: 11, marginTop: 3 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 25 },
  avatarBig: { fontSize: 75, marginBottom: 15 }
});
