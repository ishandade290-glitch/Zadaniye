import { useState } from 'react'
import './App.css'
import WelcomeMessages from './components/WelcomeMessages'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <WelcomeMessages username = {"Maksat"}/>
      </div>
        
    </>
  )
}

export default App
