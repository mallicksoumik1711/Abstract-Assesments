import React from 'react'
import './App.css'
import UserSignUp from './component/UserSignUp'
import UserTable from './component/UserTable'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {

  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<UserSignUp/>}/>
          <Route path="/users" element={<UserTable/>}/>
        </Routes>
      </Router>
    </div>
  )
}

export default App
