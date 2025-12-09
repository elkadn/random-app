import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button } from "react-native";

export default function HomeScreen({ navigation }) {
  const [secret, setSecret] = useState("");
  const [input, setInput] = useState("");

  // Générer un nombre aléatoire de 4 chiffres
  useEffect(() => {
    const random = Math.floor(1000 + Math.random() * 9000).toString();
    setSecret(random);
        console.log("Nombre secret généré :", random);

  }, []);

const handleCheck = () => {
  if (input.length !== 4) {
    alert("Veuillez entrer exactement 4 chiffres.");
    return;
  }

  // Vérifiez que le secret est bien défini
  if (!secret) {
    alert("Le nombre secret n'est pas encore généré. Veuillez réessayer.");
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
    </View>
  );
}
