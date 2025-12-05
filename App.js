import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
  SafeAreaView,
} from "react-native";

const Tab = createBottomTabNavigator();

// ------- HOME / OVERVIEW -------

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Smart City Wellbeing</Text>
      <Text style={styles.subtitle}>
        Track your waste, health, and rewards in one place.
      </Text>

      <View style={styles.cardRow}>
        <DashboardCard label="Today’s Waste Score" value="82 / 100" />
        <DashboardCard label="Steps" value="5,240" />
      </View>

      <View style={styles.cardRow}>
        <DashboardCard label="Mood" value="🙂 Good" />
        <DashboardCard label="Reward Balance" value="₹120" />
      </View>

      <View style={styles.tipBox}>
        <Text style={styles.tipTitle}>Smart Tip</Text>
        <Text style={styles.tipText}>
          Separate organic waste today to earn extra green points.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const DashboardCard = ({ label, value }) => (
  <View style={styles.card}>
    <Text style={styles.cardLabel}>{label}</Text>
    <Text style={styles.cardValue}>{value}</Text>
  </View>
);

// ------- WASTE SCREEN -------

const WasteScreen = () => {
  const [item, setItem] = useState("");
  const [category, setCategory] = useState("");
  const [entries, setEntries] = useState([]);

  const addEntry = () => {
    if (!item || !category) return;
    setEntries((prev) => [
      ...prev,
      { id: Date.now().toString(), item, category },
    ]);
    setItem("");
    setCategory("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Waste Sorting</Text>
      <Text style={styles.subtitle}>
        Log what you throw away to improve your waste score.
      </Text>

      <TextInput
        placeholder="Item name (e.g. Plastic bottle)"
        style={styles.input}
        value={item}
        onChangeText={setItem}
      />

      <TextInput
        placeholder="Category (Recyclable / Organic / Other)"
        style={styles.input}
        value={category}
        onChangeText={setCategory}
      />

      <TouchableOpacity style={styles.primaryButton} onPress={addEntry}>
        <Text style={styles.primaryButtonText}>Add Waste Entry</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Today’s Items</Text>
      <FlatList
        data={entries}
        keyExtractor={(e) => e.id}
        renderItem={({ item: e }) => (
          <View style={styles.listItem}>
            <Text style={styles.listItemTitle}>{e.item}</Text>
            <Text style={styles.listItemTag}>{e.category}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No items logged yet.</Text>
        }
      />
    </SafeAreaView>
  );
};

// ------- WELLBEING SCREEN -------

const WellbeingScreen = () => {
  const [steps, setSteps] = useState("");
  const [sleep, setSleep] = useState("");
  const [mood, setMood] = useState("");
  const [logs, setLogs] = useState([]);

  const addLog = () => {
    if (!steps && !sleep && !mood) return;
    setLogs((prev) => [
      ...prev,
      { id: Date.now().toString(), steps, sleep, mood },
    ]);
    setSteps("");
    setSleep("");
    setMood("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Health & Wellbeing</Text>
      <Text style={styles.subtitle}>
        Enter quick daily stats to get better recommendations.
      </Text>

      <TextInput
        placeholder="Steps today"
        keyboardType="numeric"
        style={styles.input}
        value={steps}
        onChangeText={setSteps}
      />
      <TextInput
        placeholder="Sleep hours"
        keyboardType="numeric"
        style={styles.input}
        value={sleep}
        onChangeText={setSleep}
      />
      <TextInput
        placeholder="Mood (e.g. Happy, Stressed)"
        style={styles.input}
        value={mood}
        onChangeText={setMood}
      />

      <TouchableOpacity style={styles.primaryButton} onPress={addLog}>
        <Text style={styles.primaryButtonText}>Save Today’s Log</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Recent Logs</Text>
      <FlatList
        data={logs}
        keyExtractor={(l) => l.id}
        renderItem={({ item: l }) => (
          <View style={styles.listItem}>
            <Text style={styles.listItemTitle}>
              Steps: {l.steps || "—"} | Sleep: {l.sleep || "—"}h
            </Text>
            <Text style={styles.listItemTag}>Mood: {l.mood || "—"}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No logs yet.</Text>
        }
      />
    </SafeAreaView>
  );
};

// ------- REWARDS SCREEN -------

// const RewardsScreen = () => {
//   const [balance, setBalance] = useState(120); // fake starting value
//   const [history, setHistory] = useState([
//     { id: "1", label: "Daily waste challenge", amount: 10 },
//     { id: "2", label: "Steps goal completed", amount: 20 },
//   ]);

//   const redeem = () => {
//     if (
