
import { useState } from "react";
import axios from "axios";

function Checkout({ cartItems, onOrderPlaced, authToken }) {
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    try {
      const orderData = {
        customer,
        items: cartItems.map((item) => ({
          bookId: item._id,
          title: item.title,
          price: item.price,
          quantity: item.quantity
        })),
        totalPrice
      };

      const response = await axios.post(
        "http://localhost:5000/orders",
       orderData,
      {
          headers: {
       Authorization: authToken
     }
   }
 );

      alert("Order placed successfully!");

      onOrderPlaced();

      console.log("Saved Order:", response.data.order);

    } catch (error) {
     console.error("Error placing order:", error.response?.data || error);

    alert(
       error.response?.data?.message ||
       error.message ||
       "Failed to place order."
    );

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="checkout">
      <h2>Checkout</h2>
      <p>Please enter your delivery details.</p>

      <div className="order-summary">
        <h3>Order Summary</h3>

        {cartItems.map((item) => (
          <div key={item.id}>
            <p>
              {item.title} × {item.quantity} — Rs.{" "}
              {item.price * item.quantity}
            </p>
          </div>
        ))}

        <h3>Total: Rs. {totalPrice}</h3>
      </div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={customer.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={customer.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={customer.phone}
          onChange={handleChange}
          required
        />

        <textarea
          name="address"
          placeholder="Delivery Address"
          value={customer.address}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Placing Order..." : "Place Order"}
        </button>
      </form>
    </section>
  );
}

export default Checkout;
