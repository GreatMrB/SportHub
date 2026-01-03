// src/components/Container.jsx
import React from 'react';

function Container({ children }) {
  return (
    <div className="site-container">
      {/* Здесь будут отображены все дочерние элементы */}
      {children}
    </div>
  );
}

export default Container;