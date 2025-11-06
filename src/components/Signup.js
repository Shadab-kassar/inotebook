import React,{useState} from 'react'
import { useNavigate } from 'react-router-dom';

const Signup = (props) => {

  const host = "http://localhost:5000"

  let history = useNavigate();

  const [detail, setdetail] = useState({ name: "", email: "", password: "", cpassword: "" })

  const handleClick = async (e) => {
    e.preventDefault()

    if(detail.password !== detail.cpassword){
      return(props.showalert("Password not same", "danger"))
    }

    const url = `${host}/api/auth/createuser`
    // try {
    const response = await fetch(url, {
      method: "POST",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: detail.name, email: detail.email, password: detail.password })
    })
    
      // if (!response.ok) {
      //   throw new Error(`Response status: ${response.status}`);
      // }

    const json = await response.json();
    if(json.notExist){
      props.showalert("Signup Successfull", "success")
      history('/login')
    }
    else
    {
      alert("User already Exist")
    }
    // console.log(json, "signup succesfully")

  }

  const onChange = (e) => {
    setdetail({ ...detail, [e.target.name]: e.target.value })
  }

  return (
    <div className='container'>
      <h2>Create an account to use iNotebook</h2>
      <form onSubmit={handleClick}>
        <div className="my-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input type="text" className="form-control" id="name" name="name" aria-describedby="emailHelp" minLength={3} onChange={onChange} required/>
        </div>

        <div className="mb-3">
          <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
          <input type="email" className="form-control" id="email" name="email" aria-describedby="emailHelp" onChange={onChange} required/>
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input type="password" className="form-control" id="password" name="password" minLength={3} onChange={onChange} required/>
        </div>

        <div className="mb-3">
          <label htmlFor="cpassword" className="form-label">Confirm Password</label>
          <input type="password" className="form-control" id="cpassword" name="cpassword" minLength={3} onChange={onChange} required/>
        </div>
        
        <button disabled={detail.name.length<3 || detail.password.length<5} type="submit" className="btn btn-primary">Submit</button>
      </form>
    </div>
  )
}

export default Signup
