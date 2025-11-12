import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { signInWithEmailAndPassword, GithubAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "./firebaseConfig";

export default function LoginScreen({ onSwitch }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [githubLoading, setGithubLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      return;
    }

    setLoading(true);
    
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log("Email login success:", userCredential.user);
    } catch (error) {
      console.error("Gabim në login:", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGitHubLogin = async () => {
    setGithubLoading(true);
    try {
      console.log("Starting GitHub login...");
      const provider = new GithubAuthProvider();
      provider.addScope('user:email');
      
    
      const result = await signInWithPopup(auth, provider);
      console.log("GitHub login success:", result.user);
      
    } catch (error) {
      console.error("Gabim në GitHub login:", error);
      console.error("Error code:", error.code);
      console.error("Error message:", error.message);
    } finally {
      setGithubLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kyçu</Text>
      
      <TextInput 
        placeholder="Email" 
        style={styles.input} 
        value={email} 
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        placeholder="Fjalëkalimi"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      
      <Button 
        title={loading ? "Duke u kyçur..." : "Kyçu me Email"} 
        onPress={handleLogin}
        disabled={loading}
      />
      
      <View style={{ height: 20 }} />
      
      <Text style={{ marginBottom: 10 }}>Ose vazhdo me:</Text>
      
      <Button 
        title={githubLoading ? "Duke u kyçur..." : "GitHub"} 
        onPress={handleGitHubLogin}
        disabled={githubLoading}
        color="#333"
      />
      
      <Text style={styles.link} onPress={onSwitch}>
        Nuk ke llogari? Regjistrohu
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    padding: 20,
    backgroundColor: '#fff'
  },
  input: { 
    borderWidth: 1, 
    borderColor: "#ccc", 
    padding: 10, 
    marginVertical: 5, 
    width: "80%", 
    borderRadius: 5 
  },
  title: { fontSize: 24, marginBottom: 10 },
  link: { color: "blue", marginTop: 10 },
});