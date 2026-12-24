import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios';
import Loader from '../Loader/Loader';
import { CiBookmark } from "react-icons/ci";
import { FaCartShopping, FaDeleteLeft } from "react-icons/fa6";
import { useSelector } from 'react-redux';
import { FaRegEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";

const BookDetails = () => {
    const { id } = useParams();    
    const navigate = useNavigate();
    const [Book, setBook] = useState();
    const isUserLoggedIn = useSelector((state) => state.auth.isLoggedIn);
    const role = useSelector((state) => state.auth.role);
    
  useEffect(() => {
    const fetch = async() => {
      const response = await axios.get(
        `https://it-capstone-jlxl.onrender.com/api/v1/get-book-by-id/${id}`
      );      
      setBook(response.data.data);
    };    
    fetch();
  }, []);

  const headers = { 
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
    bookid: id,
  };

  const handleTrackWishlistInteraction = async (bookId, type) => {
    const res = await fetch("https://it-capstone-jlxl.onrender.com/api/v1/track-interactions", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId: headers.id,
        bookId: headers.bookid,
        type: 'wishlist'
      })
    });

    if(!res.ok){
            const errText = await res.text();
            throw new Error(`HTTP ${res.status}: ${errText || res.statusText}`)
        }
  };

  const handleWishlist = async () => {
    const response = await axios.put(
      "https://it-capstone-jlxl.onrender.com/api/v1/add-book-to-wishlist", 
      {}, 
      { headers }
    )
    alert(response.data.message);
  };
  const handleCart = async () => {
    const response = await axios.put(
      "https://it-capstone-jlxl.onrender.com/api/v1/add-to-cart",
      {},
      { headers }
    )
    alert(response.data.message);
    navigate("/books");
  };

  const handleDelete = async () => {
    const response = await axios.delete(
      "https://it-capstone-jlxl.onrender.com/api/v1/delete-book",
      { headers }
    )
    alert(response.data.message);
    navigate("/books");
  };

  return (
    <>
        {Book && (
            <div className='flex flex-col md:flex-row items-center justify-center gap-8 px-6 md:px-12 py-8 h-full sm:h-screen bg-zinc-900'>
                <div className='w-full lg:w-[30%] px-10'>
                  <div className='flex flex-col sm:flex-row items-center sm:justify-around gap-8 p-6 sm:p-4 bg-zinc-800 rounded-2xl'>
                    <img 
                      src={Book.url} 
                      alt="/" 
                      className='brightness-[70%] h-[30vh] lg:h-[50vh] lg:w-[120vh] rounded-xl'
                    />
                    {isUserLoggedIn === true && role ==="user" && (
                      <div className='grid grid-cols-2 sm:flex sm:flex-col gap-4 sm:mb-[70%] -mr-30'>
                        <button 
                          className='p-4 text-3xl hover:text-blue-600 hover:scale-[110%] transition-all duration-300 bg-zinc-200 rounded-full'
                          onClick={() =>{
                            handleWishlist();
                            handleTrackWishlistInteraction();
                          }}
                        >
                          <CiBookmark />
                        </button>
                        <button 
                          className='p-4 sm:mt-4 text-3xl hover:text-blue-600 hover:scale-[110%] transition-all duration-300 bg-zinc-200 rounded-full'
                          onClick={handleCart}
                        >
                          <FaCartShopping /> 
                        </button>
                      </div>
                    )}

                    {isUserLoggedIn === true && role ==="admin" && (
                      <div className='grid grid-cols-2 sm:flex sm:flex-col gap-4 sm:mb-[70%] -mr-30'>
                        <Link
                          to={`/updateBook/${id}`} 
                          className='p-4 text-3xl hover:text-blue-600 hover:scale-[110%] transition-all duration-300 bg-zinc-200 rounded-full'>
                          <FaRegEdit />
                        </Link>
                        <button 
                          className='p-4 sm:mt-4 text-3xl hover:text-blue-600 hover:scale-[110%] transition-all duration-300 bg-zinc-200 rounded-full'
                          onClick={handleDelete}>
                          <MdDeleteOutline /> 
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className='p-4 sm:ms-[7%] w-full lg:w-3/6'>
                    <h1 className='text-2xl sm:text-4xl text-zinc-300 font-semibold'>{Book.title}</h1>
                    <p className='mt-1 text-xl text-zinc-400'>by <span className='text-zinc-300'>{Book.author}</span></p>
                    <p className='mt-4 text-xl text-zinc-400'>Genres: <span className='text-zinc-300'>{Book.genre.join(", ")}</span></p>
                    <p className='mt-4 text-xl text-zinc-500'>{Book.desc}</p>
                    <p className='mt-4 text-3xl text-zinc-100 font-semibold'>${Book.price}</p>
                </div>
            </div>    
        )}
        {!Book && 
            <div className="flex items-center justify-center h-screen bg-zinc-900">
                <Loader />{" "}
            </div>
        }
    </>
  )
}

export default BookDetails;