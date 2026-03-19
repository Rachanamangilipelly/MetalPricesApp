import React, { useEffect, useRef } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  ActivityIndicator, Animated, Platform,
} from "react-native";

export default function MetalCard({ metalId, data, loading, error, onPress }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    if (!loading && (data || error)) {
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(slideAnim, { toValue: 0, duration: 400, useNativeDriver: true }),
      ]).start();
    }
  }, [loading, data, error]);

  const metalName = metalId.charAt(0).toUpperCase() + metalId.slice(1);

  if (loading) {
    return (
      <View style={[styles.card, styles.loadingCard]}>
        <View style={[styles.accentBar, { backgroundColor: "#2a2a2a" }]} />
        <View style={styles.loadingInner}>
          <Text style={styles.loadingName}>{metalName}</Text>
          <View style={styles.loadingRight}>
            <ActivityIndicator size="small" color="#F5C842" />
            <Text style={styles.loadingText}>Loading...</Text>
          </View>
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.card, styles.errorCard]}>
        <View style={[styles.accentBar, { backgroundColor: "#EF4444" }]} />
        <View style={styles.cardInner}>
          <Text style={styles.metalName}>{metalName}</Text>
          <Text style={styles.errorText}>⚠️ Failed to load</Text>
        </View>
      </View>
    );
  }

  if (!data) return null;

  const isPositive = data.changePercent >= 0;

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
      <TouchableOpacity
        onPress={() => onPress(data)}
        activeOpacity={0.85}
        style={styles.cardTouch}
      >
        <View style={styles.card}>
          <View style={[styles.accentBar, { backgroundColor: data.color }]} />
          <View style={styles.cardInner}>

            {/* Top row */}
            <View style={styles.topRow}>
              <View style={styles.leftCol}>
                <Text style={styles.icon}>{data.icon}</Text>
                <Text style={styles.metalName}>{data.name}</Text>
                <Text style={styles.purity}>{data.purity} · {data.symbol}</Text>
              </View>
              <View style={styles.rightCol}>
                <Text style={styles.price}>
                  {data.currency}{data.price.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </Text>
                <Text style={styles.perUnit}>per {data.unit}</Text>
                <View style={[styles.badge, { backgroundColor: isPositive ? "#0D2B1A" : "#2B0D0D" }]}>
                  <Text style={[styles.badgeText, { color: isPositive ? "#22C55E" : "#EF4444" }]}>
                    {isPositive ? "▲" : "▼"} {Math.abs(data.changePercent).toFixed(2)}%
                  </Text>
                </View>
              </View>
            </View>

            {/* Divider */}
            <View style={styles.divider} />

            {/* Bottom row */}
            <View style={styles.bottomRow}>
              <Text style={styles.timestamp}>🕐 {data.timestamp}</Text>
              <Text style={styles.tapHint}>Tap for details →</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cardTouch: {
    marginHorizontal: 16,
    marginVertical: 7,
  },
  card: {
    backgroundColor: "#141414",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#222",
    flexDirection: "row",
    overflow: "hidden",
    ...(Platform.OS === "web" && {
      cursor: "pointer",
      transition: "transform 0.15s, box-shadow 0.15s",
    }),
  },
  loadingCard: {
    marginHorizontal: 16,
    marginVertical: 7,
    backgroundColor: "#141414",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#222",
    flexDirection: "row",
    overflow: "hidden",
    minHeight: 88,
  },
  errorCard: {
    marginHorizontal: 16,
    marginVertical: 7,
    backgroundColor: "#141414",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#2B0D0D",
    flexDirection: "row",
    overflow: "hidden",
  },
  accentBar: {
    width: 4,
  },
  cardInner: {
    flex: 1,
    padding: 16,
  },
  loadingInner: {
    flex: 1,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  loadingName: {
    color: "#555",
    fontSize: 16,
    fontWeight: "600",
  },
  loadingRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  loadingText: {
    color: "#444",
    fontSize: 12,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  leftCol: {
    flex: 1,
  },
  rightCol: {
    alignItems: "flex-end",
  },
  icon: {
    fontSize: 24,
    marginBottom: 4,
  },
  metalName: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  purity: {
    color: "#555",
    fontSize: 11,
    marginTop: 2,
    letterSpacing: 0.5,
  },
  price: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  perUnit: {
    color: "#555",
    fontSize: 10,
    marginTop: 2,
    textAlign: "right",
  },
  badge: {
    marginTop: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  divider: {
    height: 1,
    backgroundColor: "#1E1E1E",
    marginVertical: 12,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  timestamp: {
    color: "#555",
    fontSize: 11,
  },
  tapHint: {
    color: "#F5C842",
    fontSize: 11,
    opacity: 0.6,
  },
  errorText: {
    color: "#EF4444",
    fontSize: 13,
    marginTop: 4,
  },
});
