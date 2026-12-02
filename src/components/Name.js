import product from "../product";

/**
 * Renders the product name.
 */
function Name() {
  return <h2 className="product-name mb-0">{product.name}</h2>;
}

export default Name;
