import React, { useEffect, useState } from 'react'
import Loader from '../components/Loader/Loader'
import BookCard from '../components/BookCard/BookCard'
import emptybox from '../assets/emptybox.png'
import { BiSolidCategory } from "react-icons/bi";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import MobileNav from '../components/Profile/MobileNav';


const Books = () => {
  const [Book, setBook] = useState();
  const [Genre, setGenre] = useState([]);
  const [Author, setAuthor] = useState([]);
  const [AuthorMap, setAuthorMap] = useState([]);
  const [GenreMap, setGenreMap] = useState([]);

  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');

  const [MobileFilter, setMobileFilter] = useState('hidden');
  const [MobileBooks, setMobileBooks] = useState('grid');

  useEffect(() => {
      const controller = new AbortController();
      async function fetchBooks() {
        try {
          const params = new URLSearchParams({
            page,
            limit: 8,
            sortBy,
            order,
            ...(search && { search }),
            ...(Genre && ({ Genre })),
            ...(Author && ({ Author }))
          });
        
          const res = await fetch(`http://localhost:3000/api/v1/books?${params}`,{
            signal: controller.signal,
            headers: {
                'Accept': 'application/json'
            }
          })
          .then((res) => res.json())
          .then((data) => {
            setBook(data.data);
            setTotalPages(data.pagination.totalPages > 0? data.pagination.totalPages : 1);
            setAuthorMap(data.authors);
            setGenreMap(data.genres);
          })
        } catch (error) {
          if(error.name !== 'AbortError'){
            console.log(error);
          }
        }
      }
  
      fetchBooks();
      return () => {
        controller.abort();
      }
    }, [page, search, Genre, Author, AuthorMap, GenreMap, sortBy, order]);

  const handleFilterChange = (setter) => (e) => {
    if(setter === setGenre){
      handleSelectedGenres(e.target.value)
    } else if (setter === setAuthor){
      handleSelectedAuthors(e.target.value)
    } else {
      setter(e.target.value);
    }
    setPage(1);
  }

  const handleSelectedGenres = (val) => {    
    if(Genre.includes(val)){
     setGenre(prev => prev.filter(item => item != val));
    } else {
     setGenre(prev => [...prev, val]);
    }
  };

  const handleSelectedAuthors = (val) => {
    if(Author.includes(val)){
      setAuthor(prev => prev.filter(item => item != val));
    } else {
      setAuthor(prev => [...prev, val]);
    }
  };

  const resetFilters = () => {
    Author.length = 0;
    Genre.length = 0;
    const checked = document.querySelectorAll('input[type="checkbox"]:checked')
    checked.forEach((input) => input.checked = false);  
  };
  
  return (
    <div className='grid bg-zinc-900 sm:px-6 sm:py-8'>
      
      <div className='grid justify-between items-start mt-6 sm:m-0'>
        <button 
          className="block md:hidden text-white text-4xl hover:text-zinc-400 mt-6 ms-4" 
          onClick={() => {
            MobileFilter === "flex" ? setMobileFilter("hidden") : setMobileFilter("flex")
            MobileBooks === "grid" ? setMobileBooks("hidden") : setMobileBooks("grid")
          }
        }>
          <BiSolidCategory />
        </button>
          
        {/* Sorting */}
        <div className='flex col-start-2 justify-self-end gap-10 text-gray-300 m-4'>
            <select
              className='bg-zinc-800 px-6 py-2 rounded appearance-none outline-2 outline-zinc-600 hover:outline-zinc-200 hover:cursor-pointer transition-all duration-300' 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}>
                <option value="createdAt">Latest</option>
                <option value="price">Price</option>
                {/* <option value="name">Title</option> */}
            </select>
            <button 
              className='bg-zinc-800 px-6 py-2 rounded outline-2 outline-zinc-600 hover:outline-zinc-200 hover:cursor-pointer transition-all duration-300'
              onClick={() => setOrder(order === "asc" ? "desc" : "asc")}>
                <div className='flex items-center gap-4'>
                {order === 'asc' ? "Asc" : "Desc"} <p className='text-2xl'>⇅</p>
                </div>
            </button>
          </div>
      </div>

      <div className='flex min-w-0 gap-4 mt-10 justify-center md:justify-around'>

        {/* Filter */}
        <div className={`${MobileFilter} md:flex flex-col gap-2 h-full text-zinc-200 text-xl bg-zinc-800 px-12 py-6 rounded`}>
          <div className='bg-zinc-400 p-2 z-2 mt-6 rounded-xl'>
                  <input 
                      className='text-black text-ls p-2 w-[100%] outline-none rounded-xl'
                      type="text"
                      value={search}
                      onChange={handleFilterChange(setSearch)}
                      placeholder='Search...'  
                  />
              </div>

          <div className='py-4'>
            <h2 className='underline font-semibold mb-4'>Genres</h2>
            <div className='overflow-y-scroll bg-zinc-900 rounded h-64 p-4'>
              {GenreMap.map((items, i) => (
                <div className='px-2' key={i}>
                  <label className='flex gap-2 hover:cursor-pointer hover:text-blue-400'>
                      <input 
                      type="checkbox" 
                      name="genre" 
                      value={items} 
                      id=""
                      onClick={handleFilterChange(setGenre)}/>
                      {items}
                  </label>                            
                </div>
            ))}
            </div>
            <h2 className='underline font-semibold mb-4 mt-6'>Authors</h2>
            <div className='overflow-y-scroll bg-zinc-900 rounded h-64 p-4'>
              {AuthorMap && AuthorMap.map(
                (items, i) =>
                <div className='px-2' key={i}>
                  <label className='flex gap-2 hover:cursor-pointer hover:text-blue-400'>
                      <input 
                      type="checkbox" 
                      name="author" 
                      value={items} 
                      id=""
                      onClick={handleFilterChange(setAuthor)}/>
                      {items}
                  </label>                            
                </div>
              )}
            </div>

            <button 
              type="reset" 
              className='px-4 py-2 mt-6 md:mt-10 text-gray-100 font-semibold w-[100%] bg-blue-600 hover:cursor-pointer hover:text-red-600 hover:bg-zinc-400 hover:scale-[105%] transition-all duration-300 rounded'
              onClick={resetFilters}>Reset</button>
          </div>

        </div>

        {/* Loading Books */}
        {!Book && (
          <div className={`${MobileBooks} h-screen items-center ms-10 sm:ms-30`}>
            <Loader />{" "}
          </div>
        )}
        
        {/* Books */}
        <div className={`${MobileBooks} flex-col px-2`}>
          {Book && Book.length === 0 && (
            <div className="flex flex-col mt-40 items-center justify-center text-white font-semibold text-3xl">
              <h1>Library is empty</h1>
              <img 
                className='scale-[30%] -mt-30 brightness-[50%]'
                src={emptybox} 
                alt="empty box" />
            </div>
          )} 

          <div className={`${MobileBooks} md:grid grid-cols-2  sm:grid-cols-3 md:grid-cols-4 gap-4`}>
            {Book && Book.map(
              ( items, i ) => 
                <div key={i}>
                  <BookCard data={ items }/>{" "} 
                </div>
            )}
          </div>
        </div>
      </div>

      {/* Pagination */}
        <div className='flex gap-4 md:gap-6 items-center justify-center mt-8 mb-4'>
          <button 
            className='px-6 py-2 text-gray-100 font-semibold bg-blue-600 rounded hover:cursor-pointer hover:scale-105 transition-all duration-300s'
            disabled={page <= 1} 
            onClick={() => setPage((p) => p - 1)}>
              <p className='text-xl'><IoIosArrowBack /></p>
          </button>
          <span className='text-gray-400 text-nowrap'><span className='text-gray-200 font-semibold'>{page}</span> of {totalPages}</span>
          <button 
            className='px-6 py-2 text-gray-100 font-semibold bg-blue-600 rounded hover:cursor-pointer hover:scale-105 transition-all duration-300s'
            disabled={page >= totalPages} 
            onClick={() => setPage((p) => p + 1)}>
              <p className='text-xl'><IoIosArrowForward /></p>
          </button>
        </div>
    </div>
  )
}

export default Books