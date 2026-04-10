import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import Random from './Components/Random';
import RandomNew from './Components/RandomNew';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <div className='mainContainer'>
    <h1>Random Number Generator</h1>
    {/* <Random></Random> */}
    <RandomNew></RandomNew>
  </div>
);
