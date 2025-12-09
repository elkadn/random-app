import React, { useState, useEffect } from "react";
import { View, Text, Button, Alert } from "react-native";

export default function ResultScreen({ navigation, route }) {
  const [result, setResult] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Récupérer les paramètres
  const secret = route.params?.secret || "";
  const guess = route.params?.guess || "";
  const attempts = route.params?.attempts || 0;
  const onGenerateNewSecret = route.params?.onGenerateNewSecret;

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
      
      // Vérifier si c'est un succès
      if (output === "++++") {
        setIsSuccess(true);
      }
    }
  }, [secret, guess]);

  // Fonction pour générer un nouveau nombre
  const handleNewGame = () => {
    if (onGenerateNewSecret) {
      onGenerateNewSecret();
    }
    navigation.navigate("Home");
  };

  // Fonction pour continuer
  const handleContinue = () => {
    navigation.navigate("Home");
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>Résultat :</Text>
      
      {/* Affichage du résultat (+ -) */}
      <Text style={{ 
        fontSize: 40, 
        letterSpacing: 10, 
        textAlign: "center",
        marginVertical: 20 
      }}>
        {result}
      </Text>

      {/* Message de résultat */}
      {isSuccess ? (
        <View style={{ alignItems: "center" }}>
          <Text style={{ fontSize: 22, color: "green", marginBottom: 10 }}>
            🎉 Bravo !
          </Text>
          <Text style={{ fontSize: 18, marginBottom: 5 }}>
            Tu as trouvé : <Text style={{ fontWeight: "bold" }}>{secret}</Text>
          </Text>
          <Text style={{ fontSize: 16, color: "blue", marginBottom: 20 }}>
            Nombre de tentatives : <Text style={{ fontWeight: "bold" }}>{attempts}</Text>
          </Text>
          
          {/* Bouton pour générer un nouveau nombre */}
          <View style={{ marginBottom: 10, width: "100%" }}>
            <Button 
              title="Nouveau jeu" 
              onPress={handleNewGame}
              color="green"
            />
          </View>
        </View>
      ) : (
        <View style={{ alignItems: "center" }}>
          <Text style={{ fontSize: 18, marginBottom: 10 }}>
            Continue ! Ce n'est pas encore correct.
          </Text>
          <Text style={{ fontSize: 16, color: "orange", marginBottom: 20 }}>
            Tentative n°{attempts}
          </Text>
          
          {/* Bouton pour continuer */}
          <View style={{ width: "100%" }}>
            <Button 
              title="Nouvelle tentative" 
              onPress={handleContinue}
            />
          </View>
        </View>
      )}

      {/* Bouton de retour (optionnel) */}
      <View style={{ marginTop: 30 }}>
        <Button
          title="Retour à l'accueil"
          onPress={() => navigation.navigate("Home")}
          color="gray"
        />
      </View>
    </View>
  );
}