import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";

export default function HomeScreen({ navigation }) {
  const [secret, setSecret] = useState("");
  const [input, setInput] = useState("");
  const [attempts, setAttempts] = useState(0); // Compteur de tentatives

  // Générer un nombre aléatoire de 4 chiffres
  useEffect(() => {
    generateNewSecret();
  }, []);

  // Fonction pour générer un nouveau nombre secret
  const generateNewSecret = () => {
    const random = Math.floor(1000 + Math.random() * 9000).toString();
    setSecret(random);
    setAttempts(0); // Réinitialiser le compteur
    setInput(""); // Réinitialiser l'input
    console.log("Nouveau nombre secret généré :", random);
  };

  const handleCheck = () => {
    if (input.length !== 4) {
      Alert.alert("Erreur", "Veuillez entrer exactement 4 chiffres.");
      return;
    }

    if (!secret) {
      Alert.alert("Erreur", "Le nombre secret n'est pas encore généré.");
      return;
    }

    // Incrémenter le compteur de tentatives
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    console.log(`Tentative ${newAttempts} : ${input}`);

    navigation.navigate("Results", {
      secret: secret,
      guess: input,
      attempts: newAttempts,
      onGenerateNewSecret: generateNewSecret // Passer la fonction de génération
    });

    setInput("");
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>
        Tape un nombre de 4 chiffres :
      </Text>

      <TextInput
        value={input}
        onChangeText={setInput}
        keyboardType="numeric"
        maxLength={4}
        placeholder="Ex: 1234"
        style={{
          borderWidth: 1,
          padding: 10,
          borderRadius: 5,
          marginBottom: 20,
        }}
      />

      <Button title="Tester" onPress={handleCheck} />
      
      {/* Affichage du compteur de tentatives */}
      <Text style={{ marginTop: 20, fontSize: 16, textAlign: "center" }}>
        Tentatives: {attempts}
      </Text>
      
      {/* Bouton pour générer un nouveau nombre */}
      <View style={{ marginTop: 20 }}>
        <Button 
          title="Nouveau nombre secret" 
          onPress={generateNewSecret}
          color="gray"
        />
      </View>
      
      {/* Debug - afficher le secret (optionnel) */}
      <Text style={{ marginTop: 10, fontSize: 12, color: "gray", textAlign: "center" }}>
        Debug: {secret}
      </Text>
    </View>
  );
}