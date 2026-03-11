import React, { useState } from 'react'
import '../style/login.scss'
import FormGroup from '../components/FormGroup'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const Login = () => {
    const {loading,handleLogin} = useAuth()

    const navigate = useNavigate()

    const[email,setEmail]=useState("")
    const[password,setPassword] =useState("")

    async function handleSubmit(e){
        e.preventDefault()
        await handleLogin({email,password})
        navigate('/moodify')
    }
  return (
    <main className="login-page">
        <h1>Let your face choose the music 😄🎵</h1>
        <div className="form-container">
            <h2>Login form</h2>
            <form onSubmit={handleSubmit}  >
                    <FormGroup 
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    label="Email" placeholder="enter your email"/>
                    <FormGroup
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                     label="password" placeholder="enter your password" />
                    <button className='button' type="submit">Login</button>
                </form>
                <p>create an account <Link to='/register' >Register here</Link> </p>
        </div>
    </main>
  )
}

export default Login