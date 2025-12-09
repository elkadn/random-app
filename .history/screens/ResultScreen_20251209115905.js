import React, { useState, useEffect } from "react";
import { View, Text, Button } from "react-native";

export default function ResultScreen({ navigation, route }) {
  const { secret, guess } = route.params || {};
  const [result, setResult] = useState("");

  useEffect(() => {
    let output = "";
    
    // Vérifier que secret et guess existent et sont des strings
    if (!secret || !guess || typeof secret !== 'string' || typeof guess !== 'string') {
      console.error("Données invalides:", { secret, guess });
      setResult("????");
      return;
    }
    
    // S'assurer que les strings ont la bonne longueur
    const secretStr = secret.toString().padStart(4, '0');
    const guessStr = guess.toString().padStart(4, '0');

    for (let i = 0; i < 4; i++) {
      if (guessStr[i] === secretStr[i]) {
        output += "+";
      } else if (secretStr.includes(guessStr[i])) {
        output += "-";
      } else {
        output += " ";
      }
    }

    setResult(output);
  }, [secret, guess]);

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>Résultat :</Text>
      
      <Text style={{ fontSize: 16, marginBottom: 5 }}>
        Secret: {secret || 'N/A'} | Votre guess: {guess || 'N/A'}
      </Text>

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