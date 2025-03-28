import logo from './logo.svg';
import React, { useState } from "react";
import './App.css';
import ProductList from './ProductList';
import ShoppingCart from './ShoppingCart';

/*
function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}
*/

const App = () => {

  const [cart, setCart] = useState([]);


  const addToCart = (product) => {

    const existingProduct = cart.find((item) => item.id === product.id);

    if (existingProduct) {

      setCart(

        cart.map((item) =>

          item.id === product.id

            ? { ...item, quantity: item.quantity + 1 }

            : item

        )

      );

    } else {

      setCart([...cart, { ...product, quantity: 1 }]);

    }

  };


  const removeFromCart = (productId) => {

    setCart(cart.filter((item) => item.id !== productId));

  };


  const calculateTotal = () => {

    return cart.reduce((total, item) => total + item.price * item.quantity, 0);

  };


  return (

    <div className="App">

      <h1>Tienda Online</h1>

      <ProductList addToCart={addToCart} />

      <ShoppingCart

        cart={cart}

        removeFromCart={removeFromCart}

        total={calculateTotal()}

      />

    </div>

  );

};

export default App;
