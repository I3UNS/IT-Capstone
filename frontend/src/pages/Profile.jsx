import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Sidebar from '../components/Profile/Sidebar'
import Loader from '../components/Loader/Loader'
import MobileNav from '../components/Profile/MobileNav'

const Profile = () => {

  // const isLoggedIn = useSelector();
  const [Profile, setProfile] = useState();
  const headers = { 
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get(
        "http://localhost:3000/api/v1/get-user-information", 
        { headers }
      );
      setProfile(response.data);
    };
    fetch();
  }, [])
  
  return (
    <div className='flex flex-col md:flex-row gap-2 md:gap-4 px-2 md:px-12 py-8 h-full sm:h-screen text-white bg-zinc-900'>
      {!Profile && (
        <div className='flex items-center justify-center w-full h-[100%]'>
          <Loader />
        </div>
      )}

      {Profile && (
        <>
        <div className='px-4 sm:p-0 w-full md:w-1/6'>
          <Sidebar data={Profile}/>
          <MobileNav />
        </div>
        <div className='px-4 sm:p-0 w-full md:w-5/6 mt-20 sm:mt-0'>
          <Outlet />
        </div>
      </>
      )}
    </div>
  )
}

export default Profile