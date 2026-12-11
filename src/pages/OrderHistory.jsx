import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function OrderHistory() {
  const orders = useSelector((state) => state.orders.orders);

  return (
    <div className="order-history">
      <h1>My Order History</h1>

      {orders.length === 0 ? (
        <>
          <h2>No orders placed yet!</h2>
          <Link to="/">Start Shopping</Link>
        </>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order.id}>
            <h3>Order ID: {order.id}</h3>

            <p>Date: {order.date}</p>
            <p>Customer: {order.customer}</p>
            <p>Address: {order.address}</p>

            <h4>Products:</h4>

            {order.items.map((item) => (
              <p key={item.id}>
                {item.title} × {item.quantity}
              </p>
            ))}

            <h3>Total: ${order.total.toFixed(2)}</h3>

            <p className="order-status">Status: Completed</p>
          </div>
        ))
      )}
    </div>
  );
}

export default OrderHistory;