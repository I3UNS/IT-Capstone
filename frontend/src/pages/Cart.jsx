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
        "http://localhost:3000/api/v1/get-user-cart",
        { headers }
      );
      setCart(response.data.data);
    };
    fetch();
  }, [Cart]);

  const handleTrackCartInteraction = async (bookId, type) => {

    const mappedIds = Cart.map((items) => items._id);

    const res = await fetch("http://localhost:3000/api/v1/track-interactions", {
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
      `http://localhost:3000/api/v1/delete-from-cart/${bookid}`,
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
      "http://localhost:3000/api/v1/place-order",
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
    <div className='bg-zinc-900 px-4 py-8 h-screen'>
      {!Cart && (
        <div className='w-full h-[100%] flex items-center justify-center'>
          <Loader />
        </div>
      )}
      {Cart && Cart.length === 0 && (
        <div className='h-screen bg-zinc-900'>
          <div className='h-full flex items-center justify-center flex-col'>
            <h1 className='text-5xl lg:text-6xl font-semibold text-zinc-400'>
              Empty Cart
            </h1>
              <img src={emptyBox} alt="empty box" className='scale-[50%] brightness-[50%]'/>
          </div>
        </div>
      )}
      {Cart && Cart.length > 0 && (
        <div className='bg-zinc-900 p-4'>
          <h1 className='text-3xl sm:text-5xl font-semibold text-zinc-400 mb-8 text-center sm:text-start'>
            Your Cart
          </h1>

          <div className='overflow-y-scroll h-100 w-full sm:h-120'>
            {Cart.map((items, i) => (
              <div 
              className='w-full my-4 rounded flex p-4 bg-zinc-800 justify-between items-center gap-4'
              key={i}
              >
                <img 
                  src={items.url} 
                  alt="/"
                  className='h-[8vh] md:h-[16vh] object-cover brightness-[75%]' 
                  />
                <div className='w-full sm:ms-10'>
                  <h1 className='text-l sm:text-2xl text-zinc-100 font-semibold text-start mt-2 md:mt-0'>
                    {items.title}
                  </h1>
                  <div className='hidden sm:block'>
                    <p className='text-xs sm:text-xl text-zinc-300 mt-2'>
                      {items.desc.slice(0, 75)}...
                    </p>
                  </div>
                </div>
                <div className='flex flex-col gap-6 w-full md:w-auto items-center justify-between'>
                  <h2 className='text-zinc-100 text-2xl sm:text-3xl font-semibold flex'>
                    ${items.price}
                  </h2>
                  <button
                    className='bg-red-100 text-red-700 border border-red-700 rounded p-2 scale-[150%] hover:cursor-pointer'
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
          <div className='mt-4 w-full p-4 flex flex-col items-center sm:items-end justify-center border-t-4 border-zinc-400'>
            <div className='px-8 py-2 sm:px-8 sm:py-4 bg-zinc-800 rounded mt-2'>
              <h1 className='text-2xl sm:text-3xl text-zinc-200 font-semibold'>
                Total Amount
              </h1>
            </div>
            <div className='py-4 flex items-center justify-between text-xl text-zinc-200'>
              <h2 className='me-12'>{Cart.length} books</h2> 
              <h2 className='ms-12'>$ {Total}</h2>
            </div>
            <div className='sm:w-[13%] mt-4'>
              <button 
                className='bg-zinc-300 rounded px-8 py-2 sm:p-4 flex justify-center w-full font-semibold hover:text-gray-200 hover:bg-zinc-800 transition-all duration-300'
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