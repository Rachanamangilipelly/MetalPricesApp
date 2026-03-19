import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  View, Text, ScrollView, StyleSheet, SafeAreaView,
  TouchableOpacity, Animated, RefreshControl, StatusBar, Platform,
} from "react-native";
import MetalCard from "../components/MetalCard";
import { fetchMetalPrice, METALS } from "../services/api";

export default function HomeScreen({ navigation }) {
  const [metalStates, setMetalStates] = useState(
    METALS.reduce((acc, id) => {
      acc[id] = { loading: true, data: null, error: null };
      return acc;
    }, {})
  );
  const [refreshing, setRefreshing] = useState(false);
  const headerOpacity = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(headerOpacity, { toValue: 1, duration: 600, useNativeDriver: true }).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.5, duration: 900, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 900, useNativeDriver: true }),
      ])
    ).start();
    loadAllMetals();
  }, []);

  const loadMetal = useCallback((id) => {
    setMetalStates((prev) => ({ ...prev, [id]: { loading: true, data: null, error: null } }));
    fetchMetalPrice(id)
      .then((data) => setMetalStates((prev) => ({ ...prev, [id]: { loading: false, data, error: null } })))
      .catch((err) => setMetalStates((prev) => ({ ...prev, [id]: { loading: false, data: null, error: err.message } })));
  }, []);

  const loadAllMetals = useCallback(() => { METALS.forEach((id) => loadMetal(id)); }, [loadMetal]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setMetalStates(METALS.reduce((acc, id) => { acc[id] = { loading: true, data: null, error: null }; return acc; }, {}));
    loadAllMetals();
    setTimeout(() => setRefreshing(false), 1600);
  }, [loadAllMetals]);

  const loadedCount = METALS.filter((id) => !metalStates[id].loading).length;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#F5C842" colors={["#F5C842"]} />}
      >
        {/* Header */}
        <Animated.View style={[styles.header, { opacity: headerOpacity }]}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.appTitle}>METALORE</Text>
              <Text style={styles.appSubtitle}>Precious Metals Tracker</Text>
            </View>
            <TouchableOpacity style={styles.refreshBtn} onPress={onRefresh}>
              <Text style={styles.refreshIcon}>↻</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.statusRow}>
            <Animated.View style={[styles.liveDot, { transform: [{ scale: pulseAnim }] }]} />
            <Text style={styles.liveText}>LIVE</Text>
            <Text style={styles.loadStatus}>· {loadedCount}/{METALS.length} loaded</Text>
          </View>

          <View style={styles.chipsRow}>
            {["GO", "SI", "PL", "PA"].map((chip) => (
              <View key={chip} style={styles.chip}>
                <Text style={styles.chipText}>{chip}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Market summary bar */}
        <View style={styles.summaryBar}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Gold</Text>
            <Text style={styles.summaryValue}>₹6,184</Text>
            <Text style={styles.summaryChange}>▲0.47%</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Silver</Text>
            <Text style={styles.summaryValue}>₹78.35</Text>
            <Text style={styles.summaryChange}>▲0.58%</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Platinum</Text>
            <Text style={styles.summaryValue}>₹2,748</Text>
            <Text style={styles.summaryChange}>▲0.67%</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Palladium</Text>
            <Text style={styles.summaryValue}>₹3,215</Text>
            <Text style={styles.summaryChange}>▲0.48%</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>TODAY'S PRICES</Text>

        {METALS.map((id) => (
          <MetalCard
            key={id}
            metalId={id}
            data={metalStates[id].data}
            loading={metalStates[id].loading}
            error={metalStates[id].error}
            onPress={(data) => navigation.navigate("Details", { metalData: data })}
          />
        ))}

        <Text style={styles.footer}>Pull down to refresh · Tap a metal for details</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0A0A0A" },
  scroll: { flex: 1, backgroundColor: "#0A0A0A" },
  container: {
    paddingBottom: 40,
    ...(Platform.OS === "web" && { maxWidth: 520, width: "100%", alignSelf: "center" }),
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#1A1A1A",
  },
  headerTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  appTitle: { color: "#F5C842", fontSize: 34, fontWeight: "900", letterSpacing: 8 },
  appSubtitle: { color: "#555", fontSize: 11, letterSpacing: 2, marginTop: 3 },
  refreshBtn: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: "#1A1A1A", justifyContent: "center", alignItems: "center",
    borderWidth: 1, borderColor: "#2A2A2A",
  },
  refreshIcon: { color: "#F5C842", fontSize: 22 },
  statusRow: { flexDirection: "row", alignItems: "center", marginTop: 18, gap: 6 },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#22C55E" },
  liveText: { color: "#22C55E", fontSize: 10, fontWeight: "800", letterSpacing: 2 },
  loadStatus: { color: "#444", fontSize: 10 },
  chipsRow: { flexDirection: "row", marginTop: 14, gap: 8 },
  chip: {
    backgroundColor: "#1A1A1A", borderWidth: 1, borderColor: "#2A2A2A",
    borderRadius: 6, paddingHorizontal: 12, paddingVertical: 5,
  },
  chipText: { color: "#555", fontSize: 10, fontWeight: "700", letterSpacing: 1 },
  summaryBar: {
    flexDirection: "row",
    backgroundColor: "#111",
    borderBottomWidth: 1,
    borderBottomColor: "#1A1A1A",
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  summaryItem: { flex: 1, alignItems: "center" },
  summaryDivider: { width: 1, backgroundColor: "#222" },
  summaryLabel: { color: "#555", fontSize: 9, letterSpacing: 0.5, marginBottom: 2 },
  summaryValue: { color: "#FFF", fontSize: 11, fontWeight: "700" },
  summaryChange: { color: "#22C55E", fontSize: 9, marginTop: 1 },
  sectionLabel: {
    color: "#333", fontSize: 10, fontWeight: "700",
    letterSpacing: 3, paddingHorizontal: 20, marginTop: 20, marginBottom: 8,
  },
  footer: { color: "#333", fontSize: 11, textAlign: "center", marginTop: 28 },
});
