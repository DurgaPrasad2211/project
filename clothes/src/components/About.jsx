import React from "react";

export default function About() {
  return (
    <div className="container mt-4">
      <h2 className="mb-4">About Us</h2>

      <div className="card shadow-sm p-4">
        <h4>Welcome to MyShop Fashion!</h4>
        <p className="mt-3">
          MyShop Fashion is your one-stop online store for trendy, stylish and 
          comfortable clothing for both Men and Women. We bring you the latest 
          fashion collections at affordable prices, delivered directly to your doorstep.
        </p>

        <h5 className="mt-4">Why Choose Us?</h5>
        <ul>
          <li>✔ Latest Men & Women fashion trends</li>
          <li>✔ High-quality, comfortable, premium fabrics</li>
          <li>✔ Affordable prices with seasonal offers</li>
          <li>✔ Fast and secure delivery</li>
          <li>✔ Hassle-free online shopping experience</li>
        </ul>

        <h5 className="mt-4">Our Mission</h5>
        <p>
          Our mission is to provide fashionable, high-quality clothing that suits 
          every style and personality—without breaking your budget.
        </p>

        <h5 className="mt-4">Our Vision</h5>
        <p>
          To become the most trusted online fashion destination, ensuring comfort, 
          style, and quality in every outfit you wear.
        </p>

        <p className="mt-4 text-muted">
          Thank you for choosing MyShop Fashion. Style is just a click away! ✨
        </p>
      </div>
    </div>
  );
}