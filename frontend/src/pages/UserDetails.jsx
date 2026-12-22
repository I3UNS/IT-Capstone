import React from 'react'
import { RxCross1 } from "react-icons/rx";

const UserDetails = ({ UserDivData, UserDiv, setUserDiv }) => {
  return (
    <>
        <div className={`${UserDiv} top-0 left-0 h-screen w-full bg-black/60`}></div>{" "}
        <div className={`${UserDiv} top-0 left-0 h-screen w-full flex items-center justify-center`}>
            <div className='bg-zinc-400 text-black rounded p-8 w-[80%] md:w-[50%] lg:w-[40%]'>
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