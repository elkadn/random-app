import React, { useState, useEffect } from "react";
import { View, Text, Button } from "react-native";

export default function ResultScreen({ navigation, route }) {
  const [result, setResult] = useState("");
  const [secret, setSecret] = useState("");
  const [guess, setGuess] = useState("");

  useEffect(() => {
    // Récupérer les paramètres de manière sécurisée
    if (route.params) {
      const { secret: secretParam, guess: guessParam } = route.params;
      setSecret(secretParam || "");
      setGuess(guessParam || "");
      
      let output = "";

      if (secretParam && guessParam) {
        for (let i = 0; i < 4; i++) {
          if (guessParam[i] === secretParam[i]) {
            output += "+";
          } else if (secretParam.includes(guessParam[i])) {
            output += "-";
          } else {
            output += " ";
          }
        }
      }

      setResult(output);
    }
  }, [route.params]);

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