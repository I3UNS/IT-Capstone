import React from 'react'
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom'


const MobileNav = () => {

  const role = useSelector((state) => state.auth.role );

  return (
    <div className='px-2 py-6 sm:p-0 bg-zinc-800 sm:bg-inherit'>
        {role === "user" && (
            <div className='flex items-center justify-between mt-4 w-full lg:hidden'>
        <Link
            to="/profile"
            className="text-zinc-100 font-semibold text-center w-full hover:bg-zinc-900 transition-all duration-300 rounded"
        >
            Wishlists
        </Link>
        <Link
            to="/profile/orderHistory"
            className="text-zinc-100 font-semibold text-center w-full hover:bg-zinc-900 transition-all duration-300 rounded"
        >
            Order History
        </Link>
        {/* <Link
            to="/profile/settings"
            className="text-zinc-100 font-semibold w-full  text-center hover:bg-zinc-900 rounded transition-all duration-300"
        >
            Settings
        </Link> */}
    </div>
        )}

        {role === "admin" && (
            <div className='flex items-center justify-between mt-4 w-full lg:hidden'>
        <Link
            to="/profile"
            className="text-zinc-100 font-semibold text-center w-full hover:bg-zinc-900 transition-all duration-300 rounded"
        >
            Orders
        </Link>
        <Link
            to="/profile/add-book"
            className="text-zinc-100 font-semibold text-center w-full hover:bg-zinc-900 transition-all duration-300 rounded"
        >
            Add Book
        </Link>
        {/* <Link
            to="/profile/settings"
            className="text-zinc-100 font-semibold w-full  text-center hover:bg-zinc-900 rounded transition-all duration-300"
        >
            Settings
        </Link> */}
    </div>
        )}
    </div>
  )
}

export default MobileNav