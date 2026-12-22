import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Loader from '../Loader/Loader';

const Settings = () => {
  
  const [Value, setValue] = useState();
  const [ProfileData, setProfileData] = useState();
  const headers = { 
      id: localStorage.getItem("id"),
      authorization: `Bearer ${localStorage.getItem("token")}`,
    };
  
  
  const change = (e) => {
    const {name, value} = e.target;
    setValue({...Value, [name]: value});
  }

  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get(
        "http://localhost:3000/api/v1/get-user-information", 
        { headers }
      );
      setProfileData(response.data);
      setValue({
        username: response.data.username,
        email: response.data.email,
      });
    };
    fetch();
  }, [])

    const submit = async() =>{
      const response = await axios.put(
        "http://localhost:3000/api/v1/update-user-information", 
        Value, 
        { headers }
      );
      console.log(response);
    };

  return (
    <>
      {!ProfileData && (
        <div className='w-full h-full flex items-center justify-center'>
          <Loader />
        </div>
      )}
      {ProfileData && (
        <div className='h-[100%] p-0 md:p-4 text-zinc-100'>
          <h1 className='text-3xl md:text-5xl font-semibold text-zinc-500 mb-8'>
            Settings
          </h1>
          <div className='flex flex-col bg-zinc-800 p-6 rounded gap-12 items-start justify-center'>
            <div className=''>
              <label className='mr-20'>Username</label>
              <input 
                className='px-10 py-2 rounded bg-zinc-600 text-gray-200 mt-2 font-semibold outline-none'
                type='text'
                name='username'
                value={ProfileData.username}
                onChange={change}>
              </input>
            </div>
            <div className=''>
              <label className='mr-28'>Email</label>
              <input 
                className='px-10 py-2 rounded bg-zinc-600 text-gray-200 mt-2 font-semibold outline-none'
                type="email"
                name='email'
                value={ProfileData.email}
                onChange={change}>
                
              </input>
            </div>
          </div>
          <div className='mt-10 flex justify-end'>
            <button 
              className='bg-zinc-600 text-gray-200 w-[45%] font-semibold px-3 py-2 rounded hover:bg-blue-600 transition-all duration-300'
              onClick={submit}
            >
              Update
            </button>
          </div>
        </div>
      )}

    </>
    
  )
}

export default Settings