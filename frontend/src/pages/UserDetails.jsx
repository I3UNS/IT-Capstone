import React from 'react'
import { RxCross1 } from "react-icons/rx";

const UserDetails = ({ UserDivData, UserDiv, setUserDiv }) => {
  return (
    <>
        <div className={`${UserDiv} h-screen w-full bg-black/60 top-0 left-0`}></div>{" "}
        <div className={`${UserDiv} flex items-center justify-center top-0 left-0 h-screen w-full`}>
            <div className='p-8 w-[80%] md:w-[50%] lg:w-[40%] bg-zinc-400 text-black rounded'>
                <div className='flex items-center justify-between'>
                    <h1 className='text-2xl font-semibold'>User Information</h1>
                    <button
                        className='bg-gray-200 p-2 rounded-3xl text-black hover:text-red-500 hover:scale-150 hover:cursor-pointer transition-all duration-300' 
                        onClick={() => setUserDiv("hidden")}>
                        <RxCross1 />
                    </button>
                </div>
                <div className='mt-2'>
                    <label htmlFor="">
                        Username: {" "}
                        <span className='font-semibold'>{UserDivData.username}</span>
                    </label>
                </div>
                <div className='mt-2'>
                    <label htmlFor="">
                        Email: {" "}
                        <span className='font-semibold'>{UserDivData.email}</span>
                    </label>
                </div>
            </div>
        </div>
    </>
  )
}

export default UserDetails