import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [counter, setCounter] = useState<number>(100)

  useEffect(() => {
    const now = new Date()
    console.log('Страница загружена:', now.toLocaleString())
    setCounter(100)
  }, [])

  useEffect(() => {
    console.log('Счетчик:', counter)
  }, [counter])

  const addFive = () => setCounter(counter + 5)
  const subtractFive = () => setCounter(counter - 5)
  const multiplyFive = () => setCounter(counter * 5)
  const divideFive = () => setCounter(counter / 5)

  return (
    <div className="calculator">
      <h1>Калькулятор</h1>
      
      <div className="counter-display">
        <h2>{counter}</h2>
      </div>
      
      <div className="buttons">
        <button onClick={addFive}>+5</button>
        <button onClick={subtractFive}>-5</button>
        <button onClick={multiplyFive}>×5</button>
        <button onClick={divideFive}>÷5</button>
      </div>
    </div>
  )
}

export default App