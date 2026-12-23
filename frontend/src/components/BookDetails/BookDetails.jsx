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
        `http://localhost:3000/api/v1/get-book-by-id/${id}`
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
    const res = await fetch("http://localhost:3000/api/v1/track-interactions", {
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
      "http://localhost:3000/api/v1/add-book-to-wishlist", 
      {}, 
      { headers }
    )
    alert(response.data.message);
  };
  const handleCart = async () => {
    const response = await axios.put(
      "http://localhost:3000/api/v1/add-to-cart",
      {},
      { headers }
    )
    alert(response.data.message);
    navigate("/books");
  };

  const handleDelete = async () => {
    const response = await axios.delete(
      "http://localhost:3000/api/v1/delete-book",
      { headers }
    )
    alert(response.data.message);
    navigate("/books");
  };

  return (
    <>
        {Book && (
            <div className='px-6 h-full sm:h-screen md:px-12 py-8 bg-zinc-900 flex flex-col md:flex-row items-center justify-center gap-8'>
                <div className='w-full lg:w-[30%]'>
                  <div className='bg-zinc-800 p-6 sm:p-4 rounded gap-8 flex flex-col sm:flex-row items-center sm:justify-around rounded-2xl'>
                    <img 
                      src={Book.url} 
                      alt="/" 
                      className='h-[30vh] lg:h-[50vh] lg:w-[120vh] brightness-[70%] rounded-xl'
                    />
                    {isUserLoggedIn === true && role ==="user" && (
                      <div className='grid grid-cols-2 sm:flex sm:flex-col gap-4 sm:mb-[70%] -mr-30'>
                        <button 
                          className='bg-zinc-200 rounded-full text-3xl p-4 hover:text-blue-600 hover:scale-[110%] transition-all duration-300'
                          onClick={() =>{
                            handleWishlist();
                            handleTrackWishlistInteraction();
                          }}
                        >
                          <CiBookmark />
                        </button>
                        <button 
                          className='bg-zinc-200 rounded-full text-3xl p-4 hover:text-blue-600 hover:scale-[110%] transition-all duration-300 sm:mt-4'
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
                          className='bg-zinc-200 rounded-full text-3xl p-4 hover:text-blue-600 hover:scale-[110%] transition-all duration-300'>
                          <FaRegEdit />
                        </Link>
                        <button 
                          className='bg-zinc-200 rounded-full text-3xl p-4 hover:text-blue-600 hover:scale-[110%] transition-all duration-300 sm:mt-4'
                          onClick={handleDelete}>
                          <MdDeleteOutline /> 
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className='p-4 w-full lg:w-3/6 sm:ms-[7%]'>
                    <h1 className='text-2xl text-zinc-300 font-semibold sm:text-4xl'>{Book.title}</h1>
                    <p className='text-zinc-400 mt-1 text-xl'>by <span className='text-zinc-300'>{Book.author}</span></p>
                    <p className='text-zinc-400 mt-4 text-xl'>Genres: <span className='text-zinc-300'>{Book.genre.join(", ")}</span></p>
                    <p className='text-zinc-500 mt-4 text-xl'>{Book.desc}</p>
                    <p className='text-zinc-100 mt-4 text-3xl font-semibold'>${Book.price}</p>
                </div>
            </div>    
        )}
        {!Book && 
            <div className="h-screen bg-zinc-900 flex items-center justify-center">
                <Loader />{" "}
            </div>
        }
    </>
  )
}

export default BookDetails;