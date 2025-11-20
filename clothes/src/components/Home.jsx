import React from "react";

export default function Home({ cart, increase, decrease }) {

  const itemsList = [
    // ---------------- WOMEN ----------------
    { 
      id: 1, 
      name: "Floral Kurti", 
      price: 799, 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVKCH82SY28yEEamOuv47Y_UMoBpcXMFwcZw&s" 
    },
    { 
      id: 2, 
      name: "Long Gown", 
      price: 1299, 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0K4TPVBBN8wyNpLue2mSSIycaAJ1GBCPRkw&s" 
    },
    { 
      id: 3, 
      name: "Women Jeans & Top", 
      price: 999, 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS56-lpvmXuppQgHTTz9IMkagjhj2QrqYGE-w&s" 
    },
    { 
      id: 4, 
      name: "Traditional Saree", 
      price: 1599, 
      img: "https://suryasilksonline.com/cdn/shop/files/01-01_2c6d099e-61e3-4ece-abce-ef0e4accaf84.jpg?v=1749117301" 
    },

    // ---------------- MEN ----------------
    { 
      id: 5, 
      name: "Casual Shirt", 
      price: 699, 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz0exjYZPCIRa14_wI8eZ0j4K-lv2YapOofQ&s" 
    },
    { 
      id: 6, 
      name: "Men Jeans", 
      price: 899, 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTO-TjNBawYw0m6RSaVb6zfen0w3s6McLMCUg&s" 
    },
    { 
      id: 7, 
      name: "T-Shirt", 
      price: 499, 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaoVMxtbwgDJyGGJ0tpg_KSziECEMzRMitVQ&s" 
    },
    { 
      id: 8, 
      name: "Formal Suit", 
      price: 3499, 
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQB9EeSYhEqbCAXfgrRBL59aFcYbiqclKMZw&s" 
    },
    { 
      id: 9, 
      name: "Hoodie", 
      price: 1199, 
      img: "data:image/jpeg;base64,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" 
    }
  ];

  const safeCart = cart || {};

  const totalItems = Object.values(safeCart).reduce((a, b) => a + b, 0);

  const totalAmount = Object.entries(safeCart).reduce((total, [id, qty]) => {
    const item = itemsList.find((i) => i.id === parseInt(id));
    return total + (item ? item.price * qty : 0);
  }, 0);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Men & Women Fashion Collection</h2>

      <div className="row">
        {itemsList.map((item) => (
          <div className="col-md-3 mb-4" key={item.id}>
            <div className="card shadow-sm">
              <img 
                src={item.img} 
                className="card-img-top" 
                alt={item.name}
                style={{ height: "250px", objectFit: "cover" }}
              />

              <div className="card-body text-center">
                <h5 className="card-title">{item.name}</h5>
                <p className="card-text">₹ {item.price}</p>

                <div className="d-flex justify-content-center align-items-center gap-3">
                  <button
                    className="btn btn-danger btn-sm rounded-3"
                    onClick={() => decrease(item.id)}
                  >
                    -
                  </button>

                  <span className="fw-bold">{safeCart[item.id] || 0}</span>

                  <button
                    className="btn btn-success btn-sm rounded-3"
                    onClick={() => increase(item.id)}
                  >
                    +
                  </button>
                </div>

                <button
                  className="btn btn-primary w-100 mt-3 btn-sm rounded-3"
                  onClick={() => increase(item.id)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      <div className="mt-4 p-3 bg-light border rounded">
        <h4>Cart Summary</h4>

        <p>Total Items: <strong>{totalItems}</strong></p>
        <p>Total Amount: <strong className="text-success">₹ {totalAmount}</strong></p>

        <hr />

        <h5>Items in Cart:</h5>

        {totalItems === 0 ? (
          <p className="text-muted">Cart is empty</p>
        ) : (
          <ul className="list-group">
            {Object.entries(safeCart).map(([id, qty]) => {
              const item = itemsList.find((i) => i.id === parseInt(id));
              if (!item) return null;
              return (
                <li key={id} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{item.name}</strong>
                    <br />
                    Price: ₹ {item.price}
                  </div>

                  <div className="text-end">
                    Qty: <strong>{qty}</strong>
                    <br />
                    Subtotal: <strong>₹ {item.price * qty}</strong>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}