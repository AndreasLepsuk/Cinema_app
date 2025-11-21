import { useState } from 'react'
import './App.css'
import Header from './components/Header'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header>
        <Routes>
          <Route path="/" element={} />
          <Route path="/" element={} />
          <Route path="/" element={} />
        </Routes>
      </Header>
    </>
  )
}

export default App
