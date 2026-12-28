"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, ProductVariant, CartItem, Order, CustomerUser, Address, CookiePreferences } from "@/types";
import { PRODUCTS, CATEGORIES } from "@/data/mockData";
import { STORE_CONFIG } from "@/data/config";

interface ToastNotification {
  id: string;
  title: string;
  description: string;
  type: "success" | "info" | "warning";
}

interface StoreContextType {
  // Cart
  cart: CartItem[];
  addToCart: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  shippingFee: number;
  discountAmount: number;
  taxAmount: number;
  totalAmount: number;
  appliedPromo: string | null;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
  freeShippingProgress: number;

  // Wishlist
  wishlist: Product[];
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;

  // Quick View & Modals
  quickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;

  // Auth & Account
  currentUser: CustomerUser | null;
  login: (email: string, password?: string, asAdmin?: boolean) => boolean;
  register: (name: string, email: string, password?: string) => boolean;
  logout: () => void;
  updateSavedAddresses: (addresses: Address[]) => void;

  // Orders
  orders: Order[];
  createOrder: (orderPayload: Partial<Order>) => Order;
  updateOrderStatus: (orderId: string, status: Order["orderStatus"]) => void;

  // Products (supports admin in-memory product edits)
  productsList: Product[];
  updateProductStock: (productId: string, variantId: string, newStock: number) => void;
  addProduct: (product: Product) => void;

  // Cookies
  cookiePrefs: CookiePreferences;
  saveCookiePrefs: (prefs: Partial<CookiePreferences>) => void;

  // Toasts
  toasts: ToastNotification[];
  addToast: (title: string, description: string, type?: "success" | "info" | "warning") => void;
  removeToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  // Products state (allows Admin dashboard inventory updates)
  const [productsList, setProductsList] = useState<Product[]>(PRODUCTS);

  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [discountFixed, setDiscountFixed] = useState<number>(0);
  const [promoFreeShipping, setPromoFreeShipping] = useState<boolean>(false);

  // Wishlist state
  const [wishlist, setWishlist] = useState<Product[]>([]);

  // Modals & Drawers
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  // User state
  const [currentUser, setCurrentUser] = useState<CustomerUser | null>(null);

  // Orders
  const [orders, setOrders] = useState<Order[]>([]);

  // Cookie Preferences
  const [cookiePrefs, setCookiePrefs] = useState<CookiePreferences>({
    essential: true,
    analytics: false,
    marketing: false,
    customization: false,
    hasConsented: false,
  });

  // Load from LocalStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("luxury_cosmetics_cart");
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem("luxury_cosmetics_wishlist");
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

      const savedUser = localStorage.getItem("luxury_cosmetics_user");
      if (savedUser) setCurrentUser(JSON.parse(savedUser));

      const savedOrders = localStorage.getItem("luxury_cosmetics_orders");
      if (savedOrders) setOrders(JSON.parse(savedOrders));

