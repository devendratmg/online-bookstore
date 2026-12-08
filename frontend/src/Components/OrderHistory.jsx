
import { useState, useEffect } from "react";
import axios from "axios";

function OrderHistory({ authToken }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/my-orders",
          {
            headers: {
              Authorization: authToken
            }
          }
        );

        setOrders(response.data.orders);

      } catch (error) {
        console.error("Error fetching order history:", error);

        setError(
          error.response?.data?.message ||
          "Failed to fetch your orders."
        );

      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [authToken]);

  if (loading) {
    return <p>Loading your orders...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <section className="order-history">
      <h2>My Order History</h2>

      {orders.length === 0 ? (
        <p>You haven't placed any orders yet.</p>
      ) : (
        orders.map((order) => (
          <div
            className="admin-book-item"
            key={order._id}
          >
            <h3>Order ID: {order._id}</h3>

            <p>
              Order Date:{" "}
              {new Date(order.createdAt).toLocaleDateString()}
            </p>

            <h4>Ordered Books</h4>

            {order.items.map((item, index) => (
              <p key={index}>
                {item.title} × {item.quantity}
                {" — Rs. "}
                {item.price * item.quantity}
              </p>
            ))}

            <h4>Total: Rs. {order.totalPrice}</h4>

            <p>
              Order Status: <strong>{order.status}</strong>
            </p>
          </div>
        ))
      )}
    </section>
  );
}

export default OrderHistory;
