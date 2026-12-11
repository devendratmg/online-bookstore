
import { useState, useEffect } from "react";
import axios from "axios";

function AdminOrders({ authToken }) {
  const [orders, setOrders] = useState([]);
  const [statusChanges, setStatusChanges] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://localhost:5000/admin/orders",
        {
          headers: {
            Authorization: authToken
          }
        }
      );

      setOrders(response.data.orders);
    } catch (error) {
      console.error("Error fetching orders:", error);

      setError(
        error.response?.data?.message ||
        "Failed to fetch orders."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [authToken]);

  // Update Order Status
  const handleStatusUpdate = async (orderId) => {
    const newStatus = statusChanges[orderId];

    if (!newStatus) {
      alert("Please select an order status.");
      return;
    }

    try {
      await axios.put(
        `http://localhost:5000/admin/orders/${orderId}/status`,
        { status: newStatus },
        {
          headers: {
            Authorization: authToken
          }
        }
      );

      alert("Order status updated successfully!");

      await fetchOrders();

    } catch (error) {
      console.error("Error updating order:", error);

      alert(
        error.response?.data?.message ||
        "Failed to update order status."
      );
    }
  };

  // Delete Order
  const handleDeleteOrder = async (orderId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete this order?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/admin/orders/${orderId}`,
        {
          headers: {
            Authorization: authToken
          }
        }
      );

      alert("Order deleted successfully!");

      setOrders((previousOrders) =>
        previousOrders.filter(
          (order) => order._id !== orderId
        )
      );

    } catch (error) {
      console.error("Error deleting order:", error);

      alert(
        error.response?.data?.message ||
        "Failed to delete order."
      );
    }
  };

  if (loading) {
    return <p>Loading orders...</p>;
  }

  return (
    <section className="admin-orders">
      <h1>Manage Customer Orders</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => (
          <div
            className="admin-book-item"
            key={order._id}
          >
            <h3>Order ID: {order._id}</h3>

            <h4>Customer Details</h4>
            <p>Name: {order.customer.name}</p>
            <p>Email: {order.customer.email}</p>
            <p>Phone: {order.customer.phone}</p>
            <p>Address: {order.customer.address}</p>

            <h4>Ordered Books</h4>

            {order.items.map((item, index) => (
              <p key={index}>
                {item.title} × {item.quantity}
                {" — Rs. "}
                {item.price}
              </p>
            ))}

            <h4>Total: Rs. {order.totalPrice}</h4>

            <p>Current Status: {order.status}</p>

            <select
              value={
                statusChanges[order._id] || order.status
              }
              onChange={(e) =>
                setStatusChanges({
                  ...statusChanges,
                  [order._id]: e.target.value
                })
              }
            >
              <option value="Pending">Pending</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
            </select>

            <button
              onClick={() => handleStatusUpdate(order._id)}
            >
              Update Status
            </button>

            <button
              onClick={() => handleDeleteOrder(order._id)}
              style={{
                backgroundColor: "#dc2626",
                color: "white",
                marginLeft: "10px"
              }}
            >
              Delete Order
            </button>

          </div>
        ))
      )}
    </section>
  );
}

export default AdminOrders;

