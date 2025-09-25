import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`https://dummyjson.com/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <p>Loading...</p>;

  const { dimensions, weight, warranty, shipping, minOrderQty, meta } = product;

  return (
    <div>
      <h1>{product.title}</h1>
      <p><strong>Brand:</strong> {product.brand}</p>
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Price:</strong> ${product.price}</p>
      <p><strong>Discount:</strong> {product.discountPercentage}%</p>
      <p><strong>Stock:</strong> {product.stock}</p>
      <p><strong>Description:</strong> {product.description}</p>

      {/* Images Carousel */}
      <h5 className="mt-3">Images</h5>
      <div id="carouselExample" className="carousel slide">
        <div className="carousel-inner">
          {product.images.map((img, index) => (
            <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
              <img src={img} className="d-block w-100" alt={`Slide ${index}`} />
            </div>
          ))}
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* Dimensions & Weight */}
      {dimensions && (
        <div className="mt-3">
          <h5>Dimensions & Weight</h5>
          <p>Width: {dimensions.width}</p>
          <p>Height: {dimensions.height}</p>
          <p>Depth: {dimensions.depth}</p>
          <p>Weight: {weight}</p>
        </div>
      )}

      {/* Warranty & Shipping */}
      {warranty && <p><strong>Warranty:</strong> {warranty}</p>}

      {shipping && (
        <div className="mt-2">
          <h5>Shipping Info</h5>
          {/* If shipping is an object */}
          {typeof shipping === 'object' && !Array.isArray(shipping) ? (
            <>
              {shipping.name && <p>Name: {shipping.name}</p>}
              {shipping.slug && <p>Slug: {shipping.slug}</p>}
              {shipping.url && <p>URL: <a href={shipping.url} target="_blank">{shipping.url}</a></p>}
            </>
          ) : (
            <p>{shipping}</p>
          )}
        </div>
      )}

      {/* Minimum Order Quantity */}
      {minOrderQty && <p><strong>Minimum Order Quantity:</strong> {minOrderQty}</p>}

      {/* QR Code */}
      {/* {meta?.qrCode && (
        <div className="mt-3">
          <h5>QR Code</h5>
          <img src={meta.qrCode} alt="QR Code" />
        </div>
      )} */}

      {/* Reviews */}
      {product.reviews && product.reviews.length > 0 && (
        <div className="mt-3">
          <h5>Reviews</h5>
          {product.reviews.map((rev, idx) => (
  <div key={rev.id || idx} className="border p-2 mb-2">
    <p><strong>{rev.user}</strong>: {rev.comment}</p>
    <p>Rating: {rev.rating}</p>
  </div>
))}

        </div>
      )}
    </div>
  );
};

export default ProductDetails;
