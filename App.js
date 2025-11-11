import React, { useState } from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';


function ListeNoms({ noms }) {
  return (
    <FlatList
      data={noms}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item }) => (
        <Text style={styles.nom}>{item}</Text>
      )}
    />
  );
}


export default function App() {
  const [noms, setNoms] = useState([]); // état pour la liste
  const [compteur, setCompteur] = useState(1); // pour générer un nouveau nom

  // Fonction appelée quand on clique sur le bouton
  const ajouterNom = () => {
    const nouveauNom = `Nom ${compteur}`;
    setNoms([...noms, nouveauNom]); // ajoute à la liste
    setCompteur(compteur + 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Liste des Noms :</Text>
      <ListeNoms noms={noms} />  {/* utilisation des props */}
      <Button title="Ajouter un nom" onPress={ajouterNom} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titre: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  nom: {
    fontSize: 18,
    marginVertical: 5,
    color: '#333',
  },
});
