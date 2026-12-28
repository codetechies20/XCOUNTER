import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="counter-page">
      <section className="counter-panel" aria-labelledby="counter-title">
        <h1 id="counter-title">Counter</h1>
        <p className="count-display" aria-live="polite">
          Count: {count}
        </p>
        <div className="counter-actions">
          <button
            type="button"
            className="increment-button"
            onClick={() => setCount((currentCount) => currentCount + 1)}
          >
            Increment
          </button>
          <button
            type="button"
            className="decrement-button"
            onClick={() => setCount((currentCount) => currentCount - 1)}
          >
            Decrement
          </button>
        </div>
      </section>
    </main>
  )
}

export default App
