import React, { useEffect, useState } from 'react'
import Loader from '../components/Loader/Loader'
import BookCard from '../components/BookCard/BookCard'
import emptybox from '../assets/emptybox.png'

const Books = () => {
  const [Book, setBook] = useState();
  const [Genre, setGenre] = useState([]);
  const [Author, setAuthor] = useState([]);
  const [AuthorMap, setAuthorMap] = useState([]);

  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');

  const genres = [
                "Action", "Adventure", "Drama", 
                "Fantasy", "Thriller", "Romance", 
                "Comedy", "Philosophy", "Others"
  ];

  useEffect(() => {
      const controller = new AbortController();
      async function fetchBooks() {
        try {
          const params = new URLSearchParams({
            page,
            limit: 10,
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
    }, [page, search, Genre, Author, AuthorMap, sortBy, order]);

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
    <div className='grid gap-4 bg-zinc-900 justify-around w-full px-12 py-8'>
      <div className='flex gap-20 mt-10 justify-between'>
        <div className='flex flex-col gap-2 h-screen text-zinc-200 text-xl bg-zinc-800 px-12 py-6 rounded'>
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
              {genres.map((items, i) => (
                <div className='px-2' key={i}>
                  <label className='flex gap-2 hover:cursor-pointer hover:text-blue-400'>
                      <input 
                      type="checkbox" 
                      name="genre" 
                      value={items} 
                      id=""
                      onChange={handleFilterChange(setGenre)}/>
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
                      value={items.author} 
                      id=""
                      onClick={handleFilterChange(setAuthor)}/>
                      {items.author}
                  </label>                            
                </div>
              )}
            </div>

            <button 
              type="reset" 
              className='px-4 py-2 mt-10 text-gray-100 font-semibold w-[100%] bg-blue-600 hover:cursor-pointer hover:text-red-600 hover:bg-zinc-400 hover:scale-[105%] transition-all duration-300 rounded'
              onClick={resetFilters}>Reset</button>
          </div>

        </div>
        {!Book && (
          <div className='flex items-center justify-center my-8'>
            <Loader />{" "}
          </div>
        )}

        <div className='flex flex-col'>
          <div className='flex justify-end gap-10 text-gray-300 mb-4'>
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

          {Book && Book.length === 0 && (
            <div className='flex flex-col mt-40 items-center justify-center text-white font-semibold text-3xl'>
              <h1>Library is empty</h1>
              <img 
                className='scale-[30%] -mt-30 brightness-[50%]'
                src={emptybox} 
                alt="empty box" />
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
        <div className='flex gap-6 items-center justify-center mt-8'>
          <button 
            className='px-4 py-2 mt-2 mb-4 text-gray-100 font-semibold w-35 bg-blue-600 rounded hover:cursor-pointer hover:scale-105 transition-all duration-300s'
            disabled={page <= 1} 
            onClick={() => setPage((p) => p - 1)}>
              Previous
          </button>
          <span className='text-gray-400'>Page <span className='text-gray-200 font-semibold'>{page}</span> of {totalPages}</span>
          <button 
            className='px-4 py-2 mt-2 mb-4 text-gray-100 font-semibold w-35 bg-blue-600 rounded hover:cursor-pointer hover:scale-105 transition-all duration-300s'
            disabled={page >= totalPages} 
            onClick={() => setPage((p) => p + 1)}>
              Next
          </button>
        </div>
    </div>
  )
}

export default Books