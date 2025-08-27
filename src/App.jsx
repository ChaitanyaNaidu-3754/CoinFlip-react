import { useState } from 'react'
import FlipCoin from './components/FlipCoin'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='App'>
        <FlipCoin />
      </div>
    </>
  )
}

export default App
