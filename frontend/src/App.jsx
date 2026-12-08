import { useEffect, useState } from 'react'
import { getHealth } from './api.js'

const STATUS_TEXT = {
  loading: 'Checking backend…',
  connected: 'Backend: connected',
  unreachable: 'Backend: not reachable',
}

function App() {
  const [status, setStatus] = useState('loading')

  // Runs after the component first appears on the screen.
  useEffect(() => {
    async function checkBackend() {
      try {
        await getHealth()
        setStatus('connected')
      } catch {
        setStatus('unreachable')
      }
    }

    checkBackend()
  }, [])

  return (
    <main>
      <h1>My App</h1>
      <p>{STATUS_TEXT[status]}</p>
    </main>
  )
}

export default App
