// =======================================================================
// CONFIGURABLE STORE SETTINGS & PLACEHOLDERS
// (All brand, policies, and credentials are intentionally configurable)
// =======================================================================

export const STORE_CONFIG = {
  // Brand Configuration (Placeholder values - update with your official brand assets)
  brandName: "L'ÉLIXIR BOURGOGNE",
  brandTagline: "Haute Parfumerie & Cosmétiques d'Exception",
  brandPlaceholderNotice: "Notice: Brand name, catalogue, prices and ingredients are configurable placeholders for development and customization.",
  
  // Editorial & Aesthetics
  theme: {
    burgundy: "#4A0E17",
    burgundyDark: "#2B050B",
    rose: "#C97A85",
    champagneGold: "#D4AF37",
    warmIvory: "#FAF7F2",
    charcoal: "#181414",
  },

  // E-commerce Configuration
  currency: {
    symbol: "$",
    code: "USD",
    rate: 1.0,
  },

  shipping: {
    freeShippingThreshold: 75.0, // Free delivery on orders over $75
    standardShippingFee: 8.50,
    expressShippingFee: 18.00,
    estimatedStandardDays: "3 - 5 business days",
    estimatedExpressDays: "1 - 2 business days",
  },

  tax: {
    standardRate: 0.0825, // 8.25% estimated sales tax
  },

  // Promo Codes for Demo Testing
  demoPromoCodes: [
    { code: "GOLDEN15", discountPercent: 15, description: "15% off your luxury order" },
    { code: "ROSEVIP", discountFixed: 20, description: "$20 off orders over $100", minSpend: 100 },
    { code: "FREESHIP", freeShipping: true, description: "Complimentary premium shipping" },
  ],

  // Store Concierge & Contact Placeholders
  contact: {
    conciergeEmail: "concierge@example-cosmetics-boutique.com",
    supportPhone: "+1 (800) 555-LUXE (Placeholder)",
    flagshipAddress: "750 Place Vendôme / 5th Avenue Suite, NY (Demo Atelier)",
    conciergeHours: "Monday – Saturday: 9:00 AM – 8:00 PM EST",
  },

  // Payment Gateway Configuration Boundaries
  payments: {
    stripeEnabled: false, // Set to true and supply NEXT_PUBLIC_STRIPE_KEY in production
    paypalEnabled: false, // Set to true and supply client id in production
    mockModeNotice: "Test Sandbox Mode: Payments are simulated through an explicit provider gateway boundary.",
  },

  // Administrative Default Credentials (for Demo Testing)
  adminDemo: {
    defaultEmail: "admin@luxurycosmetics.com",
    defaultPasswordHint: "admin123",
  },

  customerDemo: {
    defaultEmail: "client@maison.com",
    defaultPasswordHint: "client123",
  }
};
