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
    <div className='flex flex-col items-center justify-around p-4 bg-zinc-800 h-[100%] border-b-6 border-zinc-600 sm:border-b-0 rounded'>
        <div className='flex flex-col items-center justify-center'>
            
            <div className='p-2 m-10 scale-700'>
                <CgProfile />
            </div>
            
            <p className='mt-3 text-xl text-zinc-100 font-semibold'>
                {data.username}
            </p>
            <p className='mt-1 text-normal text-zinc-300'>
                {data.email}
            </p>
            <div className='mt-4 w-full h-[1px] bg-zinc-500 hidden lg:block'></div>
        </div>

        {role === "user" && (
            <div className='flex lg:flex flex-col items-center justify-center sm:mt-10 md:mt-6 w-full hidden lg:show'>
            <Link
                to="/profile"
                className="py-2 text-zinc-100 font-semibold w-full text-center hover:bg-zinc-900 transition-all duration-300 rounded"
            >
                Wishlists
            </Link>
            <Link
                to="/profile/orderHistory"
                className="py-2 text-zinc-100 font-semibold w-full text-center hover:bg-zinc-900 transition-all duration-300 rounded"
            >
                Order History
            </Link>
            {/* <Link
                to="/profile/settings"
                className="text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 rounded transition-all duration-300"
            >
                Settings
            </Link> */}
        </div>
        )}

        {role === "admin" && (
            <div className='flex lg:flex flex-col items-center justify-center sm:mt-10 md:mt-6 w-full hidden lg:show'>
                <Link
                    to="/profile"
                    className="py-2 text-zinc-100 font-semibold w-full text-center hover:bg-zinc-900 transition-all duration-300 rounded"
                >
                    Orders
                </Link>
                <Link
                    to="/profile/add-book"
                    className="py-2 text-zinc-100 font-semibold w-full text-center hover:bg-zinc-900 transition-all duration-300 rounded"
                >
                    Add Book
                </Link>
                {/* Tweak the settings for the admins */}
                {/* <Link
                    to="/profile/settings"
                    className="text-zinc-100 font-semibold w-full py-2 text-center hover:bg-zinc-900 rounded transition-all duration-300"
                >
                    Settings
                </Link> */}
            </div>
        )}
        <button 
            className='flex items-center justify-center py-2 mt-6 lg:mt-4 w-3/6 lg:w-full text-white font-semibold bg-zinc-900 hover:bg-white hover:text-zinc-900  transition-all duration-300 rounded-xl'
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