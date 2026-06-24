import React, { useEffect, useState } from 'react';
import './product-card.css';
export const ProductsPaginationPage = () => {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 10; //limit
  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=200')
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  const totalPages = Math.ceil(products.length / itemPerPage);
  const startIndex = (currentPage - 1) * itemPerPage; // skipping
  const currentProducts = products.slice(startIndex, startIndex + itemPerPage);

  const CardProduct = ({ title, image }) => {
    return (
      <div className="product-card">
        <img className="product-image" src={image} alt={title} />
        <span>{title}</span>
      </div>
    );
  };
  return (
    <div>
      Pagination Page
      <br />
      <br />
      <br />
      <div className="product-container">
        {currentProducts.map((p) => (
          <CardProduct key={p.id} image={p.thumbnail} title={p.title} />
        ))}
      </div>
      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          Prev
        </button>
        {[...Array(totalPages)].map((_, n) => (
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(n + 1)}
            key={n}
          >
            {n + 1}
          </button>
        ))}

        <button onClick={() => setCurrentPage((prev) => prev + 1)}>Next</button>
      </div>
    </div>
  );
};
