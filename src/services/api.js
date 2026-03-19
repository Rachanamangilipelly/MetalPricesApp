const mockData = {
  gold: {
    id: "gold", name: "Gold", symbol: "XAU", purity: "24K",
    price: 6184.5, open: 6102.0, close: 6155.75, change: 28.75,
    changePercent: 0.47, high: 6210.0, low: 6095.0,
    unit: "gram", currency: "₹", color: "#F5C842", icon: "🥇",
  },
  silver: {
    id: "silver", name: "Silver", symbol: "XAG", purity: "999",
    price: 78.35, open: 76.5, close: 77.9, change: 0.45,
    changePercent: 0.58, high: 79.1, low: 76.2,
    unit: "gram", currency: "₹", color: "#C0C0C0", icon: "🥈",
  },
  platinum: {
    id: "platinum", name: "Platinum", symbol: "XPT", purity: "950",
    price: 2748.9, open: 2710.0, close: 2730.5, change: 18.4,
    changePercent: 0.67, high: 2765.0, low: 2700.0,
    unit: "gram", currency: "₹", color: "#E5E4E2", icon: "💎",
  },
  palladium: {
    id: "palladium", name: "Palladium", symbol: "XPD", purity: "999.5",
    price: 3215.6, open: 3180.0, close: 3200.25, change: 15.35,
    changePercent: 0.48, high: 3240.0, low: 3165.0,
    unit: "gram", currency: "₹", color: "#CEC8C3", icon: "⚡",
  },
};

const delays = { gold: 800, silver: 1200, platinum: 600, palladium: 1500 };

export const fetchMetalPrice = (metalId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const metal = mockData[metalId];
      if (!metal) { reject(new Error(`Unknown metal: ${metalId}`)); return; }
      const variation = (Math.random() - 0.5) * 10;
      const now = new Date();
      resolve({
        ...metal,
        price: parseFloat((metal.price + variation).toFixed(2)),
        timestamp: now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
        date: now.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }),
        time: now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }),
      });
    }, delays[metalId] || 1000);
  });
};

export const METALS = ["gold", "silver", "platinum", "palladium"];
