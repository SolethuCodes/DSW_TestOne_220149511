import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../index.css";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div className="product-list">
      {products.map(product => (
        <div key={product.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
          <img src={product.image} alt={product.title} width="100" />
          <h3>{product.title}</h3>
          <p>${product.price}</p>
          <Link to={`/product/${product.id}`} className="btn-details">View Details</Link>
        </div>
      ))}
    </div>
  );
}

export default ProductList;