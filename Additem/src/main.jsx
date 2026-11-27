import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import News from './New.jsx'
import Gogle from './Gogle.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <Gogle/>
    {/* <App />
    <News/> */}
  </StrictMode>,
)
