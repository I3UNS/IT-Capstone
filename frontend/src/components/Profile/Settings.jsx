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
        "https://it-capstone-jlxl.onrender.com/api/v1/get-user-information", 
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
        "https://it-capstone-jlxl.onrender.com/api/v1/update-user-information", 
        Value, 
        { headers }
      );
      console.log(response);
    };

  return (
    <>
      {!ProfileData && (
        <div className='flex items-center justify-center w-full h-full'>
          <Loader />
        </div>
      )}
      {ProfileData && (
        <div className='p-0 md:p-4 h-[100%] text-zinc-100'>
          <h1 className='mb-8 text-3xl md:text-5xl font-semibold text-zinc-500'>
            Settings
          </h1>
          <div className='flex flex-col items-start justify-center gap-12 p-6 bg-zinc-800 rounded'>
            <div className=''>
              <label className='mr-20'>Username</label>
              <input 
                className='px-10 py-2 mt-2 text-gray-200 font-semibold bg-zinc-600 outline-none rounded'
                type='text'
                name='username'
                value={ProfileData.username}
                onChange={change}>
              </input>
            </div>
            <div className=''>
              <label className='mr-28'>Email</label>
              <input 
                className='px-10 py-2 mt-2 text-gray-200 font-semibold bg-zinc-600 outline-none rounded'
                type="email"
                name='email'
                value={ProfileData.email}
                onChange={change}>
                
              </input>
            </div>
          </div>
          <div className='flex justify-end mt-10'>
            <button 
              className='px-3 py-2 text-gray-200 font-semibold bg-zinc-600 w-[45%] hover:bg-blue-600 transition-all duration-300 rounded'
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