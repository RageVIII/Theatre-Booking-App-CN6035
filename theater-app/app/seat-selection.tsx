import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SeatSelection() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);

  // Δημιουργία 40 θέσεων για τη Σκηνή
  const seats = Array.from({ length: 40 }, (_, i) => i + 1);

  // Η σωστή IP σου έχει περαστεί εδώ
  const IP_ADDRESS = "192.168.1.7";
  const PORT = "3001";

  const toggleSeat = (seatId: number) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(id => id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleConfirmBooking = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const storedUserId = await AsyncStorage.getItem('userId');

      if (!token || !storedUserId) {
        Alert.alert("Απαιτείται Σύνδεση", "Παρακαλώ συνδεθείτε για να συνεχίσετε.", 
          [{ text: "Σύνδεση", onPress: () => router.push("/login") }]
        );
        return;
      }

      // Payload με μετατροπή των ID σε αριθμούς για τη Βάση Δεδομένων
      const bookingPayload = {
        userId: parseInt(storedUserId),
        showId: parseInt(params.showId as string), 
        showTimeId: parseInt(params.showtimeId as string)
      };

      axios.post(`http://${IP_ADDRESS}:${PORT}/reservations`, bookingPayload)
      .then(response => {
        Alert.alert(
          "Επιτυχία!",
          `Η κράτηση ολοκληρώθηκε.\nΤαινία: ${params.movieTitle}`,
          [{ text: "Μετάβαση στο Προφίλ", onPress: () => router.push("/profile") }]
        );
      })
      .catch(err => {
        console.error("Σφάλμα Axios:", err);
        Alert.alert("Σφάλμα", "Πρόβλημα κατά την αποστολή της κράτησης.");
      });

    } catch (e) {
      console.error(e);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ title: "Επιλογή Θέσεων", headerTintColor: '#e91e63', headerStyle: {backgroundColor: '#121212'} }} />
      
      <View style={styles.screenContainer}>
        <View style={styles.screenBar} />
        <Text style={styles.screenText}>ΟΘΟΝΗ</Text>
      </View>

      <FlatList
        data={seats}
        numColumns={8}
        keyExtractor={(item) => item.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[styles.seat, selectedSeats.includes(item) && styles.selectedSeat]}
            onPress={() => toggleSeat(item)}
          >
            <Text style={styles.seatText}>{item}</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.grid}
      />

      <View style={styles.footer}>
        <View style={{ flex: 1 }}>
          <Text style={styles.footerText}>Θέσεις: {selectedSeats.length}</Text>
          <Text style={styles.movieSubTitle} numberOfLines={1}>{params.movieTitle}</Text>
        </View>
        
        <TouchableOpacity 
          style={[styles.confirmButton, selectedSeats.length === 0 && styles.disabledButton]} 
          disabled={selectedSeats.length === 0}
          onPress={handleConfirmBooking}
        >
          <Text style={styles.confirmButtonText}>Κράτηση Τώρα</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  screenContainer: { alignItems: 'center', marginTop: 20, marginBottom: 40 },
  screenBar: { width: '80%', height: 5, backgroundColor: '#555', borderRadius: 5 },
  screenText: { color: '#888', marginTop: 10, fontSize: 12, letterSpacing: 5 },
  grid: { alignItems: 'center', paddingBottom: 100 },
  seat: { width: 35, height: 35, backgroundColor: '#333', margin: 5, borderRadius: 5, justifyContent: 'center', alignItems: 'center' },
  selectedSeat: { backgroundColor: '#e91e63' },
  seatText: { color: '#fff', fontSize: 10 },
  footer: { position: 'absolute', bottom: 0, width: '100%', backgroundColor: '#1e1e1e', padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderTopWidth: 1, borderTopColor: '#333' },
  footerText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  movieSubTitle: { color: '#888', fontSize: 12, marginTop: 4 },
  confirmButton: { backgroundColor: '#e91e63', paddingVertical: 12, paddingHorizontal: 25, borderRadius: 10 },
  disabledButton: { backgroundColor: '#555' },
  confirmButtonText: { color: '#fff', fontWeight: 'bold' }
});