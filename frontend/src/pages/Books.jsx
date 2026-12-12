import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Loader from '../components/Loader/Loader'
import BookCard from '../components/BookCard/BookCard'
import SearchBar from '../components/SearchBar/SearchBar'
import { IoMdCheckmark } from "react-icons/io";

const Books = () => {
  const [Book, setBook] = useState();

  useEffect(() => {
    const fetch = async() => {
      const response = await axios.get(
        "http://localhost:3000/api/v1/get-all-books"
      );
      setBook(response.data.data);
      console.log(response.data.data);
    };
    fetch();
  }, [])

// URGENT: Functionality pending
  const handleSelectedGenre = () => {};
  const handleSelectedAuthors = () => {};
  const handlePrices = () => {};
  
  return (
    <div className='bg-zinc-900 h-full px-12 py-8'>
      <h4 className='text-zinc-300 font-semibold m-6 text-3xl'>Books</h4>
      <div className='gap-10 flex justify-between'>
        <div className='flex flex-col gap-2 h-screen text-zinc-200 text-xl bg-zinc-800 px-8 py-4 rounded'>
          <div className='relative mb-14 mt-2'><SearchBar /></div>

          <div className='py-4'>
            <h2 className='underline font-semibold mb-2'>Genres</h2>
            <div className='overflow-y-scroll h-64 p-4'>
              {[
                "Action", "Adventure", "Drama", 
                "Fantasy", "Thriller", "Romance", 
                "Comedy", "Philosophy", "Others"
                ].map((items, i) => (
                <div className='px-2' key={i}>
                  <label className='flex gap-2'>
                      <input 
                      type="checkbox" 
                      name="genre" 
                      value={items} 
                      id=""
                      onClick="{}"/>
                      {items}
                  </label>                            
                </div>
            ))}
            </div>

            <h2 className='underline font-semibold mb-2 mt-6'>Authors</h2>
            <div className='overflow-y-scroll h-64 p-4'>
              {Book && Book.map(
                (items, i) =>
                <div className='px-2' key={i}>
                  <label className='flex gap-2'>
                      <input 
                      type="checkbox" 
                      name="author" 
                      value={items.author} 
                      id=""
                      onClick="{}"/>
                      {items.author}
                  </label>                            
                </div>
              )}
            </div>

            <h2 className='underline font-semibold mb-2 mt-6'>Prices</h2>

            <div className={`flex mt-4`}>
              <select 
                name="status" 
                id="" 
                className='bg-gray-800 p-2 rounded'
                onChange={"handleStatusUpdate"}
                value={"Value.status"}>
                {[
                  "Low to High Price",
                  "High to Low Price",
                  "Relevant",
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
                className='mx-4 hover:text-green-500 hover:cursor-pointer transition-all duration-300'
                onClick={() => {""}}>
                <IoMdCheckmark />
              </button>
            </div>

          </div>

        </div>
        {!Book && (
          <div className='flex items-center justify-center my-8'>
            <Loader />{" "}
          </div>
        )}        
        <div className='grid grid-cols-1 w-[100%] sm:grid-cols-3 md:grid-cols-4 gap-4'>
          {Book && Book.map(
            ( items, i ) => 
              <div key={i}>
                <BookCard data={ items }/>{" "} 
              </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Books