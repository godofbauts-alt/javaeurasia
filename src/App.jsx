import React from 'react'
import jeLogo from './assets/JE.png';

function App() {
  return (
    <div className="App">
      <h1>JAVA EURASIA</h1>
      <div id="loginwindow">
        <img src={jeLogo} alt="JE Logo" style={{ width: '150px', height: '150px' }} />
        <input type="text" placeholder="Enter your minecraft gamertag" />
        </div>
    </div>
  )
}

export default App
