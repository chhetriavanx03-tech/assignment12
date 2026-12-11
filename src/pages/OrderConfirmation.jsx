import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function OrderConfirmation() {
  const orders = useSelector((state) => state.orders.orders);

  const latestOrder = orders[orders.length - 1];

  if (!latestOrder) {
    return (
      <div className="confirmation-page">
        <h2>No order found!</h2>
        <Link to="/">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="confirmation-page">
      <h1>🎉 Order Placed Successfully cutie!</h1>

      <h2>Thank you for shopping with ShopEasy!</h2>

      <p>Order ID: {latestOrder.id}</p>
      <p>Order Date: {latestOrder.date}</p>
      <p>Customer: {latestOrder.customer}</p>
      <p>Delivery Address: {latestOrder.address}</p>

      <h3>Ordered Products</h3>

      {latestOrder.items.map((item) => (
        <div key={item.id}>
          <p>{item.title}</p>
          <p>Quantity: {item.quantity}</p>
        </div>
      ))}

      <h2>Total Paid: ${latestOrder.total.toFixed(2)}</h2>

      <Link to="/orders">
        <button>View Order History</button>
      </Link>

      <Link to="/">
        <button>Continue Shopping</button>
      </Link>
    </div>
  );
}

export default OrderConfirmation;