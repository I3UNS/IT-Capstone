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
      "https://it-capstone-jlxl.onrender.com/api/v1/delete-book-from-wishlist",
      {},
      { headers }
    );
    alert(response.data.message);
    
  }

  return (
    <div className='flex flex-col p-4 sm:p-2 bg-zinc-900 hover:bg-zinc-800 transition-all duration-300 rounded'>
        <Link to={`/book-details/${data._id}`}>
            <div className='text-white h-[35vh] sm:h-[40vh] max-h-[65vh]'>
                <div className='flex items-center justify-center rounded'>
                    <img 
                      src={data.url} 
                      alt="/" 
                      className='border-b-16 border-r-14 border-zinc-600 object-cover h-[20vh] md:h-[25vh] brightness-[70%] rounded'/>
                </div>
                <h2 className='mt-4 text-l font-semibold'>{data.title}</h2>
                <p className='mt-2 text-xs text-zinc-400 font-semibold'>{data.author}</p>
                <p className='mt-2 text-xl text-zinc-400 font-semibold'>${data.price}</p>
            </div>
        </Link>
        {wishlist && (
          <button 
            className='px-4 py-2 mt-4 text-2xl text-black bg-red-400 hover:bg-white w-full rounded'
            onClick={handleRemoveBook}
          >
            <GoBookmarkSlash className='w-full'/>
          </button>
        )}
    </div>
  )
}

export default BookCard