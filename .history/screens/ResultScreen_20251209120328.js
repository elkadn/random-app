import React, { useState, useEffect } from "react";
import { View, Text, Button } from "react-native";

export default function ResultScreen({ navigation, route }) {
  const [result, setResult] = useState("");
  
  // Récupérer directement les paramètres
  const secret = route.params?.secret || "";
  const guess = route.params?.guess || "";

  useEffect(() => {
    if (secret && guess) {
      let output = "";
      for (let i = 0; i < 4; i++) {
        if (guess[i] === secret[i]) {
          output += "+";
        } else if (secret.includes(guess[i])) {
          output += "-";
        } else {
          output += " ";
        }
      }
      setResult(output);
    }
  }, [secret, guess]);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>Résultat :</Text>
      <Text style={{ fontSize: 30, letterSpacing: 5 }}>{result}</Text>

      {result === "++++" ? (
        <Text style={{ fontSize: 22, color: "green", marginTop: 20 }}>
          🎉 Bravo ! Tu as trouvé : {secret}
        </Text>
      ) : (
        <Text style={{ marginTop: 20 }}>
          Continue ! Ce n'est pas encore correct.
        </Text>
      )}

      <Button
        title="Revenir"
        onPress={() => navigation.navigate("Home")}
      />
    </View>
  );
}