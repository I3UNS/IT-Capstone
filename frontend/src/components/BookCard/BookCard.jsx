import React from 'react'
import { Link } from 'react-router-dom'
import { GoBookmarkSlash } from "react-icons/go";
import axios from 'axios';

const BookCard = ({data, wishlist}) => {

  const headers = { 
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
    bookid: data._id
  };

  const handleRemoveBook = async () => {
    const response = await axios.put(
      "http://localhost:3000/api/v1/delete-book-from-wishlist",
      {},
      { headers }
    );
    alert(response.data.message);
    
  }

  return (
    <div className='bg-zinc-900 rounded p-4 sm:p-2 flex flex-col hover:bg-zinc-800 transition-all duration-300'>
        <Link to={`/book-details/${data._id}`}>
            <div className='text-white h-[35vh] sm:h-[40vh] max-h-[65vh]'>
                <div className='rounded flex items-center justify-center'>
                    <img 
                      src={data.url} 
                      alt="/" 
                      className='h-[20vh] md:h-[25vh] border-b-16 border-r-14 brightness-[70%] rounded border-zinc-600 object-cover'/>
                </div>
                <h2 className='mt-4 text-l font-semibold'>{data.title}</h2>
                <p className='mt-2 text-zinc-400 text-xs font-semibold'>{data.author}</p>
                <p className='mt-2 text-zinc-400 font-semibold text-xl'>${data.price}</p>
            </div>
        </Link>
        {wishlist && (
          <button 
            className='w-full bg-red-400 text-2xl mt-4 px-4 py-2 rounded text-black hover:bg-white'
            onClick={handleRemoveBook}
          >
            <GoBookmarkSlash className='w-full'/>
          </button>
        )}
    </div>
  )
}

export default BookCard