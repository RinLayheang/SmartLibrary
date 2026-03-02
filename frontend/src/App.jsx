import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [data, setData] = useState('')

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/hello/')
      .then(res => setData(res.data.message))
      .catch(err => console.log(err))
  }, [])

  return (
    <div>
      <h1>Vite + React</h1>
      <p>HMR TEST MESSAGE</p>
      <h1>Backend says: {data}</h1>
    </div>
  )
}

export default App
