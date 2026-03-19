import React, { useRef, useEffect } from "react";
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView,
  Animated, TouchableOpacity, StatusBar, Platform,
} from "react-native";

function StatRow({ label, value, highlight, color }) {
  return (
    <View style={[styles.statRow, highlight && styles.statRowHighlight]}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, color && { color }]}>{value}</Text>
    </View>
  );
}

function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionCard}>{children}</View>
    </View>
  );
}

export default function DetailsScreen({ route, navigation }) {
  const { metalData: data } = route.params;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const priceScale = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
      Animated.spring(priceScale, { toValue: 1, friction: 5, useNativeDriver: true }),
    ]).start();
  }, []);

  const isPositive = data.changePercent >= 0;
  const changeColor = isPositive ? "#22C55E" : "#EF4444";
  const rangePercent = ((data.price - data.low) / (data.high - data.low)) * 100;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{data.name} Details</Text>
        <View style={styles.symBadge}>
          <Text style={styles.symText}>{data.symbol}</Text>
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero block */}
        <Animated.View style={[styles.heroBlock, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <View style={[styles.heroAccent, { backgroundColor: data.color }]} />
          <View style={styles.heroInner}>
            <View style={styles.heroTop}>
              <Text style={styles.heroIcon}>{data.icon}</Text>
              <View style={styles.purityBadge}>
                <Text style={styles.purityText}>{data.purity}</Text>
              </View>
            </View>
            <Animated.Text style={[styles.heroPrice, { transform: [{ scale: priceScale }] }]}>
              {data.currency}{data.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </Animated.Text>
            <Text style={styles.heroUnit}>per {data.unit}</Text>
            <View style={styles.changeRow}>
              <View style={[styles.changeBadge, { backgroundColor: isPositive ? "#0D2B1A" : "#2B0D0D" }]}>
                <Text style={[styles.changeText, { color: changeColor }]}>
                  {isPositive ? "▲" : "▼"} {data.currency}{Math.abs(data.change).toFixed(2)} ({Math.abs(data.changePercent).toFixed(2)}%)
                </Text>
              </View>
              <Text style={styles.changeLabel}>vs previous close</Text>
            </View>
          </View>
        </Animated.View>

        {/* Day range */}
        <Animated.View style={[styles.rangeBlock, { opacity: fadeAnim }]}>
          <View style={styles.rangeLabels}>
            <View>
              <Text style={styles.rangeLabelSmall}>DAY LOW</Text>
              <Text style={styles.rangeLabelVal}>{data.currency}{data.low.toLocaleString("en-IN")}</Text>
            </View>
            <Text style={styles.rangeMid}>Day Range</Text>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.rangeLabelSmall}>DAY HIGH</Text>
              <Text style={styles.rangeLabelVal}>{data.currency}{data.high.toLocaleString("en-IN")}</Text>
            </View>
          </View>
          <View style={styles.rangeTrack}>
            <View style={[styles.rangeFill, { width: `${Math.min(rangePercent, 100)}%`, backgroundColor: data.color }]} />
          </View>
        </Animated.View>

        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          <Section title="PRICE DETAILS">
            <StatRow label="Current Price" value={`${data.currency}${data.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`} highlight color="#F5C842" />
            <StatRow label="Previous Open" value={`${data.currency}${data.open.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`} />
            <StatRow label="Previous Close" value={`${data.currency}${data.close.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`} />
            <StatRow label="Day's Change" value={`${isPositive ? "+" : ""}${data.currency}${data.change.toFixed(2)}`} color={changeColor} />
            <StatRow label="Change %" value={`${isPositive ? "+" : ""}${data.changePercent.toFixed(2)}%`} color={changeColor} />
          </Section>

          <Section title="DAY'S RANGE">
            <StatRow label="Day High" value={`${data.currency}${data.high.toLocaleString("en-IN")}`} color="#22C55E" />
            <StatRow label="Day Low" value={`${data.currency}${data.low.toLocaleString("en-IN")}`} color="#EF4444" />
          </Section>

          <Section title="METAL INFO">
            <StatRow label="Metal" value={data.name} />
            <StatRow label="Symbol" value={data.symbol} />
            <StatRow label="Purity" value={data.purity} />
            <StatRow label="Unit" value={`Per ${data.unit}`} />
            <StatRow label="Currency" value="Indian Rupee (₹)" />
          </Section>

          <Section title="TIMESTAMP">
            <StatRow label="Date" value={data.date} />
            <StatRow label="Time" value={data.time} />
            <StatRow label="Last Updated" value={data.timestamp} />
          </Section>
        </Animated.View>

        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            ⚠️ Prices are indicative and for informational purposes only.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0A0A0A" },
  scroll: { flex: 1 },
  container: {
    paddingBottom: 40,
    ...(Platform.OS === "web" && { maxWidth: 520, width: "100%", alignSelf: "center" }),
  },
  header: {
    flexDirection: "row", alignItems: "center",
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 1, borderBottomColor: "#1A1A1A",
    backgroundColor: "#0A0A0A",
  },
  backBtn: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: "#1A1A1A", justifyContent: "center",
    alignItems: "center", marginRight: 12,
    borderWidth: 1, borderColor: "#2A2A2A",
  },
  backIcon: { color: "#FFF", fontSize: 18 },
  headerTitle: { flex: 1, color: "#FFF", fontSize: 17, fontWeight: "700" },
  symBadge: {
    backgroundColor: "#1A1A1A", borderRadius: 8,
    paddingHorizontal: 10, paddingVertical: 4,
    borderWidth: 1, borderColor: "#2A2A2A",
  },
  symText: { color: "#888", fontSize: 10, fontWeight: "700", letterSpacing: 1 },
  heroBlock: {
    margin: 16, backgroundColor: "#141414",
    borderRadius: 20, overflow: "hidden",
    borderWidth: 1, borderColor: "#222",
  },
  heroAccent: { height: 4 },
  heroInner: { padding: 20 },
  heroTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  heroIcon: { fontSize: 34 },
  purityBadge: { backgroundColor: "#222", borderRadius: 8, paddingHorizontal: 12, paddingVertical: 5 },
  purityText: { color: "#888", fontSize: 11, fontWeight: "700", letterSpacing: 1 },
  heroPrice: { color: "#FFF", fontSize: 40, fontWeight: "900", letterSpacing: -1 },
  heroUnit: { color: "#555", fontSize: 12, marginTop: 2 },
  changeRow: { flexDirection: "row", alignItems: "center", marginTop: 14, gap: 10, flexWrap: "wrap" },
  changeBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  changeText: { fontSize: 13, fontWeight: "700" },
  changeLabel: { color: "#444", fontSize: 11 },
  rangeBlock: {
    marginHorizontal: 16, marginBottom: 8,
    backgroundColor: "#141414", borderRadius: 16,
    padding: 16, borderWidth: 1, borderColor: "#222",
  },
  rangeLabels: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  rangeLabelSmall: { color: "#444", fontSize: 9, letterSpacing: 1.5, fontWeight: "700" },
  rangeLabelVal: { color: "#FFF", fontSize: 13, fontWeight: "700", marginTop: 2 },
  rangeMid: { color: "#333", fontSize: 10, letterSpacing: 1 },
  rangeTrack: { height: 4, backgroundColor: "#222", borderRadius: 2 },
  rangeFill: { height: "100%", borderRadius: 2 },
  section: { marginHorizontal: 16, marginTop: 16 },
  sectionTitle: { color: "#333", fontSize: 10, fontWeight: "700", letterSpacing: 3, marginBottom: 8 },
  sectionCard: { backgroundColor: "#141414", borderRadius: 16, borderWidth: 1, borderColor: "#222", overflow: "hidden" },
  statRow: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    paddingHorizontal: 16, paddingVertical: 13,
    borderBottomWidth: 1, borderBottomColor: "#1A1A1A",
  },
  statRowHighlight: { backgroundColor: "#1A1500" },
  statLabel: { color: "#666", fontSize: 13 },
  statValue: { color: "#FFF", fontSize: 13, fontWeight: "600" },
  disclaimer: {
    marginHorizontal: 16, marginTop: 24, padding: 12,
    backgroundColor: "#1A1500", borderRadius: 10,
    borderWidth: 1, borderColor: "#2A2200",
  },
  disclaimerText: { color: "#666", fontSize: 11, textAlign: "center" },
});
