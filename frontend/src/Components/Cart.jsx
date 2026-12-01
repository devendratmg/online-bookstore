
function Cart({ cartItems, onClose, onUpdateQuantity, onRemove }) {
    const totalPrice = cartItems.reduce(
   (total, item) => total + item.price * item.quantity,
   0
  );
  return (
    <section className="cart">
      <h2>Shopping Cart</h2>

      <button onClick={onClose}>
        Continue Shopping
      </button>

      {cartItems.length === 0 ? (
       <div className="empty-cart">
         <h3>Your cart is empty.</h3>
         <p>Add some books to get started!</p>
       </div>
      ) : (
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} />

              <div>
                <h3>{item.title}</h3>
                <p>Rs. {item.price}</p>
                <div className="quantity-controls">
                 <button onClick={() => onUpdateQuantity(item.id, -1)}>
                  -  
                 </button>
                 <span>{item.quantity}</span>

                 <button onClick={() => onUpdateQuantity(item.id, 1)}>
                  +
                 </button>
               </div>
               <button onClick={() => onRemove(item.id)}>
                 Remove
               </button>
              </div>
            </div>
          ))}
        </div>
      )}
       {cartItems.length > 0 && (
        <div className="cart-total">
          <h3>Total: Rs. {totalPrice}</h3>
          <button onClick={() => alert("Checkout feature coming soon!")}>
           Proceed to Checkout
         </button>
       </div>
      )}
    </section>
  );
}

export default Cart;
