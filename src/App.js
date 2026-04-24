import React from 'react';
import './App.css';

// This is where our product data is stored
const products = [
  { 
    id: 1, 
    name: 'Samsung Galaxy S23', 
    price: '250,000', 
    img: 'https://images.unsplash.com/photo-1678911820864-e2c567c655d7?q=80&w=200&auto=format&fit=crop' 
  },
  { 
    id: 2, 
    name: 'Apple iPhone 15', 
    price: '320,000', 
    img: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=200&auto=format&fit=crop' 
  },
  { 
    id: 3, 
    name: 'Sony Headphones', 
    price: '45,000', 
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=200&auto=format&fit=crop' 
  },
  { 
    id: 4, 
    name: 'Smart Watch', 
    price: '12,500', 
    img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=200&auto=format&fit=crop' 
  },
];

function App() {
  return (
    <div className="App">
      {/* Header section with Logo, Search and Cart */}
      <header className="navbar">
        <h1 className="logo">LankaCart</h1>
        <div className="search-bar">
          <input type="text" placeholder="Search for products..." />
        </div>
        <div className="cart-icon">🛒 Cart (0)</div>
      </header>

      {/* Main section to display products */}
      <main className="product-container">
        {products.map(item => (
          <div key={item.id} className="product-card">
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p className="price">Rs. {item.price}</p>
            <button 
              className="add-btn" 
              onClick={() => alert(item.name + ' added to cart!')}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </main>
    </div>
  );
}

export default App;
