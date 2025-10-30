import React from 'react';
import ProductCatalog from './ProductCatalog';
import './App.css';

function App() {
  return (
    <div className="App">
      <ProductCatalog csvFilePath="/product-matrix-test.csv" />
    </div>
  );
}

export default App;
