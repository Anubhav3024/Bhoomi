import React, { useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import type {
  ProductInsert,
  UserRole,
  ProductCategory,
} from "../../types/database.types";
import "./AddProductModal.css";

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  userRole: UserRole;
  userId: string;
  onProductAdded?: () => void;
}

const AddProductModal: React.FC<AddProductModalProps> = ({
  isOpen,
  onClose,
  userRole,
  userId,
  onProductAdded,
}) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    unit: "kg",
    quantity: "",
    category: "seeds" as ProductCategory,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError("Image size must be less than 5MB");
        return;
      }

      // Validate file type
      if (!file.type.startsWith("image/")) {
        setError("Please select a valid image file");
        return;
      }

      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setError(null);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const uploadImage = async (
    file: File,
    productId: string,
  ): Promise<string> => {
    const fileExt = file.name.split(".").pop();
    const fileName = `${productId}.${fileExt}`;
    const filePath = `${userId}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("product-images")
      .upload(filePath, file, { upsert: true });

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from("product-images")
      .getPublicUrl(filePath);
    return data.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Validate form
      if (!formData.title || !formData.price || !formData.quantity) {
        throw new Error("Please fill in all required fields");
      }

      if (!imageFile) {
        throw new Error("Please select a product image");
      }

      // Generate product ID
      const productId = crypto.randomUUID();

      // Upload image first
      const imageUrl = await uploadImage(imageFile, productId);

      // Insert product to database
      const productData: ProductInsert = {
        id: productId,
        user_id: userId,
        seller_role: userRole,
        title: formData.title,
        description: formData.description || null,
        price: parseFloat(formData.price),
        unit: formData.unit,
        quantity: parseFloat(formData.quantity),
        category: formData.category,
        image_url: imageUrl,
        status: "active",
      };

      const { error: insertError } = await supabase
        .from("products")
        .insert(productData);

      if (insertError) throw insertError;

      // Success!
      alert("Product added successfully!");
      onProductAdded?.();
      handleClose();
    } catch (err: any) {
      setError(err.message || "Failed to add product");
      console.error("Error adding product:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      title: "",
      description: "",
      price: "",
      unit: "kg",
      quantity: "",
      category: "seeds",
    });
    setImageFile(null);
    setImagePreview(null);
    setError(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add New Product</h2>
          <button className="close-button" onClick={handleClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="product-form">
          {/* Image Upload */}
          <div className="form-group">
            <label htmlFor="image">Product Image *</label>
            <div className="image-upload-container">
              {imagePreview ? (
                <div className="image-preview">
                  <img src={imagePreview} alt="Preview" />
                  <button
                    type="button"
                    className="remove-image"
                    onClick={() => {
                      setImageFile(null);
                      setImagePreview(null);
                    }}
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <label htmlFor="image" className="image-upload-label">
                  <span className="upload-icon">📷</span>
                  <span>Click to upload image</span>
                  <span className="upload-hint">Max 5MB (JPG, PNG, WebP)</span>
                </label>
              )}
              <input
                type="file"
                id="image"
                accept="image/*"
                onChange={handleImageChange}
                style={{ display: "none" }}
              />
            </div>
          </div>

          {/* Product Name */}
          <div className="form-group">
            <label htmlFor="title">Product Name *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="e.g., Premium Wheat Seeds"
              maxLength={100}
              required
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Brief description of your product..."
              maxLength={500}
              rows={3}
            />
          </div>

          {/* Price and Unit */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="price">Price (₹) *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="0"
                min="1"
                step="0.01"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="unit">Unit *</label>
              <select
                id="unit"
                name="unit"
                value={formData.unit}
                onChange={handleInputChange}
              >
                <option value="kg">Per Kg</option>
                <option value="quintal">Per Quintal</option>
                <option value="piece">Per Piece</option>
                <option value="liter">Per Liter</option>
              </select>
            </div>
          </div>

          {/* Quantity and Category */}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="quantity">Quantity Available *</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="0"
                min="0"
                step="0.01"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
              >
                <option value="seeds">Seeds</option>
                <option value="crops">Crops</option>
                <option value="fertilizers">Fertilizers</option>
                <option value="tools">Tools</option>
                <option value="others">Others</option>
              </select>
            </div>
          </div>

          {/* Error Message */}
          {error && <div className="error-message">{error}</div>}

          {/* Submit Button */}
          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={handleClose}>
              Cancel
            </button>
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? "Adding Product..." : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProductModal;
