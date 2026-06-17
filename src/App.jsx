import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const LIMIT = 10

  const handleIncrement = () => {
    setCount(prev => prev + 1)
  }

  const handleDecrement = () => {
    if (count > 0) {
      setCount(prev => prev - 1)
    }
  }

  const handleReset = () => {
    setCount(0)
  }

  const isLimitReached = count >= LIMIT

  return (
    <div className="app-container">
      <div className="counter-card">
        <div className="counter-header">
          <h1>Assessment 6</h1>
          <p>ReactJS Counter App</p>
        </div>

        <div className={`counter-display ${isLimitReached ? 'limit-reached' : ''}`}>
          <span className="counter-value">{count}</span>
        </div>

        <div className={`warning-message ${isLimitReached ? 'visible' : ''}`}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
            <path d="M12 9v4"/>
            <path d="M12 17h.01"/>
          </svg>
          Warning: Limit of {LIMIT} reached!
        </div>

        <div className="button-group">
          <button 
            className="btn btn-secondary btn-icon" 
            onClick={handleDecrement}
            disabled={count === 0}
            aria-label="Decrease counter"
          >
            <svg className="icon icon-only" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"/>
            </svg>
          </button>
          
          <button 
            className="btn btn-primary btn-icon" 
            onClick={handleIncrement}
            aria-label="Increase counter"
          >
            <svg className="icon icon-only" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"/>
              <path d="M12 5v14"/>
            </svg>
          </button>
        </div>

        <button className="btn btn-danger" onClick={handleReset}>
          <svg className="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
            <path d="M3 3v5h5"/>
          </svg>
          Reset Counter
        </button>
      </div>
    </div>
  )
}

export default App
