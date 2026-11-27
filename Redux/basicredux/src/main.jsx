import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Provider} from 'react-redux'
import Counterstore from './store/counterstore.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <Provider store={Counterstore}>
    <App />
  </Provider>
  </StrictMode>,
)
