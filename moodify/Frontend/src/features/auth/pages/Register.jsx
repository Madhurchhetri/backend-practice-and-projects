import React, { useState } from 'react'
import FormGroup from '../components/FormGroup'
import '../style/register.scss'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const Register = () => {
    const {loading,handleRegister} = useAuth()
    const navigate = useNavigate()

    const [username,setUsername] = useState("")
    const[email,setEmail] = useState("")
    const[password,setPassword] =useState("")

    async function handleSubmit(e){
        e.preventDefault();
        await handleRegister({username,password,email})
        navigate('/login')
    }

  return (
    <main className="register-page">
        <div className="form-container">
            <h1>Register form</h1>
            <form onSubmit={handleSubmit}  >
                    <FormGroup 
                    value={username}
                    onChange={(e)=>setUsername(e.target.value)}
                     label="name" placeholder="enter your name"/>
                    <FormGroup
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                     label="Email" placeholder="enter your email"/>
                    <FormGroup 
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    label="password" placeholder="enter your password" />
                    <button className='button' type="submit">Register</button>
                </form>
                <p>Already have an account <Link to='/login'>Login here</Link> </p>
        </div>
    </main>
  )
}

export default Register