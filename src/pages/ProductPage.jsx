import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import PlantCard from "../components/PlantCard";
import "../styles/ProductPage.css";

const products = [
  { id: 1, name: "Snake Plant", price: 250, img: "/plants/snake.jpg", category: "Indoor" },
  { id: 2, name: "Aloe Vera", price: 200, img: "/plants/aloe.jpg", category: "Medicinal" },
  { id: 3, name: "Peace Lily", price: 300, img: "/plants/peace.jpg", category: "Indoor" },
  { id: 4, name: "Money Plant", price: 150, img: "/plants/money.jpg", category: "Climbers" },
  { id: 5, name: "Bamboo Palm", price: 400, img: "/plants/bamboo.jpg", category: "Indoor" },
  { id: 6, name: "Tulsi", price: 100, img: "/plants/tulsi.jpg", category: "Medicinal" },
];

const ProductPage = () => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-container">
      {products.map((plant) => (
        <PlantCard key={plant.id} plant={plant} addToCart={addToCart} />
      ))}
    </div>
  );
};

export default ProductPage;
