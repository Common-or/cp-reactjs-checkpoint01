import product from "../product";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
});

/**
 * Renders the product price.
 */
function Price() {
  return (
    <p className="product-price" aria-label={`Price: ${priceFormatter.format(product.price)}`}>
      {priceFormatter.format(product.price)}
      <span className="price-suffix" aria-hidden="true">
        USD
      </span>
    </p>
  );
}

export default Price;
