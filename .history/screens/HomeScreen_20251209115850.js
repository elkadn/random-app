import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";

export default function HomeScreen({ navigation }) {
  const [secret, setSecret] = useState("");
  const [input, setInput] = useState("");

  useEffect(() => {
    const random = Math.floor(1000 + Math.random() * 9000).toString();
    setSecret(random);
    console.log("Secret généré:", random); // Pour le débogage
  }, []);

  const handleCheck = () => {
    // Validation améliorée
    if (input.length !== 4) {
      Alert.alert("Erreur", "Veuillez entrer exactement 4 chiffres.");
      return;
    }
    
    if (!/^\d+$/.test(input)) {
      Alert.alert("Erreur", "Veuillez n'entrer que des chiffres.");
      return;
    }

    navigation.navigate("Results", {
      secret: secret,
      guess: input,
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
        onChangeText={(text) => {
          // N'autoriser que les chiffres
          const numericText = text.replace(/[^0-9]/g, '');
          setInput(numericText);
        }}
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
      <Text style={{ marginTop: 10, color: "gray" }}>
        {secret ? `(Secret: ${secret} - pour débogage)` : ""}
      </Text>
    </View>
  );
}