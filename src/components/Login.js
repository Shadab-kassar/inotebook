import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = (props) => {

const host = "http://localhost:5000"
let history = useNavigate();

const [ credential, setcredential] = useState({email: "", password: ""})

const handleClick = async(e)=>{
  e.preventDefault()
  const url = `${host}/api/auth/login`
  // try {
    const response = await fetch(url, {
    method: "POST",
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({email: credential.email, password:credential.password})
    })

  //   if (!response.ok) {
  //     throw new Error(`Response status: ${response.status}`);
  //   }

    const json = await response.json();
    console.log(json)
    if(json.success){
      localStorage.setItem('token', json.authtoken)
      props.showalert("Login Successful", "success")
      history('/')
    }
    else{
      props.showalert("Please Enter Correct Details", "danger")
    }

  // }catch(error){
  //     console.log(error)
  // }

}

const onChange=(e)=>{
    setcredential({...credential, [e.target.name]: e.target.value})
}

  return (
    <div className='container'>
      <h2>Login an account to use iNotebook</h2>
      <form onSubmit={handleClick}>

        <div className="my-3">
          <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
          <input type="email" className="form-control" value={credential.email} id="email" name='email' aria-describedby="emailHelp" onChange={onChange}/>
              <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
        </div>

        <div className="mb-3">
          <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
          <input type="password" className="form-control" value={credential.password} id="password" name='password' onChange={onChange}/>
        </div>

        <button disabled={credential.email.length<5 || credential.password.length<5} type="submit" className="btn btn-primary">Submit</button>
      </form>
    </div>
    )
}

export default Login
