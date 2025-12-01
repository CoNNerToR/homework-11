import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Landing from './Landing.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Landing />
  </StrictMode>,
)
