import React from "react";
import "./AddProductButton.css";

interface AddProductButtonProps {
  onClick: () => void;
}

const AddProductButton: React.FC<AddProductButtonProps> = ({ onClick }) => {
  return (
    <button
      className="add-product-button"
      onClick={onClick}
      aria-label="Add Product"
      title="Add Product"
    >
      <span className="plus-icon">+</span>
    </button>
  );
};

export default AddProductButton;
