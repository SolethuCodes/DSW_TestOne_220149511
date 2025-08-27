import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../index.css";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="product-detail">
      <img src={product.image} alt={product.title} width="200" />
      <div className="product-info">
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <h3>R{product.price}</h3>
      </div>
    </div>
  );
}

export default ProductDetail;
