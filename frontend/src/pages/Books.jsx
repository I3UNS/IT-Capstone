import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Loader from '../components/Loader/Loader'
import BookCard from '../components/BookCard/BookCard'
import SearchFilter from '../components/SearchFilter/SearchFilter'
import SearchBar from '../components/SearchBar/SearchBar'

const Books = () => {
  const [Book, setBook] = useState();
  const [FilteredGenre, setFilteredGenre] = useState();
  const [Options, setOptions] = useState();
  const [FilteredOptions, setFilteredOptions] = useState();

  useEffect(() => {
    const fetch = async() => {
      const response = await axios.get(
        "http://localhost:3000/api/v1/get-all-books"
      );
      setBook(response.data.data);
      
      // Genres are grabbed from the database and dynamically updated on the mapped list (FilteredGenres)
      const allGenres = [response.data.data.map(
        obj => obj.genre.toLowerCase())]
      const genresList = [JSON
                                .stringify(...new Set(...allGenres))]
                                .join("")
                                .replaceAll(/[^a-zA-Z,]/g, "")
                                      .split(",")
                                      .map(
                                        word => 
                                          word.charAt(0).toUpperCase() + word.slice(1))
      setFilteredGenre(genresList)
    };    
    fetch();
  }, [])
  
  const handleOptions = (e) => {
    const target = e.target;
    const value = target.type === "checkbox" ? target.checked : target.value;
    const name = target.name; 
    setOptions(values => ({...values, [name]: value}))
    const index = Object.entries(Options)
                        .filter(([key, value]) => value === true)
                        .map(([key]) => key)
    console.log(index);
    setFilteredOptions(index);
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
        <div className='bg-zinc-800 mt-4 mb-4 p-8 rounded-xl'>
          <SearchBar />
          <h2 className='text-2xl mt-4 mb-4'>Filter by Categories</h2>
          <h2 className='text-xl mt-4 mb-4 underline underline-offset-3'>Genres</h2>
          
          {FilteredGenre && FilteredGenre.map(
          (items, i) => 
            <div 
              className='flex flex-col' 
              key={i}>
              <label className="flex space-between gap-2" htmlFor="">
                <input 
                  type="checkbox" 
                  name={items} 
                  id="action"
                  onChange={handleOptions}
                />
                {items}
              </label>

            </div>
          )}
          
              <div>
                <h2>Options: </h2>
                {FilteredOptions && FilteredOptions.map(
                  (options, i) => 
                  <div 
                    key={i}
                    className='text-2xl p-6 rounded bg-zinc-700'>
                    {options}
                  </div>
                )}

                <div>
                  {Book && Book
                                .filter(book => Object.values(book.genre.toLowerCase().includes(FilteredOptions)))
                                .map(
                                      ( items, i ) => 
                                        <div key={i}>
                                          <BookCard data={ items }/>{" "} 
                                        </div>
                                    )}
                </div>
              </div>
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