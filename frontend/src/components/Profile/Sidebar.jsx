import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaArrowRightFromBracket } from "react-icons/fa6";
import { CgProfile } from "react-icons/cg";
import { authActions } from "../../store/auth"
import { useDispatch, useSelector } from 'react-redux';

const Sidebar = ({ data }) => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const role = useSelector((state) => state.auth.role );
      
  return (
    <div className='bg-zinc-800 p-4 rounded flex flex-col items-center justify-between h-[100%]'>
        <div className='flex flex-col items-center justify-center'>

            {/* 
                Image Import Issue - Not working as intended || Reason: User data is not pulled from database
                    <img src={data.avatar} className='h-[12vh]' /> 
            */}
            
            <div className='p-2 m-10 scale-700'>
                <CgProfile />
            </div>
            
            <p className='mt-3 text-xl text-zinc-100 font-semibold'>
                {data.username}
            </p>
            <p className='mt-1 text-normal text-zinc-300'>
                {data.email}
            </p>
            <div className='w-full mt-4 h-[1px] bg-zinc-500 hidden lg:block'></div>
        </div>

        {role === "user" && (
            <div className='w-full flex flex-col items-center justify-center sm:mt-10 md:mt-6 lg:flex hidden lg:show'>
            <Link
                to="/profile"
                className="text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 rounded transition-all duration-300"
            >
                Wishlists
            </Link>
            <Link
                to="/profile/orderHistory"
                className="text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 rounded transition-all duration-300"
            >
                Order History
            </Link>
            <Link
                to="/profile/settings"
                className="text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 rounded transition-all duration-300"
            >
                Settings
            </Link>
        </div>
        )}

        {role === "admin" && (
            <div className='w-full flex flex-col items-center justify-center sm:mt-10 md:mt-6 lg:flex hidden lg:show'>
            <Link
                to="/profile/orderHistory"
                className="text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 rounded transition-all duration-300"
            >
                Orders
            </Link>
            <Link
                to="/profile/add-book"
                className="text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 rounded transition-all duration-300"
            >
                Add Book
            </Link>
            <Link
                to="/profile/update-book"
                className="text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 rounded transition-all duration-300"
            >
                Update Book
            </Link>
            {/* Tweak the settings for the admins */}
            <Link
                to="/profile/settings"
                className="text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 rounded transition-all duration-300"
            >
                Settings
            </Link>
        </div>
        )}
        <button 
            className='bg-zinc-900 w-3/6 py-2 rounded lg:w-full mt-6 lg:mt-4 text-white font-semibold flex items-center justify-center hover:bg-white hover:text-zinc-900 transition-all duration-300'
            onClick={() => {
                dispatch(authActions.logout());
                dispatch(authActions.changeRole("user"));
                localStorage.clear("id");
                localStorage.clear("role");
                localStorage.clear("token");
                navigate("/");
            }}
        >
            Log Out <FaArrowRightFromBracket className='ms-4'/>
        </button>
    </div>
  )
}

export default Sidebar