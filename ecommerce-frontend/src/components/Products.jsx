import React, { useEffect, useState } from "react";
import API from "./api";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h2>Products</h2>
      {products.map((p) => (
        <p key={p._id}>{p.name}</p>
      ))}
    </div>
  );
}

export default Products;
