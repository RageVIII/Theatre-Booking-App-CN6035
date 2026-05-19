import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Link, useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function HomeScreen() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  // --- ΡΥΘΜΙΣΕΙΣ ΣΥΝΔΕΣΗΣ ---
  const IP_ADDRESS = "192.168.1.7"; // Βάλε την IP του δικού σου υπολογιστή
  const PORT = "3001";
  const API_URL = `http://${IP_ADDRESS}:${PORT}/shows`;

  // Ανανέωση κάθε φορά που η οθόνη έρχεται στο προσκήνιο
  useFocusEffect(
    useCallback(() => {
      checkLoginStatus();
      fetchMovies();
    }, [])
  );

  const checkLoginStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      setIsLoggedIn(!!token);
    } catch (e) {
      console.error("Login status error:", e);
    }
  };

  const fetchMovies = () => {
    setLoading(true);
    axios.get(API_URL)
      .then(response => {
        setMovies(response.data);
        setFilteredMovies(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Server connection error:", error);
        setLoading(false);
      });
  };

  // Λειτουργία Αναζήτησης (Search)
  const handleSearch = (text: string) => {
    setSearchQuery(text);
    if (text.trim() === '') {
      setFilteredMovies(movies);
    } else {
      const filtered = movies.filter((movie: any) => 
        movie.title.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredMovies(filtered);
    }
  };

  const handleLogout = async () => {
    Alert.alert("Αποσύνδεση", "Θέλετε να αποσυνδεθείτε;", [
      { text: "Άκυρο", style: "cancel" },
      { 
        text: "Ναι", 
        onPress: async () => {
          await AsyncStorage.multiRemove(['userToken', 'userId']);
          setIsLoggedIn(false);
          Alert.alert("Επιτυχία", "Αποσυνδεθήκατε.");
        } 
      }
    ]);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#e91e63" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* 1. Header Area */}
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>🎬 TheatreApp</Text>
        
        <View style={styles.navButtons}>
          {isLoggedIn && (
            <TouchableOpacity 
              style={styles.profileBtn} 
              onPress={() => router.push("/profile")}
            >
              <Text style={styles.navBtnText}>👤 Προφίλ</Text>
            </TouchableOpacity>
          )}

          {isLoggedIn ? (
            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
              <Text style={styles.navBtnText}>Έξοδος</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.loginBtn} onPress={() => router.push("/login")}>
              <Text style={styles.loginBtnText}>Είσοδος</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* 2. Search Bar (Απαίτηση Εργασίας) */}
      <TextInput
        style={styles.searchBar}
        placeholder="Αναζήτηση παράστασης..."
        placeholderTextColor="#888"
        value={searchQuery}
        onChangeText={handleSearch}
      />
      
      {/* 3. Movie List */}
      <FlatList
        data={filteredMovies}
        keyExtractor={(item: any) => item.show_id.toString()}
        renderItem={({ item }) => (
          <Link 
            href={{
              pathname: "/movie-details",
              params: { 
                id: item.show_id,
                title: item.title, 
                description: item.description, 
                long_description: item.long_description,
                duration: item.duration, 
                rating: item.age_rating 
              }
            }} 
            asChild
          >
            <TouchableOpacity style={styles.card} activeOpacity={0.8}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDesc} numberOfLines={2}>{item.description}</Text>
              
              <View style={styles.cardFooter}>
                <Text style={styles.cardInfo}>⏳ {item.duration} λεπτά</Text>
                <Text style={styles.cardInfo}>🔞 {item.age_rating}</Text>
              </View>
            </TouchableOpacity>
          </Link>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>Δεν βρέθηκαν παραστάσεις.</Text>}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', paddingHorizontal: 20 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#121212' },
  
  headerRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginTop: 50, 
    marginBottom: 15 
  },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  navButtons: { flexDirection: 'row', alignItems: 'center' },

  loginBtn: { backgroundColor: '#1e1e1e', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20, borderWidth: 1, borderColor: '#e91e63' },
  loginBtnText: { color: '#e91e63', fontWeight: 'bold' },
  
  profileBtn: { backgroundColor: '#333', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20, marginRight: 8 },
  logoutBtn: { backgroundColor: '#1e1e1e', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20, borderWidth: 1, borderColor: '#444' },
  navBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },

  searchBar: {
    backgroundColor: '#1e1e1e',
    color: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#333',
    fontSize: 16
  },

  card: { 
    backgroundColor: '#1e1e1e', 
    padding: 20, 
    borderRadius: 15, 
    marginBottom: 15, 
    borderWidth: 1, 
    borderColor: '#333'
  },
  cardTitle: { fontSize: 22, fontWeight: 'bold', color: '#e91e63', marginBottom: 8 },
  cardDesc: { fontSize: 14, color: '#bbb', lineHeight: 20 },
  cardFooter: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginTop: 15, 
    borderTopWidth: 1, 
    borderTopColor: '#333', 
    paddingTop: 12 
  },
  cardInfo: { color: '#888', fontSize: 12, fontWeight: '600' },
  emptyText: { color: '#555', textAlign: 'center', marginTop: 30 }
});