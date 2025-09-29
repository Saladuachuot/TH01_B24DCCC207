import React from "react";

function ProductItem({ product, addToCart }) {
  return (
    <div
      style={{
        border: "1px solid grey",
        margin: "10px 0",
        padding: "10px",
      }}
    >
      <h3>{product.name}</h3>
      <p>Giá: {product.price}đ</p>
      <button onClick={() => addToCart(product)}>Thêm vào giỏ</button>
    </div>
  );
}

export default ProductItem;
