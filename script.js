import React from "react";

export default function PricingCard({ title, price, features }) {
  return React.createElement(
    "div",
    { className: "pricing-card" },
    React.createElement("h2", { className: "pricing-card__title" }, title),
    React.createElement("p", { className: "pricing-card__price" }, price),
    React.createElement(
      "ul",
      { className: "pricing-card__features" },
      features.map((item, index) =>
        React.createElement("li", { key: index }, item)
      )
    ),
    React.createElement(
      "button",
      { className: "pricing-card__btn" },
      "Start Free Trial"
    )
  );
}
