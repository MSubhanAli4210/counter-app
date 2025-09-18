import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';

function App() {
  let [value,setValue] = useState(0);

  return (
    <div className='container'>
      <div className='counter'>
        <div className='screen'>{value}</div>
        <div className='buttons'>
          <button className='button button1' onClick={() => { setValue(value + 1) }}>+</button>
          <button className='button button2' onClick={() => { if (value > 0) { setValue(value -1) }}}>-</button>
          <button className='button button3' onClick={() => { setValue(0) }}>Reset</button>
        </div>
      </div>
    </div >
  )
}

export default App;
