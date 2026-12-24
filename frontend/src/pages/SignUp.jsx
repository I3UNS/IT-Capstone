import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';

const SignUp = () => {
  const [Values, setValues] = useState({
    username: "", 
    email: "", 
    password: "", 
  });

  const navigate = useNavigate();
  
  const change = (e) => {
    const {name, value} = e.target;
    setValues({...Values, [name]: value});
  };

  const showPass = (e) => {
    const isChecked = e.target.checked;
    const inputElement = document.getElementById('password');
    
    isChecked && inputElement.type === 'password' ? inputElement.type = 'text' : inputElement.type = 'password';
  }

  const submit = async () => {
    try {
      
      if(Values.username === "" || Values.email === "" || Values.password === ""){
        alert("All fields are required");
      } else {
        const response = await axios.post(
          "https://it-capstone-jlxl.onrender.com/api/v1/sign-up", Values);
        console.log(response.data.message);
        navigate("/login")
      }

    } catch (error) {
      alert(error.response.data.message);
    }
  }

  return (
    <div className='px-12 py-8 flex flex-col items-center justify-center h-screen bg-zinc-900'>
      <div className='px-8 py-5 w-full md:w-3/6 lg:w-2/6 bg-zinc-800 rounded-lg'>
        <div className='mt-4'>
          <div>
            <label 
              htmlFor=""
              className='text-zinc-400'
            >
              Username
            </label>
            <input 
              type="text"
              className='p-2 mt-2 w-full bg-zinc-900 text-zinc-100 outline-sky-500 focus:outline-2 rounded-lg'
              placeholder='Username' 
              name='username'
              required
              value={Values.username}
              onChange={change}
            />
          </div>
        </div>
        <div className='mt-4'>
          <div>
            <label 
              htmlFor=""
              className='text-zinc-400'
            >
              Email
            </label>
            <input 
              type="text"
              className='p-2 mt-2 w-full bg-zinc-900 text-zinc-100 outline-sky-500 focus:outline-2 rounded-lg'
              placeholder='xyz@example.com' 
              name='email'
              required
              value={Values.email}
              onChange={change}
            />
          </div>
        </div>
        <div className='mt-4'>
          <div>
            <label 
              htmlFor=""
              className='text-zinc-400'
            >
              Password
            </label>

            <input 
              type="password"
              className='p-2 mt-2 w-full bg-zinc-900 text-zinc-100 outline-sky-500 focus:outline-2 rounded-lg'
              placeholder='Password' 
              name='password'
              id='password'
              required
              value={Values.password}
              onChange={change}
              />
            <div className='flex'>
              <input 
                type="checkbox"
                onChange={showPass}/>
                <span className='p-2 text-white'>Show Password</span>
            </div>
          </div>
        </div>
        <div className='mt-4'>
          <div>
            <button 
              className='p-2 w-full text-xl font-semibold bg-blue-500 text-zinc-100 outline-none rounded-xl hover:bg-zinc-300 hover:text-blue-600 transition-all duration-300 hover:cursor-pointer' 
              onClick={submit}
            >
              Sign Up
            </button>
          </div>
          <p className='flex justify-center mt-4 font-semibold text-zinc-200'>
            Already have an account? &nbsp;
            <Link to="/login" className="text-nowrap hover:text-blue-500">
              <u>Login</u>
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default SignUp