import product from "../product";

/**
 * Renders the product name.
 */
function Name() {
  return <h2 className="product-name">{product.name}</h2>;
}

export default Name;
