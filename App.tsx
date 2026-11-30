 import { StatusBar } from 'expo-status-bar';
 import { useState } from "react";
import { View, Text, Button, TextInput, FlatList, StyleSheet } from 'react-native';
 type Tache = {
    id: number;
    titre: string;
    faite: boolean;
  };
  type CreateTacheProps = {
    tache: Tache;
  onChanger: (id: number) => void;
  onSupprimer: (id: number) => void;
};

function CarteTache({
  tache,
  onChanger,
  onSupprimer,
}: CarteTacheProps) {
  return (
    <View>
      <Text>{tache.titre}</Text>
      <Text>{tache.faite ? "Terminée" : "À faire"}</Text>

      <Button title="Changer" onPress={() => onChanger(tache.id)} />
      <Button title="Supprimer" onPress={() => onSupprimer(tache.id)} />
    </View>
  );
  }
export default function App() {
  const [saisie, setSaisie] = useState("");
  const [taches, setTaches] = useState<Tache[]>([
  { id: 1, titre: "Lire le cours", faite: false },
  { id: 2, titre: "Installer Expo", faite: true },
]);
const [message, setMessage] = useState("");
const restantes = taches.filter((t) => !t.faite).length;
const ajouter = () => {
  const titre = saisie.trim();

  if (titre.length === 0) {
    setMessage("Saisissez une tâche avant de valider.");
    return;
  }

  const nouvelleTache: Tache = {
    id: Date.now(),
    titre: titre,
    faite: false,
  };

  setTaches((avant) => [...avant, nouvelleTache]);
  setSaisie("");
  setMessage("Tâche ajoutée.");
};
const changer = (id: number) => {
  setTaches((avant) =>
    avant.map((t) =>
      t.id === id ? { ...t, faite: !t.faite } : t
    )
  );
};
const supprimer = (id: number) => {
  setTaches((avant) =>
    avant.filter((t) => t.id !== id)
  );
};
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>CampusTasks+</Text>
<Text>Tâches restantes : {restantes} / {taches.length}</Text>
<TextInput
  style={styles.input}
  placeholder="Nouvelle tâche"
  value={saisie}
  onChangeText={setSaisie}
/>
<Button title="Ajouter" onPress={ajouter} />
<Text>{message}</Text>
<FlatList
  data={taches}
  keyExtractor={(item) => item.id.toString()}
  renderItem={({ item }) => (
    <CarteTache
      tache={item}
      onChanger={changer}
      onSupprimer={supprimer}
    />
  )}
  ListEmptyComponent={<Text>Aucune tâche disponible.</Text>}
/>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
