import axios from 'axios';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const API_URL = "http://192.168.1.7:3001/register";

  const handleRegister = () => {
    if (!name || !email || !password) {
      Alert.alert("Προσοχή", "Παρακαλώ συμπληρώστε όλα τα πεδία.");
      return;
    }

    axios.post(API_URL, { name, email, password })
      .then(() => {
        Alert.alert("Επιτυχία!", "Ο λογαριασμός σας δημιουργήθηκε. Τώρα συνδεθείτε.");
        router.push("/login");
      })
      .catch(error => {
        Alert.alert("Σφάλμα", error.response?.data?.error || "Κάτι πήγε στραβά.");
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Δημιουργία Λογαριασμού</Text>
      
      <TextInput style={styles.input} placeholder="Όνομα" placeholderTextColor="#888" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#888" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Κωδικός" placeholderTextColor="#888" value={password} onChangeText={setPassword} secureTextEntry />

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>Εγγραφή</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/login")}>
        <Text style={styles.linkText}>Έχετε ήδη λογαριασμό; Σύνδεση</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 30, textAlign: 'center' },
  input: { backgroundColor: '#1e1e1e', color: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, borderWidth: 1, borderColor: '#333' },
  button: { backgroundColor: '#e91e63', padding: 18, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  linkText: { color: '#e91e63', textAlign: 'center', marginTop: 20 }
});