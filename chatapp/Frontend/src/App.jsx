import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Register from './feature/app/pages/Register'
import Login from './feature/app/pages/Login'
import Chat from './feature/app/pages/Chat'
import ProtectedRoute from './feature/app/protected/Protected'

const App = () => {
  return (
    <Routes>
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/chat' element={
        <ProtectedRoute>
      <Chat/>
        </ProtectedRoute>
      }/>
    </Routes>
  )
}

export default App