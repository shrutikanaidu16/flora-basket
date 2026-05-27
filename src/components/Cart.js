function Cart({ cart, setCart }) {
  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
  };
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-page">
      <h1>Your Cart 🛒</h1>

      {cart.length === 0 ? (
        <p className="empty">Your cart is empty</p>
      ) : (
        <div className="cart-container">

          {cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <img src={item.image} alt={item.name} />

              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <button onClick={() => removeItem(index)}>
                  Remove ❌
                </button>
              </div>
            </div>
          ))}

          <h2 className="total">Total: ₹{total}</h2>
        </div>
      )}
    </div>
  );
}

export default Cart;