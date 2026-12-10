import axios from "axios"
import {useState} from "react"

import React from 'react'

const Signup = () => {
  // declare your states here 
  const [username, setUsername]=useState("Samuel")
  const [email, setEmail]=useState("sam@gmail.com")
  const [password, setPassword]=useState("12345")
  const [phone, setPhone]=useState("07234567890")

  // declare three states for posting data 
  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError]=useState("")

  // step one goes here 
  const [strength, setStrength]=useState("")

// function to host data 
const handlesubmit= async (e)=>{
  e.preventDefault()
  setLoading("Please wait...")

  // create empty digital envelope
  const formdata=new FormData()
  formdata.append("username",username)
  formdata.append("email",email)
  formdata.append("phone",phone)
  formdata.append("password",password)
  formdata.append("role","admin")


  try {
    const response = await axios.post("https://bullet.alwaysdata.net/register",formdata)
    setSuccess(response.data.message)
    setLoading("")
  } catch (error) {
    setError("Something went wrong")
    setLoading("")
  }

}

//  step 2 goes here 
const checkPasswordStrength=(password)=>{
  if (password.length<4){
    setStrength("Weak")
  }else if (password.length<8){
    setStrength("Medium")
  }else{
    setStrength("Strong")
  }
}
  return (
    <div className='justify-content-center row mt-3'>
      <div className='col-md-6 p-4 card shadow'>
      <h1 className="text-success text-center">Signup 👤</h1>
      {/* bind the variables here */}
      <h1 className="text-warning">{loading}</h1>
      <h1 className="text-success">{success}</h1>
      <h1 className="text-danger">{error}</h1>
      <form action="" onSubmit={handlesubmit}>
      {/* username goes here */}
      <input type='text' required className="form-control" placeholder='👤 Enter username' onChange={(e)=>setUsername(e.target.value)}/><br/>
      {/* email goes here */}
     <input type='email' required className="form-control" placeholder='📩 Enter email' onChange={(e)=>setEmail(e.target.value)}/><br />
     {/* password goes here */}
     <input type='password' required className="form-control" placeholder=' 🔑 Enter password' onChange={(e)=>{setPassword(e.target.value); checkPasswordStrength(e.target.value);}}/><br />
     {/* step 4 goes here */}
     {password &&(
      <p
      style={{
        color:
        strength==="Weak"
        ?"red"
        :strength==="Medium"
        ?"Orange"
        :"green",
      }}
      >
      Password Strength:{strength} 
      </p>
     )}
     {/* phone goes here */}
     <input type='tel' required className="form-control" placeholder=' 📱 Enter phone' onChange={(e)=>setPhone(e.target.value)}/><br />
     <button type="submit" className='btn btn-primary w-100'>Signup 👥</button>
      </form>
     <h6 className="text-center">Already have an account? <a href="Signin.jsx">Signin</a></h6>
    </div>
    </div>
  )
}

export default Signup