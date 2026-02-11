import React, { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";
import type { Product } from "../../types/database.types";
import "./PurchaseSection.css";

interface PurchaseSectionProps {
  userRole: "farmer" | "customer";
  userId: string;
  refreshTrigger?: number;
}

const PurchaseSection: React.FC<PurchaseSectionProps> = ({
  userRole,
  userId,
  refreshTrigger = 0,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [likedProducts, setLikedProducts] = useState<Set<string>>(new Set());
  const [cartItems, setCartItems] = useState<Set<string>>(new Set());
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Determine which products to show based on user role
  const oppositeRole = userRole === "farmer" ? "customer" : "farmer";

  // Fetch products from database
  useEffect(() => {
    fetchProducts();
  }, [refreshTrigger, oppositeRole]);

  // Fetch user's likes
  useEffect(() => {
    fetchLikes();
  }, [userId]);

  // Fetch user's cart
  useEffect(() => {
    fetchCart();
  }, [userId]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const query = supabase
        .from("products")
        .select("*")
        .eq("seller_role", oppositeRole)
        .eq("status", "active")
        .order("created_at", { ascending: false });

      const { data, error: fetchError } = await query;

      if (fetchError) throw fetchError;

      setProducts(data || []);
    } catch (err: any) {
      setError(err.message || "Failed to load products");
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchLikes = async () => {
    try {
      const { data } = await supabase
        .from("likes")
        .select("product_id")
        .eq("user_id", userId);

      if (data) {
        setLikedProducts(new Set(data.map((like) => like.product_id)));
      }
    } catch (err) {
      console.error("Error fetching likes:", err);
    }
  };

  const fetchCart = async () => {
    try {
      const { data } = await supabase
        .from("cart")
        .select("product_id")
        .eq("user_id", userId);

      if (data) {
        setCartItems(new Set(data.map((item) => item.product_id)));
      }
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  // Filter products based on search and category
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      searchQuery === "" ||
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.description &&
        product.description.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      categoryFilter === "all" || product.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  // Group products by category
  const seedsProducts = filteredProducts.filter((p) => p.category === "seeds");
  const cropsProducts = filteredProducts.filter((p) => p.category === "crops");
  const fertilizersProducts = filteredProducts.filter(
    (p) => p.category === "fertilizers",
  );
  const toolsProducts = filteredProducts.filter((p) => p.category === "tools");
  const othersProducts = filteredProducts.filter(
    (p) => p.category === "others",
  );

  // Toggle like
  const toggleLike = async (productId: string) => {
    const isLiked = likedProducts.has(productId);

    try {
      if (isLiked) {
        // Unlike
        await supabase
          .from("likes")
          .delete()
          .eq("user_id", userId)
          .eq("product_id", productId);

        setLikedProducts((prev) => {
          const newSet = new Set(prev);
          newSet.delete(productId);
          return newSet;
        });
      } else {
        // Like
        await supabase
          .from("likes")
          .insert({ user_id: userId, product_id: productId });

        setLikedProducts((prev) => new Set(prev).add(productId));
      }
    } catch (err) {
      console.error("Error toggling like:", err);
    }
  };

  // Add to cart
  const addToCart = async (productId: string) => {
    try {
      await supabase.from("cart").upsert(
        {
          user_id: userId,
          product_id: productId,
          quantity: 1,
        },
        {
          onConflict: "user_id,product_id",
        },
      );

      setCartItems((prev) => new Set(prev).add(productId));
    } catch (err) {
      console.error("Error adding to cart:", err);
    }
  };

  // Product Card Component
  const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
    const isLiked = likedProducts.has(product.id);
    const isInCart = cartItems.has(product.id);

    return (
      <div className="product-card">
        <div
          className="product-image"
          style={{
            backgroundImage: product.image_url
              ? `url(${product.image_url})`
              : "none",
            backgroundColor: product.image_url ? "transparent" : "#e0e0e0",
          }}
        >
          <button
            className={`like-button ${isLiked ? "liked" : ""}`}
            onClick={() => toggleLike(product.id)}
            aria-label="Like product"
          >
            {isLiked ? "❤️" : "🤍"}
          </button>
        </div>
        <div className="product-info">
          <h3 className="product-title">{product.title}</h3>
          <p className="product-description">
            {product.description || "No description"}
          </p>
          <p className="product-price">
            ₹{product.price.toLocaleString()} / {product.unit}
          </p>
          <p className="product-quantity">
            Available: {product.quantity} {product.unit}
          </p>
          <div className="product-actions">
            <button
              className={`btn-cart ${isInCart ? "added" : ""}`}
              onClick={() => addToCart(product.id)}
            >
              {isInCart ? "✓ Added" : "🛒 Add to Cart"}
            </button>
            <button className="btn-buy">Buy Now</button>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="purchase-section">
        <div className="loading-state">
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="purchase-section">
        <div className="error-state">
          <p>Error: {error}</p>
          <button onClick={fetchProducts} className="btn-retry">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="purchase-section">
      {/* Search & Filter Bar */}
      <div className="search-filter-bar">
        <div className="search-container">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="filter-container">
          <label htmlFor="category-filter">Category:</label>
          <select
            id="category-filter"
            className="category-filter"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">All Products</option>
            <option value="seeds">Seeds</option>
            <option value="crops">Crops</option>
            <option value="fertilizers">Fertilizers</option>
            <option value="tools">Tools</option>
            <option value="others">Others</option>
          </select>
        </div>
      </div>

      {/* Product Categories */}
      <div className="products-container">
        {/* Seeds Section */}
        {(categoryFilter === "all" || categoryFilter === "seeds") &&
          seedsProducts.length > 0 && (
            <div className="category-section">
              <h2 className="category-title">🌱 Seeds</h2>
              <div className="products-grid">
                {seedsProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}

        {/* Crops Section */}
        {(categoryFilter === "all" || categoryFilter === "crops") &&
          cropsProducts.length > 0 && (
            <div className="category-section">
              <h2 className="category-title">🌾 Crops</h2>
              <div className="products-grid">
                {cropsProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}

        {/* Fertilizers Section */}
        {(categoryFilter === "all" || categoryFilter === "fertilizers") &&
          fertilizersProducts.length > 0 && (
            <div className="category-section">
              <h2 className="category-title">🧪 Fertilizers</h2>
              <div className="products-grid">
                {fertilizersProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}

        {/* Tools Section */}
        {(categoryFilter === "all" || categoryFilter === "tools") &&
          toolsProducts.length > 0 && (
            <div className="category-section">
              <h2 className="category-title">🔧 Tools</h2>
              <div className="products-grid">
                {toolsProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}

        {/* Others Section */}
        {(categoryFilter === "all" || categoryFilter === "others") &&
          othersProducts.length > 0 && (
            <div className="category-section">
              <h2 className="category-title">📦 Others</h2>
              <div className="products-grid">
                {othersProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="no-results">
            <p>
              No products found.{" "}
              {userRole === "farmer" ? "Customers" : "Farmers"} haven't listed
              any products yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PurchaseSection;
