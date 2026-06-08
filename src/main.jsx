import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


import ComponentTwo from './Components/ComponentTwo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
 
   <ComponentTwo/>
   

  </StrictMode>,
)
