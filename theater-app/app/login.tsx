import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // --- ΡΥΘΜΙΣΕΙΣ ΣΥΝΔΕΣΗΣ ---
  const IP_ADDRESS = "192.168.1.7"; 
  const API_URL = `http://${IP_ADDRESS}:3001/login`;

  const handleLogin = async () => {
    // 1. Βασικός έλεγχος πεδίων
    if (!email || !password) {
      Alert.alert("Σφάλμα", "Παρακαλώ συμπληρώστε email και κωδικό.");
      return;
    }

    setLoading(true);

    try {
      // 2. Αποστολή αιτήματος στον Server
      const response = await axios.post(API_URL, { email, password });

      if (response.data.token || response.data.message === "Επιτυχής σύνδεση!") {
        // 3. ΑΠΟΘΗΚΕΥΣΗ ΣΤΗ ΜΝΗΜΗ (AsyncStorage)
        
        // Αποθηκεύουμε το token σύνδεσης
        await AsyncStorage.setItem('userToken', 'isLoggedIn');
        
        // ΑΠΟΘΗΚΕΥΟΥΜΕ ΤΟ USER ID (Πολύ σημαντικό για το προφίλ και το ιστορικό)
        if (response.data.userId) {
            await AsyncStorage.setItem('userId', response.data.userId.toString());
        }
        
        console.log("Login Success: Το token και το userId αποθηκεύτηκαν.");

        Alert.alert("Καλώς ήρθατε!", "Η σύνδεση ολοκληρώθηκε με επιτυχία.");
        
        // 4. ΕΠΙΣΤΡΟΦΗ ΣΤΗΝ ΑΡΧΙΚΗ
        router.replace("/"); 
      }
    } catch (error: any) {
      console.error("Login Error:", error);
      const errorMsg = error.response?.data?.error || "Λάθος στοιχεία σύνδεσης.";
      Alert.alert("Αποτυχία Σύνδεσης", errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Είσοδος Χρήστη</Text>
        <Text style={styles.subtitle}>Συνδεθείτε για να κλείσετε τις θέσεις σας</Text>

        <TextInput 
          style={styles.input} 
          placeholder="Email" 
          placeholderTextColor="#888" 
          value={email} 
          onChangeText={setEmail} 
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <TextInput 
          style={styles.input} 
          placeholder="Κωδικός" 
          placeholderTextColor="#888" 
          value={password} 
          onChangeText={setPassword} 
          secureTextEntry 
        />

        <TouchableOpacity 
          style={[styles.button, loading && styles.buttonDisabled]} 
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Σύνδεση</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.link} 
          onPress={() => router.push("/register")}
        >
          <Text style={styles.linkText}>
            Δεν έχετε λογαριασμό; <Text style={{fontWeight: 'bold'}}>Εγγραφή</Text>
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.backLink} 
          onPress={() => router.push("/")}
        >
          <Text style={styles.backLinkText}>Επιστροφή στην Αρχική</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#121212', 
    justifyContent: 'center' 
  },
  formContainer: { 
    paddingHorizontal: 30 
  },
  title: { 
    fontSize: 32, 
    fontWeight: 'bold', 
    color: '#fff', 
    textAlign: 'center',
    marginBottom: 10 
  },
  subtitle: { 
    fontSize: 14, 
    color: '#888', 
    textAlign: 'center', 
    marginBottom: 40 
  },
  input: { 
    backgroundColor: '#1e1e1e', 
    color: '#fff', 
    padding: 18, 
    borderRadius: 12, 
    marginBottom: 15, 
    borderWidth: 1, 
    borderColor: '#333',
    fontSize: 16
  },
  button: { 
    backgroundColor: '#e91e63', 
    padding: 18, 
    borderRadius: 12, 
    alignItems: 'center', 
    marginTop: 10,
    shadowColor: "#e91e63",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5
  },
  buttonDisabled: {
    backgroundColor: '#555'
  },
  buttonText: { 
    color: '#fff', 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
  link: { 
    marginTop: 25, 
    alignItems: 'center' 
  },
  linkText: { 
    color: '#bbb', 
    fontSize: 14 
  },
  backLink: {
    marginTop: 20,
    alignItems: 'center'
  },
  backLinkText: {
    color: '#666',
    fontSize: 14,
    textDecorationLine: 'underline'
  }
});