      const savedCookies = localStorage.getItem("luxury_cosmetics_cookies");
      if (savedCookies) setCookiePrefs(JSON.parse(savedCookies));
    } catch {
      // In SSR or restricted storage environments
    }
  }, []);

  // Save Cart to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem("luxury_cosmetics_cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  // Save Wishlist to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem("luxury_cosmetics_wishlist", JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  // Save Orders
  useEffect(() => {
    try {
      localStorage.setItem("luxury_cosmetics_orders", JSON.stringify(orders));
    } catch {}
  }, [orders]);

  // Save User
  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem("luxury_cosmetics_user", JSON.stringify(currentUser));
      } else {
        localStorage.removeItem("luxury_cosmetics_user");
      }
    } catch {}
  }, [currentUser]);

  // Toast Helper
  const addToast = (title: string, description: string, type: "success" | "info" | "warning" = "success") => {
    const id = Date.now().toString() + Math.random().toString().slice(2, 6);
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart operations
  const addToCart = (product: Product, variant: ProductVariant, quantity: number = 1) => {
    const itemId = `${product.id}-${variant.id}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        return prev.map((item) =>
          item.id === itemId
            ? { ...item, quantity: Math.min(item.quantity + quantity, variant.stockCount || 99) }
            : item
        );
      }
      return [...prev, { id: itemId, product, selectedVariant: variant, quantity }];
    });
    addToast(
      "Added to Vanity Bag",
      `${product.name} (${variant.name}) × ${quantity}`,
      "success"
    );
    setIsCartDrawerOpen(true);
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
    addToast("Item Removed", "Removed from your shopping bag", "info");
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromo(null);
    setDiscountPercent(0);
    setDiscountFixed(0);
  };

  // Wishlist operations
  const toggleWishlist = (product: Product) => {
    const exists = wishlist.some((item) => item.id === product.id);
    if (exists) {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
      addToast("Removed from Wishlist", `${product.name} removed from your saved items.`, "info");
    } else {
      setWishlist((prev) => [...prev, product]);
      addToast("Saved to Wishlist", `${product.name} has been added to your vanity desires.`, "success");
    }
  };

  const isInWishlist = (productId: string) => {
    return wishlist.some((item) => item.id === productId);
  };

  // Quick view
  const openQuickView = (product: Product) => setQuickViewProduct(product);
  const closeQuickView = () => setQuickViewProduct(null);

  // Cart Totals Calculation
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = cart.reduce((sum, item) => {
    const itemPrice = item.product.basePrice + (item.selectedVariant.priceDelta || 0);
    return sum + itemPrice * item.quantity;
  }, 0);

  const discountAmount =
    discountPercent > 0
      ? (subtotal * discountPercent) / 100
      : Math.min(discountFixed, subtotal);

  const freeShippingThreshold = STORE_CONFIG.shipping.freeShippingThreshold;
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const shippingFee =
    cart.length === 0
      ? 0
      : subtotal >= freeShippingThreshold || promoFreeShipping
      ? 0
      : STORE_CONFIG.shipping.standardShippingFee;

  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = taxableAmount * STORE_CONFIG.tax.standardRate;
  const totalAmount = Math.max(0, subtotal - discountAmount + shippingFee + taxAmount);

  // Promo code validation
  const applyPromoCode = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    const match = STORE_CONFIG.demoPromoCodes.find((p) => p.code === cleanCode);

    if (!match) {
      return { success: false, message: "Invalid promotional code. Try GOLDEN15 or FREESHIP for demo." };
    }

    if (match.minSpend && subtotal < match.minSpend) {
      return {
        success: false,
        message: `Requires a minimum spend of $${match.minSpend.toFixed(2)}.`,
      };
    }

    setAppliedPromo(cleanCode);
    if (match.discountPercent) setDiscountPercent(match.discountPercent);
    if (match.discountFixed) setDiscountFixed(match.discountFixed);
    if (match.freeShipping) setPromoFreeShipping(true);

    addToast("Promotion Applied", match.description, "success");
    return { success: true, message: match.description };
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    setDiscountPercent(0);
    setDiscountFixed(0);
    setPromoFreeShipping(false);
    addToast("Promotion Removed", "Code has been cleared.", "info");
  };

  // Auth simulation
  const login = (email: string, password?: string, asAdmin: boolean = false) => {
    const isAdmin =
      asAdmin ||
      email.toLowerCase() === STORE_CONFIG.adminDemo.defaultEmail.toLowerCase();

    const user: CustomerUser = {
      id: "usr-" + Date.now(),
      name: isAdmin ? "Directrice de Boutique (Admin)" : "Madame Laurent",
      email: email || "client@maison.com",
      role: isAdmin ? "admin" : "customer",
      savedAddresses: [
        {
          id: "addr-1",
          fullName: "Madame Laurent",
          addressLine1: "740 Park Avenue",
          addressLine2: "Apt 12B",
          city: "New York",
          state: "NY",
          postalCode: "10021",
          country: "United States",
          phone: "+1 (212) 555-0199",
          isDefault: true,
        },
      ],
      createdAt: new Date().toISOString(),
    };

    setCurrentUser(user);
    addToast(
      isAdmin ? "Admin Access Granted" : "Welcome Back",
      `Logged in as ${user.email}`,
      "success"
    );
    return true;
  };

  const register = (name: string, email: string) => {
    const user: CustomerUser = {
      id: "usr-" + Date.now(),
      name: name || "Chère Cliente",
      email,
      role: "customer",
      savedAddresses: [],
      createdAt: new Date().toISOString(),
    };
    setCurrentUser(user);
    addToast("Welcome to L'Élixir", "Your bespoke account has been initialized.", "success");
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    addToast("Signed Out", "You have securely logged out.", "info");
  };

  const updateSavedAddresses = (addresses: Address[]) => {
    if (!currentUser) return;
    const updated = { ...currentUser, savedAddresses: addresses };
    setCurrentUser(updated);
    addToast("Address Book Updated", "Your addresses have been saved.", "success");
  };

  // Order creation
  const createOrder = (orderPayload: Partial<Order>): Order => {
    const orderNumber = "ELX-" + Math.floor(100000 + Math.random() * 900000);
    const newOrder: Order = {
      id: "ord-" + Date.now(),
      orderNumber,
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      customerName: orderPayload.customerName || currentUser?.name || "Client Invité",
      customerEmail: orderPayload.customerEmail || currentUser?.email || "guest@example.com",
      shippingAddress: orderPayload.shippingAddress || {
        fullName: "Madame Laurent",
        addressLine1: "740 Park Avenue",
        city: "New York",
        state: "NY",
        postalCode: "10021",
        country: "United States",
        phone: "+1 212 555 0199",
      },
      billingAddress: orderPayload.billingAddress || orderPayload.shippingAddress || {
        fullName: "Madame Laurent",
        addressLine1: "740 Park Avenue",
        city: "New York",
        state: "NY",
        postalCode: "10021",
        country: "United States",
        phone: "+1 212 555 0199",
      },
      items: orderPayload.items || cart.map((c) => ({
        productId: c.product.id,
        productName: c.product.name,
        variantId: c.selectedVariant.id,
        variantName: c.selectedVariant.name,
        price: c.product.basePrice + (c.selectedVariant.priceDelta || 0),
        quantity: c.quantity,
        image: c.selectedVariant.swatchImageUrl || c.product.featuredImage,
      })),
      subtotal: orderPayload.subtotal ?? subtotal,
      shippingFee: orderPayload.shippingFee ?? shippingFee,
      discountAmount: orderPayload.discountAmount ?? discountAmount,
      taxAmount: orderPayload.taxAmount ?? taxAmount,
      totalAmount: orderPayload.totalAmount ?? totalAmount,
      paymentMethod: orderPayload.paymentMethod || "card_boundary",
      paymentStatus: "authorized_mock",
      orderStatus: "Processing",
      trackingNumber: "TRK" + Math.floor(10000000 + Math.random() * 90000000),
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order["orderStatus"]) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, orderStatus: status } : o))
    );
    addToast("Order Status Updated", `Order ${orderId} is now ${status}.`, "info");
  };

  // Product inventory admin operations
  const updateProductStock = (productId: string, variantId: string, newStock: number) => {
    setProductsList((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        return {
          ...p,
          variants: p.variants.map((v) =>
            v.id === variantId
              ? { ...v, stockCount: newStock, inStock: newStock > 0 }
              : v
          ),
        };
      })
    );
    addToast("Inventory Saved", `Stock updated to ${newStock}`, "success");
  };

  const addProduct = (product: Product) => {
    setProductsList((prev) => [product, ...prev]);
    addToast("Product Created", `${product.name} added to catalog`, "success");
  };

  // Cookie preferences
  const saveCookiePrefs = (prefs: Partial<CookiePreferences>) => {
    const updated = { ...cookiePrefs, ...prefs, hasConsented: true };
    setCookiePrefs(updated);
    try {
      localStorage.setItem("luxury_cosmetics_cookies", JSON.stringify(updated));
    } catch {}
    addToast("Privacy Saved", "Your cookie preferences have been recorded.", "info");
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        subtotal,
        shippingFee,
        discountAmount,
        taxAmount,
        totalAmount,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
        freeShippingProgress,
        wishlist,
        toggleWishlist,
        isInWishlist,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        isSearchOpen,
        setIsSearchOpen,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        currentUser,
        login,
        register,
        logout,
        updateSavedAddresses,
        orders,
        createOrder,
        updateOrderStatus,
        productsList,
        updateProductStock,
        addProduct,
        cookiePrefs,
        saveCookiePrefs,
        toasts,
        addToast,
        removeToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within a StoreProvider");
  return ctx;
}
