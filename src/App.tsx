import React from 'react';
import Banner from './components/Banner';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

import ProductsSection from './components/ProductsSection';

import InfoSection from './components/InfoSection';

import WhatIsSection from './components/WhatIsSection';

const App: React.FC = () => {
  return (
    <div style={{ width: '100%', minHeight: '100vh', position: 'relative' }}>
      <Banner />
      <Navbar />
      <Hero />
      <ProductsSection />
      <InfoSection />
      <WhatIsSection />
    </div>
  );
};

export default App;
