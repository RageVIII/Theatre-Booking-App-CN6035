import axios from 'axios';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function MovieDetails() {
  const params = useLocalSearchParams();
  const router = useRouter();
  
  const [showtimes, setShowtimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTime, setSelectedTime] = useState(null);

  // --- ΡΥΘΜΙΣΕΙΣ ΣΥΝΔΕΣΗΣ ---
  // Βεβαιώσου ότι η IP_ADDRESS αντιστοιχεί στην τρέχουσα IP του υπολογιστή σου
  const IP_ADDRESS = "192.168.1.7"; 
  const PORT = "3001";
  const API_URL = `http://${IP_ADDRESS}:${PORT}/showtimes?showId=${params.id}`;

  useEffect(() => {
    if (params.id) {
      fetchShowtimes();
    }
  }, [params.id]);

  const fetchShowtimes = () => {
    setLoading(true);
    axios.get(API_URL)
      .then(response => {
        setShowtimes(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Σφάλμα στην ανάκτηση ωρών:", error);
        setLoading(false);
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Ρύθμιση Header */}
      <Stack.Screen 
        options={{ 
          title: "Πληροφορίες Ταινίας", 
          headerTintColor: '#e91e63', 
          headerStyle: { backgroundColor: '#121212' },
          headerShadowVisible: false
        }} 
      />
      
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Poster Placeholder */}
        <View style={styles.posterPlaceholder}>
          <Text style={styles.emoji}>🎬</Text>
        </View>

        {/* Τίτλος Ταινίας */}
        <Text style={styles.title}>{params.title}</Text>
        
        {/* Badges: Διάρκεια & Καταλληλότητα */}
        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>⏳ {params.duration} λ.</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>🔞 {params.rating}</Text>
          </View>
        </View>

        {/* 1. ΣΥΝΟΨΗ (Σύντομη περιγραφή) */}
        <Text style={styles.sectionTitle}>Σύνοψη</Text>
        <Text style={styles.shortDescription}>{params.description}</Text>
        
        {/* 2. ΠΕΡΙΓΡΑΦΗ (Αναλυτική περιγραφή 5-6 γραμμών) */}
        <Text style={styles.sectionTitle}>Περιγραφή</Text>
        <Text style={styles.longDescription}>
          {params.long_description || "Η αναλυτική περιγραφή φορτώνεται..."}
        </Text>

        {/* 3. ΔΙΑΘΕΣΙΜΕΣ ΠΡΟΒΟΛΕΣ */}
        <Text style={styles.sectionTitle}>Διαθέσιμες Προβολές (Μάιος 2026)</Text>
        
        {loading ? (
          <ActivityIndicator size="large" color="#e91e63" style={{ marginVertical: 20 }} />
        ) : (
          <View style={styles.timeGrid}>
            {showtimes.length > 0 ? (
              showtimes.map((item: any) => {
                // Format Ημερομηνίας: ΗΗ/ΜΜ
                const dateStr = item.show_date ? item.show_date.toString().split('T')[0] : "";
                const dateParts = dateStr.split('-');
                const formattedDate = dateParts.length === 3 ? `${dateParts[2]}/${dateParts[1]}` : "??/??";
                
                // Format Ώρας: ΩΩ:ΛΛ
                const displayTime = item.show_time ? item.show_time.substring(0, 5) : "??:??";

                return (
                  <TouchableOpacity 
                    key={item.show_time_id}
                    style={[
                      styles.timeBadge, 
                      selectedTime === item.show_time_id && styles.selectedTimeBadge
                    ]}
                    onPress={() => setSelectedTime(item.show_time_id)}
                  >
                    <Text style={[
                      styles.dateLabel, 
                      selectedTime === item.show_time_id && { color: '#fff' }
                    ]}>
                      {formattedDate}
                    </Text>
                    <Text style={[
                      styles.timeText, 
                      selectedTime === item.show_time_id && styles.selectedTimeText
                    ]}>
                      {displayTime}
                    </Text>
                  </TouchableOpacity>
                );
              })
            ) : (
              <Text style={styles.emptyText}>Δεν βρέθηκαν προβολές.</Text>
            )}
          </View>
        )}

        {/* ΚΟΥΜΠΙ ΚΡΑΤΗΣΗΣ (Εμφανίζεται μόνο αν επιλεγεί ώρα) */}
        {selectedTime && (
          <TouchableOpacity 
            style={styles.bookButton}
            onPress={() => {
              router.push({
                pathname: "/seat-selection",
                params: { 
                  showId: params.id,       // Μεταφορά του ID της ταινίας
                  showtimeId: selectedTime, // Μεταφορά του ID της προβολής
                  movieTitle: params.title 
                }
              });
            }}
          >
            <Text style={styles.bookButtonText}>Συνέχεια στην Επιλογή Θέσης</Text>
          </TouchableOpacity>
        )}
        
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  content: { padding: 20 },
  posterPlaceholder: { 
    width: '100%', 
    height: 200, 
    backgroundColor: '#1e1e1e', 
    borderRadius: 20, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 20, 
    borderWidth: 1, 
    borderColor: '#333' 
  },
  emoji: { fontSize: 70 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 12 },
  badgeRow: { flexDirection: 'row', marginBottom: 20, gap: 10 },
  badge: { backgroundColor: '#333', paddingVertical: 6, paddingHorizontal: 14, borderRadius: 10 },
  badgeText: { color: '#e91e63', fontWeight: 'bold', fontSize: 13 },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#fff', 
    marginTop: 20, 
    marginBottom: 12, 
    borderLeftWidth: 4, 
    borderLeftColor: '#e91e63', 
    paddingLeft: 12 
  },
  shortDescription: { 
    fontSize: 15, 
    color: '#aaa', 
    fontStyle: 'italic', 
    lineHeight: 22, 
    marginBottom: 10 
  },
  longDescription: { 
    fontSize: 15, 
    color: '#ddd', 
    lineHeight: 24, 
    textAlign: 'justify', 
    marginBottom: 10 
  },
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  timeBadge: { 
    paddingVertical: 12, 
    borderRadius: 15, 
    borderWidth: 1, 
    borderColor: '#333', 
    backgroundColor: '#1e1e1e', 
    width: '30%', 
    alignItems: 'center' 
  },
  selectedTimeBadge: { backgroundColor: '#e91e63', borderColor: '#e91e63' },
  dateLabel: { color: '#777', fontSize: 11, fontWeight: 'bold', marginBottom: 3 },
  timeText: { color: '#fff', fontWeight: 'bold', fontSize: 17 },
  selectedTimeText: { color: '#fff' },
  emptyText: { color: '#666', fontStyle: 'italic' },
  bookButton: { 
    backgroundColor: '#e91e63', 
    padding: 18, 
    borderRadius: 15, 
    alignItems: 'center', 
    marginTop: 20, 
    elevation: 8,
    shadowColor: "#e91e63",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  bookButtonText: { color: '#fff', fontSize: 17, fontWeight: 'bold' }
});