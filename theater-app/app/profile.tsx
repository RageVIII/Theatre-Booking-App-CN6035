import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Stack } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function ProfileScreen() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // ΡΥΘΜΙΣΕΙΣ ΣΥΝΔΕΣΗΣ
  const IP_ADDRESS = "192.168.1.7"; 
  const PORT = "3001";

  useEffect(() => {
    fetchMyReservations();
  }, []);

  const fetchMyReservations = async () => {
    try {
      setLoading(true);
      // Παίρνουμε το ID του συνδεδεμένου χρήστη
      const userId = await AsyncStorage.getItem('userId');
      
      if (!userId) {
        Alert.alert("Σφάλμα", "Δεν βρέθηκε αναγνωριστικό χρήστη. Παρακαλώ συνδεθείτε ξανά.");
        setLoading(false);
        return;
      }

      console.log("--> Ανάκτηση κρατήσεων για τον χρήστη:", userId);
      const response = await axios.get(`http://${IP_ADDRESS}:${PORT}/user/reservations/${userId}`);
      
      setReservations(response.data);
    } catch (error) {
      console.error("Σφάλμα Profile:", error);
      Alert.alert("Σφάλμα", "Αποτυχία σύνδεσης με τον διακομιστή.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = (id: number) => {
    Alert.alert("Ακύρωση", "Θέλετε να ακυρώσετε αυτή την κράτηση;", [
      { text: "Όχι", style: "cancel" },
      { 
        text: "Ναι, Ακύρωση", 
        style: 'destructive',
        onPress: () => {
          axios.delete(`http://${IP_ADDRESS}:${PORT}/reservations/${id}`)
            .then(() => {
              Alert.alert("Επιτυχία", "Η κράτηση διαγράφηκε.");
              fetchMyReservations(); // Ανανέωση της λίστας
            })
            .catch(err => console.error(err));
        } 
      }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen 
        options={{ 
          title: "Οι Κρατήσεις Μου", 
          headerTintColor: '#e91e63', 
          headerStyle: { backgroundColor: '#121212' } 
        }} 
      />
      
      <View style={styles.content}>
        <Text style={styles.header}>Ιστορικό Κρατήσεων</Text>
        
        {loading ? (
          <ActivityIndicator size="large" color="#e91e63" style={{marginTop: 50}} />
        ) : (
          <FlatList
            data={reservations}
            keyExtractor={(item: any) => item.reservation_id.toString()}
            renderItem={({ item }) => (
              <View style={styles.resCard}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.movieTitle}>{item.title}</Text>
                  <Text style={styles.dateTime}>
                    📅 {item.show_date.split('T')[0]}  |  🕒 {item.show_time.substring(0,5)}
                  </Text>
                </View>
                <TouchableOpacity onPress={() => handleCancelBooking(item.reservation_id)}>
                  <Text style={styles.cancelBtn}>Ακύρωση</Text>
                </TouchableOpacity>
              </View>
            )}
            ListEmptyComponent={
              <View style={styles.centerEmpty}>
                <Text style={styles.emptyText}>Δεν βρέθηκαν κρατήσεις.</Text>
                <Text style={styles.subEmpty}>Κάντε μια νέα κράτηση για να εμφανιστεί εδώ!</Text>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  content: { padding: 20, flex: 1 },
  header: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 20 },
  resCard: { 
    backgroundColor: '#1e1e1e', 
    padding: 20, 
    borderRadius: 15, 
    marginBottom: 15, 
    flexDirection: 'row', 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333'
  },
  movieTitle: { color: '#e91e63', fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  dateTime: { color: '#aaa', fontSize: 13 },
  cancelBtn: { color: '#ff4444', fontWeight: 'bold', fontSize: 14, marginLeft: 10 },
  centerEmpty: { marginTop: 100, alignItems: 'center' },
  emptyText: { color: '#888', fontSize: 16, fontWeight: 'bold' },
  subEmpty: { color: '#555', fontSize: 14, marginTop: 10, textAlign: 'center' }
});