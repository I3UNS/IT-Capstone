import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Loader from '../components/Loader/Loader'
import BookCard from '../components/BookCard/BookCard'
import SearchFilter from '../components/SearchFilter/SearchFilter'

const Books = () => {
  const [Book, setBook] = useState();
  const [FilteredGenre, setFilteredGenre] = useState();

  useEffect(() => {
    const fetch = async() => {
      const response = await axios.get(
        "http://localhost:3000/api/v1/get-all-books"
      );
      setBook(response.data.data);
      const allGenres = [response.data.data.map(
        obj => obj.genre.toLowerCase())]
      
      console.log(...allGenres)
      console.log("Set: " + [...new Set(...allGenres)])
      
      const str = JSON.stringify(...allGenres)
      const unique = str.substring(0, 4)
      console.log(unique);
      setFilteredGenre(allGenres);
    };    
    fetch();
  }, [])

const handleFilter = (e) => {
  console.log("Clicked " + e.target.checked + " " + e.target.value)
}
  
  return (
    <div className='bg-zinc-900 h-screen px-12 py-8'>
      <div className='text-yellow-100 gap-10 flex'>
        <h4 className='mt-2 text-3xl'>Books</h4>
      </div>
        {!Book && (
          <div className='flex items-center justify-center my-8 invert'>
            <Loader />{" "}
          </div>
        )}

        <div className='text-white flex flex-cols-2 gap-20'>
          <SearchFilter />
          
{/* WIP -- Dynamic loading of genre from DB */}
          <div className='hidden bg-yellow-100 p-20 text-black text-2xl'>
            {FilteredGenre && FilteredGenre.map(
              (items, i) => 
                <div 
                  className='flex flex-row-reverse'
                  key={i}>
                  <label 
                    className='text-2xl bg-gray-200 flex space-between gap-2'
                    htmlFor={i}>
                      {items}
                    <input
                      type="checkbox" 
                      name={items} 
                      id={i}
                      value={items}
                      onClick={handleFilter}/>
                  </label>
                </div>
            )}
          </div>

          <div className='my-8 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4'>
            {Book && Book.map(
              ( items, i ) => 
                <div key={i}>
                  <BookCard data={ items }/>{" "} 
                </div>
            )}
          </div>

{/* WIP -- Filter and mapping of Books based on selected genre */}
          <div className=' hidden bg-yellow-500 my-8 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4'>
            {Book && Book.filter(
              (items) => 
                items.genre.includes("fantasy") 
            ).map(
              ( filterItems, i ) => 
                <div key={i}>
                  <BookCard data={ filterItems }/>{" "} 
                </div>
            )
            }
          </div>
        </div>
    </div>
  )
}

export default Books