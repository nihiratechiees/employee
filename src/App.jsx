import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Emplisting from './Emplisting'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import EmpCreate from './EmpCreate'
import EmpEdit from './EmpEdit'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <h1>React JS CRUD Opertations</h1>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Emplisting />}></Route>
         <Route path='/employee/create' element={<EmpCreate />}></Route>
          <Route path='/employee/edit/:empid' element={<EmpEdit />}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
