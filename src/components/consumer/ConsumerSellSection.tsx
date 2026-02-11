import React, { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";
import type { Product } from "../../types/database.types";
import "../farmer/PurchaseSection.css"; // Reuse same styles

interface ConsumerSellSectionProps {
  userId: string;
}

const ConsumerSellSection: React.FC<ConsumerSellSectionProps> = ({
  userId,
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyProducts();
  }, [userId]);

  const fetchMyProducts = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (productId: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      const { error } = await supabase
        .from("products")
        .delete()
        .eq("id", productId);

      if (error) throw error;

      // Refresh list
      fetchMyProducts();
      alert("Product deleted successfully!");
    } catch (err: any) {
      alert("Error deleting product: " + err.message);
    }
  };

  if (loading) {
    return (
      <div className="section-container">
        <p>Loading your products...</p>
      </div>
    );
  }

  return (
    <div className="section-container">
      <div className="section-header">
        <h1>My Products</h1>
        <p>Manage your listed products</p>
      </div>

      {products.length === 0 ? (
        <div className="empty-state">
          <p>You haven't listed any products yet.</p>
          <p>Click the green "+" button to add your first product!</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <div
                className="product-image"
                style={{
                  backgroundImage: product.image_url
                    ? `url(${product.image_url})`
                    : "none",
                  backgroundColor: product.image_url
                    ? "transparent"
                    : "#e0e0e0",
                }}
              />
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
                <p className="product-status">Status: {product.status}</p>
                <div className="product-actions">
                  <button className="btn-edit">Edit</button>
                  <button
                    className="btn-delete"
                    onClick={() => deleteProduct(product.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ConsumerSellSection;
