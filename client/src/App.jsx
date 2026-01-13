import { useEffect } from "react";
import "./App.css";
import axios from "axios";
import { useState } from "react";

function App() {
  const [product, setProduct] = useState([]);
  async function getData() {
    let response = await axios.get(`http://localhost:4001/products`);
    console.log(response);

    setProduct(response.data.data);
  }
   
  async function deleteData(id) {
  await axios.delete(`http://localhost:4001/products/${id}`)
  getData();
    
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      <div className="product-list">
        {product.map((item) => (
          <div className="product" key={item.id}>
            <div className="product-preview">
              <img src={item.image} alt={item.name} width="350" height="350" />
            </div>
            <div className="product-detail">
              <h1>Product name: {item.name}</h1>
              <h2>Product price: {item.price} Baht</h2>
              <p>Product description: {item.desctiption}</p>
            </div>

            <button className="delete-button" onClick={()=>{deleteData(item.id)}}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
