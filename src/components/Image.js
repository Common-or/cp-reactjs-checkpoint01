import product from "../product";

/**
 * Renders the product image.
 */
function Image() {
  return (
    <img className="product-image" src={product.image} alt={product.name} />
  );
}

export default Image;
