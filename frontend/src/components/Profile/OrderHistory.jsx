import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Loader from '../Loader/Loader';
import { Link } from 'react-router-dom';

const OrderHistory = () => {
  const [History, setHistory] = useState()
  const headers = { 
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetch = async() => {
      const response = await axios.get("https://it-capstone-jlxl.onrender.com/api/v1/get-order-history", 
        { headers }
      );
      setHistory(response.data.data);
      console.log(response.data.data)
    };
    fetch();
  }, [])
  
  return (
    <>
     {!History && (
      <div className='flex items-center justify-center h-[100%]'>
        <Loader />
      </div>
      )}

     {History && History.length === 0 && (
      <div className='p-4 h-[80vh] text-zinc-100'>
        <div className='flex flex-col items-center justify-center h-[100%]'>
          <h1 className='mb-8 text-3xl sm:text-5xl text-zinc-500 font-semibold text-center'>
            Your order history will show up here
          </h1>
        </div>
      </div>
     )}

     {History && History.length > 0 && 
     (
      <div className='p-0 md:p-4 h-[100%] text-zinc-100'>
          <h1 className='mb-8 text-3xl md:text-5xl text-zinc-500 font-semibold'>
            Your Order History
          </h1>
          <div className='flex gap-2 py-2 px-4 mt-4 w-full bg-zinc-800 rounded'>
            <div className='w-[3%]'>
              <h1 className='text-center'>Sr.</h1>
            </div>
            <div className='w-[22%]'>
              <h1 className='text-center'>Books</h1>
            </div>
            <div className='w-[45%]'>
              <h1 className='text-center'>Description</h1>
            </div>
            <div className='w-[9%]'>
              <h1 className='text-center'>Price</h1>
            </div>
            <div className='w-[16%]'>
              <h1 className='text-center'>Status</h1>
            </div>
            <div className='w-none md:w-[5%] hidden md:block'>
              <h1 className='text-center'>Mode</h1>
            </div>
          </div>

        {History && History.map((items, i) => 
          <div className='flex gap-4 py-2 px-4 w-full bg-zinc-800 hover:bg-zinc-900 hover:cursor-pointer rounded'>
            <div className='w-[3%]'>
              <h1 className='text-center'>{i + 1}</h1>
            </div>
            <div className='w-[22%]'>
              <Link
                to={`/book-details/${items.book._id}`}
                className="hover:text-blue-300"
              >
                {items.book.title}
              </Link>
            </div>
            <div className='w-[45%]'>
              <h1 className=''>{items.book.desc.slice(0, 50)}...</h1>
            </div>
            <div className='w-[9%]'>
              <h1 className=''>${items.book.price}</h1>
            </div>
            <div className='w-[16%]'>
              <h1 className='text-green-500 font-semibold'>
                {items.status === "Order placed" ? (
                  <div className='text-yellow-500'>{items.status}</div>
                ) : items.status === "Cancelled" ? (
                  <div className='text-red-500'>{items.status}</div>
                ) : (
                  items.status
                )}
              </h1>
            </div>
            <div className='w-none md:w-[5%] hidden md:block'>
                <h1 className='text-sm text-zinc-400'>COD</h1>
            </div>
          </div>
        )}
      </div>
      )}
    </>
  )
}

export default OrderHistory