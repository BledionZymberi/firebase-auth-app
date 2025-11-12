import React, { useState, useEffect } from "react";
import { View, Text, Button, ActivityIndicator } from "react-native";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebaseConfig";
import LoginScreen from "./LoginScreen";
import SignUpScreen from "./SignUpScreen";

export default function App() {
  const [showLogin, setShowLogin] = useState(true);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("App mounted - setting up auth listener");
    
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log("Auth state changed - user:", user);
      console.log("User email:", user?.email);
      console.log("User displayName:", user?.displayName);
      console.log("User provider:", user?.providerData?.[0]?.providerId);
      
      setUser(user);
      setLoading(false);
    });

    return () => {
      console.log("Cleaning up auth listener");
      unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
        <Text>Duke u ngarkuar...</Text>
      </View>
    );
  }

  if (user) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 20 }}>
        <Text style={{ fontSize: 20, marginBottom: 20, textAlign: 'center' }}>
          Mirë se vini! {"\n"}
          {user.email || user.displayName || "Përdorues i kyçur"}
        </Text>
        <Text style={{ marginBottom: 10 }}>
          Provider: {user.providerData?.[0]?.providerId}
        </Text>
        <Button title="Dil" onPress={handleLogout} />
      </View>
    );
  }

  return showLogin ? (
    <LoginScreen onSwitch={() => setShowLogin(false)} />
  ) : (
    <SignUpScreen onSwitch={() => setShowLogin(true)} />
  );
}