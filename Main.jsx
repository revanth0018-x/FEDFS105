import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.jsx'
//import App2 from './App2.jsx'
//import App3 from './App3.jsx'
//import PropsDemo from './PropsDemo.jsx'
//import NonState from './NonState.jsx'
//import Stateobjectdemo from './stateobjectdemo.jsx'
//import Listrender from './Listrender.jsx'
//import Timerdemo from './Timerdemo.jsx'
//import Form from './Form.jsx'
import Reactrouterdemo from './Reactrouterdemo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Reactrouterdemo/>
  </StrictMode>,
)