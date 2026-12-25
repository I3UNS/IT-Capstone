import axios from 'axios'
import React, { useEffect, useState } from 'react'
import BookCard from '../BookCard/BookCard'
import Loader from '../Loader/Loader'

const Wishlists = () => {

  const [WishlistBook, setWishlistBook] = useState()

  const headers = { 
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get(
        "https://it-capstone-jlxl.onrender.com/api/v1/get-user-wishlist",  
        { headers }
      )
      setWishlistBook(response.data.data);
      
    };
    fetch();
  }, [WishlistBook]);
  
  return (
    <div className='h-screen'>
      {!WishlistBook && (
        <div className='flex items-center justify-center w-full h-[100%]'>
          <Loader />
        </div>
      )}
        {WishlistBook && WishlistBook.length === 0 && 
          <div className='flex items-center justify-center text-5xl text-zinc-400 font-semibold w-full h-[100%]'>
            Your wishlist will show up here
          </div>
        }
        
      <div className='grid grid-cols-2 sm:grid-cols-4 gap-4 px-2 h-auto overflow-y-scroll'>
        {WishlistBook &&
          WishlistBook.map((items, i) => (
            <div key={i}>
              <BookCard data={items} wishlist={true} />
            </div>
          ))
        }
      </div>
    </div>
    
  )
}

export default Wishlists