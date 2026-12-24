import React, { useEffect, useState } from 'react'
import Loader from '../components/Loader/Loader'
import { AiFillDelete } from "react-icons/ai";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import emptyBox from '../assets/emptybox.png';

const Cart = () => {

  const [Cart, setCart] = useState();
  const [Total, setTotal] = useState(0);
  const navigate = useNavigate();
  const headers = { 
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get(
        "https://it-capstone-jlxl.onrender.com/api/v1/get-user-cart",
        { headers }
      );
      setCart(response.data.data);
    };
    fetch();
  }, [Cart]);

  const handleTrackCartInteraction = async (bookId, type) => {

    const mappedIds = Cart.map((items) => items._id);

    const res = await fetch("https://it-capstone-jlxl.onrender.com/api/v1/track-interactions", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId: headers.id,
        bookId: mappedIds,
        type: 'purchased'
      })
    }
  );

    if(!res.ok){
            const errText = await res.text();
            throw new Error(`HTTP ${res.status}: ${errText || res.statusText}`)
        }
  };

  const deleteItem = async (bookid) => {
    const response = await axios.put(
      `https://it-capstone-jlxl.onrender.com/api/v1/delete-from-cart/${bookid}`,
      {},
      { headers }
    );
    alert(response.data.message);
  };

  useEffect(() => {
    if (Cart && Cart.length > 0){
      let total = 0;
      Cart.map((items) => {
        total += items.price;
      });
      setTotal(total);
      total = 0;
    }
  }, [Cart])

  const placeOrder = async () => {
    await handleTrackCartInteraction();
    console.log("Success")
    try {
      const response = await axios.post(
      "https://it-capstone-jlxl.onrender.com/api/v1/place-order",
      { order: Cart },
      { headers }
    );
    alert(response.data.message);
    navigate("/profile/orderHistory");
    } catch (error) {
      console.log(error);
    };
};
    
  
  return (
    <div className='px-4 py-8 h-screen bg-zinc-900'>
      {!Cart && (
        <div className='flex items-center justify-center w-full h-[100%]'>
          <Loader />
        </div>
      )}
      {Cart && Cart.length === 0 && (
        <div className='h-screen bg-zinc-900'>
          <div className='flex items-center justify-center flex-col h-full'>
            <h1 className='text-5xl lg:text-6xl font-semibold text-zinc-400'>
              Empty Cart
            </h1>
              <img src={emptyBox} alt="empty box" className='scale-[50%] brightness-[50%]'/>
          </div>
        </div>
      )}
      {Cart && Cart.length > 0 && (
        <div className='p-4 bg-zinc-900'>
          <h1 className='mb-8 text-3xl sm:text-5xl font-semibold text-zinc-400 text-center sm:text-start'>
            Your Cart
          </h1>

          <div className='h-100 w-full sm:h-120 overflow-y-scroll'>
            {Cart.map((items, i) => (
              <div 
              className='flex justify-between items-center gap-4 p-4 my-4 w-full bg-zinc-800 rounded'
              key={i}
              >
                <img 
                  src={items.url} 
                  alt="/"
                  className='h-[8vh] md:h-[16vh] object-cover brightness-[75%]' 
                  />
                <div className='w-full sm:ms-10'>
                  <h1 className='mt-2 md:mt-0 text-l sm:text-2xl font-semibold text-zinc-100 text-start'>
                    {items.title}
                  </h1>
                  <div className='hidden sm:block'>
                    <p className='mt-2 text-xs sm:text-xl text-zinc-300'>
                      {items.desc.slice(0, 75)}...
                    </p>
                  </div>
                </div>
                <div className='flex flex-col items-center justify-between gap-6 w-full md:w-auto'>
                  <h2 className='flex text-2xl sm:text-3xl font-semibold text-zinc-100'>
                    ${items.price}
                  </h2>
                  <button
                    className='p-2 border border-red-700 text-red-700 bg-red-100 rounded scale-[150%] hover:cursor-pointer'
                    onClick={() => deleteItem(items._id)}
                    >
                    <AiFillDelete />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        )}

        {Cart && Cart.length > 0 && (
          <div className='flex flex-col items-center sm:items-end justify-center p-4 mt-4 w-full border-t-4 border-zinc-400'>
            <div className='px-8 py-2 sm:px-8 sm:py-4 mt-2 bg-zinc-800 rounded'>
              <h1 className='text-2xl sm:text-3xl text-zinc-200 font-semibold'>
                Total Amount
              </h1>
            </div>
            <div className='flex items-center justify-between py-4 text-xl text-zinc-200'>
              <h2 className='me-12'>{Cart.length} books</h2> 
              <h2 className='ms-12'>$ {Total}</h2>
            </div>
            <div className='mt-4 sm:w-[13%]'>
              <button 
                className='flex justify-center px-8 py-2 sm:p-4 w-full font-semibold bg-zinc-300 rounded hover:text-gray-200 hover:bg-zinc-800 transition-all duration-300'
                onClick={placeOrder}
              >
                Checkout
              </button>
            </div>
          </div>
        )}
    </div>
  )
}

export default Cart