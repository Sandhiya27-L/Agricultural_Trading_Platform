import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
  }, []);

  const updateCart = (productId, newQty) => {
    const updatedCart = cartItems.map(item =>
      item.productId === productId
        ? { ...item, quantity: Math.max(newQty, 1) }
        : item
    );
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const removeItem = (productId) => {
    const updatedCart = cartItems.filter(item => item.productId !== productId);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  

  // Place order API
  const placeOrderAPI = async () => {
    const retailerId = parseInt(localStorage.getItem("retailerId"), 10);
    const token = localStorage.getItem("token");

    const order = {
      orderItems: cartItems.map(item => ({
        productId: item.productId,
        farmerId: item.farmer.id,
        quantity: item.quantity,
        price: item.price
      }))
    };

    try {
      await axios.post(
        `http://localhost:8080/orders/place/${retailerId}`,
        order,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      alert("Order placed successfully 🎉");
      localStorage.removeItem("cart");
      setCartItems([]);
      navigate("/retailer/orders");
    } catch (err) {
      console.error(err);
      alert("Order failed ❌");
    }
  };

  // Fake Razorpay payment
  const handlePayment = async () => {
  const scriptLoaded = document.querySelector("#razorpay-sdk");
  if (!scriptLoaded) {
    const script = document.createElement("script");
    script.id = "razorpay-sdk";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    document.body.appendChild(script);
    await new Promise(res => (script.onload = res));
  }

  const options = {
    key: "rzp_test_1DP5mmOlF5G5ag", // Razorpay public demo test key
    amount: totalPrice * 100,
    currency: "INR",
    name: "AgriMarket",
    description: "Order Payment",
    handler: function () {
      alert("Payment Successful ✅");
      placeOrderAPI();
    },
    modal: {
      ondismiss: function () {
        alert("Payment Cancelled ❌");
      }
    }
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};

  return (
    <div className="cart-container">
      <h2>Your Cart 🛒</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map(item => (
              <div className="cart-item" key={item.productId}>
                <img src={`http://localhost:8080${item.imageUrl}`} alt={item.productName} />
                <div className="cart-details">
                  <h3>{item.productName}</h3>
                  <p>Farmer: {item.farmer?.name}</p>
                  <p>Price: ₹{item.price}</p>

                  <div className="quantity-controls">
                    <button onClick={() => updateCart(item.productId, item.quantity - 1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateCart(item.productId, item.quantity + 1)}>+</button>
                  </div>

                  <button className="remove-btn" onClick={() => removeItem(item.productId)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <h3>Total: ₹{totalPrice}</h3>

          <button className="cart-btn" onClick={handlePayment}>
            Pay & Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
