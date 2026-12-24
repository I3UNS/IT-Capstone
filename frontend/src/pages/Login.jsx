import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authActions } from "../store/auth"
import { useDispatch } from 'react-redux';

const Login = () => {
  const [Values, setValues] = useState({
    username: "", 
    password: "", 
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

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
      
      if(Values.username === "" || Values.password === ""){
        alert("All fields are required");
      } else {
        const response = await axios.post(
          "https://it-capstone-jlxl.onrender.com/api/v1/sign-in", Values);
        
        dispatch(authActions.login());
        dispatch(authActions.changeRole(response.data.role));
        localStorage.setItem("id", response.data.id);
        localStorage.setItem("role", response.data.role);
        localStorage.setItem("token", response.data.token);
        navigate("/profile")
      }

    } catch (error) {
      alert(error.response.data.message);
    }
  }

  return (
    <div className='flex flex-col items-center justify-center px-12 py-8 bg-zinc-900 h-screen'>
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
              className='p-2 mt-2 w-full text-zinc-100 bg-zinc-900 outline-sky-500 focus:outline-2 rounded-lg'
              placeholder='Deerin123' 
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
              Password
            </label>
            <input 
              type="password"
              className='p-2 mt-2 w-full text-zinc-100 bg-zinc-900 outline-sky-500 focus:outline-2 rounded-lg'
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
              className='p-2 w-full text-xl font-semibold text-zinc-100 bg-blue-500 rounded-xl outline-none hover:bg-zinc-300 hover:text-blue-600 transition-all duration-300 hover:cursor-pointer' 
              onClick={submit}
            >
              Login
            </button>
          </div>
          <p className='flex justify-center mt-4 font-semibold text-zinc-200'>
            Already have an account? &nbsp;
            <Link to="/signup" className="text-nowrap hover:text-blue-500">
              <u>Sign Up</u>
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login