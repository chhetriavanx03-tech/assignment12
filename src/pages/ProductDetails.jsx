import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
  fetchProducts,
  selectProductById,
} from "../features/products/productSlice";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = useSelector((state) =>
    selectProductById(state, Number(id))
  );

  const { loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    if (!product) {
      dispatch(fetchProducts());
    }
  }, [dispatch, product]);

  if (loading && !product) {
    return <h2>Loading product details...</h2>;
  }

  if (error && !product) {
    return <h2>Error: {error}</h2>;
  }

  if (!product) {
    return <h2>Product not found!</h2>;
  }

  return (
    <div className="product-details">
      <img src={product.image} alt={product.title} />

      <div className="details-content">
        <h1>{product.title}</h1>

        <p>{product.description}</p>

        <h2>${product.price}</h2>

        <p>Category: {product.category}</p>

        <p>⭐ {product.rating?.rate} / 5</p>

        <p>Reviews: {product.rating?.count}</p>

        <button onClick={() => dispatch(addToCart(product))}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;
