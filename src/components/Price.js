import product from "../product";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/**
 * Renders the product price.
 */
function Price() {
  return (
    <p
      className="product-price mb-0"
      aria-label={`Price: ${priceFormatter.format(product.price)}`}
    >
      {priceFormatter.format(product.price)}
    </p>
  );
}

export default Price;
