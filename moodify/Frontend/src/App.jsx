import React from 'react'
import FaceExpression from './features/expressions/components/FaceExpression'
import { Route, Routes } from 'react-router-dom'
import Login from './features/auth/pages/Login'
import Register from './features/auth/pages/Register'
import "../src/features/shared/styles/global.scss"
import Protected from './features/auth/components/Protected'
import Home from './features/home/pages/Home'
import UploadSong from './features/home/pages/UploadFile'


const App = () => {
  return (
    
     <Routes>
   
      <Route path='/' element={<Login/>}/>
     <Route path='/moodify' element=<Protected><Home/> </Protected> />
     <Route path='/login' element={<Login/>}/>
     <Route path='/register' element={<Register/>} />
     <Route path='/upload' element={<UploadSong/>} />

   </Routes>
    
   
  )
}

export default App