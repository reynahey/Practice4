import React, { useState, useEffect } from 'react';
import './PriceChecker.css';

const ProductDetails = ({ onCalculate, onReset }) => {
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unitPrice, setUnitPrice] = useState('');

  const handleCalculate = () => {
    const qty = parseFloat(quantity);
    const price = parseFloat(unitPrice);
    if (productName && !isNaN(qty) && !isNaN(price) && qty > 0 && price > 0) {
      onCalculate({
        productName,
        quantity: qty,
        unitPrice: price,
        total: qty * price
      });
    }
  };

  const handleReset = () => {
    setProductName('');
    setQuantity('');
    setUnitPrice('');
    onReset();
  };

  return (
    <div className="product-details">
      <h2>📦 Product Details</h2>
      <div className="input-group">
        <label>Product Name:</label>
        <input
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          placeholder="Enter product name"
        />
      </div>
      <div className="input-group">
        <label>Quantity:</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          min="1"
          placeholder="Enter quantity"
        />
      </div>
      <div className="input-group">
        <label>Unit Price:</label>
        <input
          type="number"
          value={unitPrice}
          onChange={(e) => setUnitPrice(e.target.value)}
          min="0"
          step="0.01"
          placeholder="Enter unit price"
        />
      </div>
      <div className="button-group">
        <button className="calculate-btn" onClick={handleCalculate}>✓ Calculate</button>
        <button className="reset-btn" onClick={handleReset}>↻ Reset</button>
      </div>
    </div>
  );
};

const BillingDetails = ({ productData }) => {
  if (!productData) return null;

  return (
    <div className="billing-details">
      <h2>Billing Details</h2>
      <div className="billing-row">
        <span className="billing-label">Product Name:</span>
        <span className="billing-value">{productData.productName}</span>
      </div>
      <div className="billing-row">
        <span className="billing-label">Quantity:</span>
        <span className="billing-value">{productData.quantity}</span>
      </div>
      <div className="billing-row">
        <span className="billing-label">Unit Price:</span>
        <span className="billing-value">${productData.unitPrice.toFixed(2)}</span>
      </div>
      <div className="billing-row">
        <span className="billing-label">Total Price:</span>
        <span className="billing-value">${productData.total.toFixed(2)}</span>
      </div>
    </div>
  );
};

export default function PriceChecker() {
  const [billingData, setBillingData] = useState(null);

  useEffect(() => {
    document.title = 'Price Checker';
  }, []);

  const handleCalculate = (data) => {
    setBillingData(data);
  };

  const handleReset = () => {
    setBillingData(null);
  };

  return (
    <div className="price-checker">
      <h1>Price Checker</h1>
      <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
      {billingData && <BillingDetails productData={billingData} />}
    </div>
  );
}