import { useState } from 'react';
import Nav from '../src/components/Nav';
import './App.css';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header>
        <Nav />
      </header>
      <main>
        
      </main>
    </>
  )
}

export default App
