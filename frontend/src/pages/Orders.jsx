import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Loader from '../components/Loader/Loader';
import { Link } from 'react-router-dom';
import { IoMdCheckmark } from "react-icons/io";
import { FaExternalLinkAlt } from "react-icons/fa";
import UserDetails from './UserDetails';

const Orders = () => {
  const [Order, setOrder] = useState()
  const [Option, setOption] = useState(-1);
  const [Value, setValue] = useState({ status: "Order Placed" });
  const [UserDiv, setUserDiv] = useState("hidden");
  const [UserDivData, setUserDivData] = useState()

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  }

  useEffect(() => {
    const fetch = async() => {
      const response = await axios.get("https://it-capstone-jlxl.onrender.com/api/v1/get-all-orders", 
        { headers }
      );
      setOrder(response.data.data);
    }
    fetch();
  }, [])
  
  const handleStatusUpdate = (e) => {
    const { value } = e.target;
    setValue({ status: value });
  };

  const submitUpdates = async (i) => {
    const id = Order[i]._id;
    const response = await axios.put(
      `https://it-capstone-jlxl.onrender.com/api/v1/update-order-status/${id}`,
      Value, 
      { headers }
    );
    alert(response.data.message);
  };

  return (
    <>
      {!Order && (
        <div className='flex items-center justify-center h-[100%]'><Loader /></div>
      )}

     {Order && Order.length > 0 && (
      <div className='p-0 md:p-4 h-[100%] text-zinc-100'>
        <h1 className='mb-8 text-3xl md:text-5xl font-semibold text-zinc-500'>
          Orders
        </h1>

        <div className='h-50 sm:h-120 w-full overflow-scroll'>
          <div className='flex gap-2 p-4 mt-4 w-full font-semibold border-b-4 border-zinc-400 bg-zinc-800 rounded'>
            <div className='w-[3%]'>
              <h1 className='text-center'>Sr.</h1>
            </div>
            <div className='w-[32%] sm:w-[22%]'>
              <h1 className='text-center'>Books</h1>
            </div>
            <div className='w-[45%] hidden sm:block'>
              <h1 className='text-center'>Description</h1>
            </div>
            <div className='w-[4%]'>
              <h1 className='text-center'>Price</h1>
            </div>
            <div className='w-[48%] sm:w-[20%]'>
              <h1 className='text-center'>Status</h1>
            </div>
            <div className='w-none md:w-[5%]'>
              <h1 className='text-center'>User</h1>
            </div>
          </div>

          {Order.map(
            (items, i) => 
              <div className='flex gap-2 p-4 w-full rounded bg-zinc-800 hover:bg-zinc-900'>
                <div className='w-[3%]'>
                  <h1 className='font-bold text-center'>{i+1}</h1>
                </div>
                <div className='w-[40%] md:w-[22%] hover:text-blue-500 hover:font-semibold hover:cursor-pointer transition-all duration-300'>
                  <Link
                    to={`/book-details/${items.book._id}`}
                  >
                    {items.book.title}
                  </Link>
                </div>
                <div className='w-0 md:w-[45%] hidden md:block'>
                  <h1>{items.book.desc.slice(0, 50)}</h1>
                </div>
                <div className='w-[17%] md:w-[9%]'>
                  <h1>{items.book.price}</h1>
                </div>
                <div className='w-[30%] md:w-[16%] '>
                  <h1 className='font-semibold'>
                    <button 
                      className='hover:scale-105 hover:cursor-pointer transition-all duration-300'
                      onClick={() => setOption(i)}>
                      {items.status === "Order Placed" ? (
                        <div className='text-zinc-200'>{items.status}</div>
                      ) : items.status === "Out for Delivery" ? (
                        <div className='text-yellow-500'>{items.status}</div>
                      ) : items.status === "Cancelled" ? (
                        <div className='text-red-500'>{items.status}</div>
                      ) : (
                        <div className='text-green-500'>{items.status}</div>
                      )}
                    </button>
                  </h1>

                  <div className={`${Option === i ? "flex" : "hidden"} flex flex-col gap-4 mt-4`}>
                    <select 
                      name="status" 
                      id="" 
                      className='p-2 w-[90%] text-center bg-zinc-600 rounded appearance-none'
                      onChange={handleStatusUpdate}
                      value={Value.status}>
                      {[
                        "Order Placed",
                        "Out for Delivery",
                        "Delivered",
                        "Cancelled",
                      ].map((items, i) => (
                        <option 
                        className='p-4'
                        value={items} 
                        key={i}>
                            {items}
                        </option>
                      ))}
                    </select>
                    <button
                      className='block mx-auto scale-[150%] hover:text-green-500 hover:cursor-pointer transition-all duration-300'
                      onClick={() => {
                        setOption(-1);
                        submitUpdates(i);
                      }}>
                      <IoMdCheckmark />
                    </button>
                  </div>
                </div>
                    
                <button 
                className='flex flex-col-reverse items-center gap-2 hover:text-blue-500 hover:cursor-pointer transition-all duration-300'
                onClick={() => {
                  setUserDiv("fixed");
                  setUserDivData(items.user);
                }}>
                <h1>Details </h1>
                <FaExternalLinkAlt />
                </button>
              </div>
          )}
        </div>

        {UserDivData && (
          <UserDetails
            UserDivData={UserDivData}
            UserDiv={UserDiv}
            setUserDiv={setUserDiv}
          />
        )}
      </div>
    )}
    </>
  )
}

export default Orders