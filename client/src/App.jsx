import "./App.css";
import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const data = async () => {
    const response = await axios.get("http://localhost:4001/products");
    setProduct(response.data.data);
    setLoading(false);
  };

  const submit = async(id) => {
    await axios.delete(`http://localhost:4001/products/${id}`);
    data();
    setLoading(false);
  };

  useEffect(() => {
    data();
  }, []);

  return loading ? (
    "Loading..."
  ) : (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      {product.map((n) => (
        <div className="product-list" value={n.id}>
          <div className="product">
            <div className="product-preview">
              <img
                src={n.image}
                alt="some product"
                width="350"
                height="350"
              />
            </div>
            <div className="product-detail">
              <h1>Product name: {n.name}</h1>
              <h2>Product price: {n.price}</h2>
              <p>Product description: {n.description}</p>
            </div>

            <button className="delete-button" onClick={() => submit(n.id)}>x</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
