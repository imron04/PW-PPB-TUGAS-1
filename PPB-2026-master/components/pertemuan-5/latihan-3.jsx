import { useMemo, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CartSummary, ProductCard } from "./components/cart-ui";
import { CategoriesBadge } from "./components/categories";
import { SearchBar } from "./components/form";
import productsData from "./const/list-products.json";
import { styles } from "./style-app";

export default function Latihan3() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState({});

  const categories = useMemo(() => {
    const rawCategories = productsData.map((p) => p.category);
    return ["All", ...new Set(rawCategories)];
  }, []);

  const updateCart = (productName, delta) => {
    setCart((prevCart) => {
      const currentQty = prevCart[productName] || 0;
      const newQty = currentQty + delta;

      if (newQty <= 0) {
        const { [productName]: _, ...rest } = prevCart;
        return rest;
      }

      return { ...prevCart, [productName]: newQty };
    });
  };

  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      const matchSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [search, selectedCategory]);

  const { totalItems, totalPrice } = useMemo(() => {
    return productsData.reduce(
      (acc, product) => {
        const qty = cart[product.name] || 0;
        acc.totalItems += qty;
        acc.totalPrice += qty * product.price;
        return acc;
      },
      { totalItems: 0, totalPrice: 0 },
    );
  }, [cart]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          style={styles.scrollView}
        >
          <Text style={styles.mainTitle}>Product Catalog</Text>

          <SearchBar value={search} setValue={setSearch} />

          <CategoriesBadge
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />

          <View style={styles.productsSection}>
            <Text style={styles.sectionTitle}>
              Products ({filteredProducts.length})
            </Text>

            {filteredProducts.map((product, index) => (
              <ProductCard
                key={index}
                value={product}
                quantity={cart[product.name] || 0}
                onIncrement={() => updateCart(product.name, 1)}
                onDecrement={() => updateCart(product.name, -1)}
              />
            ))}

            {filteredProducts.length === 0 && (
              <Text
                style={{ textAlign: "center", marginTop: 20, color: "gray" }}
              >
                No products found.
              </Text>
            )}
          </View>
        </ScrollView>

        {totalItems > 0 && (
          <CartSummary
            totalItems={totalItems}
            totalPrice={totalPrice}
            onCheckout={() => alert("Proceed to Checkout!")}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
