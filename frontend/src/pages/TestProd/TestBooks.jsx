import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Loader from '../../components/Loader/Loader'
import BookCard from '../../components/BookCard/BookCard'
import SearchBar from '../../components/SearchBar/SearchBar'
import { IoMdCheckmark } from "react-icons/io";
import { useLocation, useSearchParams } from 'react-router-dom'
import queryString from 'query-string'

const TestBooks = () => {
  const [Book, setBook] = useState();
  const [Genre, setGenre] = useState([]);
  const [Author, setAuthor] = useState([]);

  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('desc');

  useEffect(() => {
    const controller = new AbortController();
  
    async function fetchBooks() {
      try {
        setLoading(true);
      const params = new URLSearchParams({
        page,
        limit: 10,
        sortBy,
        order,
        ...(search && { search }),
        ...(Genre && ({ Genre })),
        ...(Author && ({ Author }))
      });

      const res = await fetch(`http://localhost:3000/api/v1/filter?${params}`,{
        signal: controller.signal,
        headers: {
            'Accept': 'application/json'
        }
      })
      .then((res) => res.json())
      .then((data) => {
        setBook(data.data);
        console.log("Data: ", data);
        setTotalPages(data.pagination.totalPages);
        console.log("Book: ", Book);
        console.log("pages: ", totalPages);
      })
      } catch (error) {
        if(error.name !== 'AbortError'){
          console.log(error);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();

    return () => {
      controller.abort();
    }
  }, [page, search, Genre, Author, sortBy, order]);

  const handleFilterChange = (setter) => (e) => {
    setter(e.target.value)
    setPage(1);
  }

  const applyFilter = () => {};
  

  // useEffect(() => {
  //   const fetch = async() => {
  //     const response = await axios.get(
  //       "http://localhost:3000/api/v1/filter",
  //     );
  //     setBook(response.data.data);
  //   };
  //   fetch();
  // }, [])

// URGENT: Functionality pending
  const handleSelectedGenres = (e) => {    
    if(Genre.includes(e.target.value)){
      setGenre(prev => prev.filter(item => item != e.target.value));
    } else {
      setGenre(prev => [...prev, e.target.value]);
    }   
  };

  const handleSelectedAuthors = (e) => {
    if(Author.includes(e.target.value)){
      setAuthor(prev => prev.filter(item => item != e.target.value));
    } else {
      setAuthor(prev => [...prev, e.target.value]);
    }
  };

  const resetFilters = () => {
    Author.length = 0;
    Genre.length = 0;
    const checked = document.querySelectorAll('input[type="checkbox"]:checked')
    checked.forEach((input) => input.checked = false);  
  };

  return (
    <div className='bg-zinc-900 h-full px-12 py-8'>

      {/* TESTING... */}
      <div className="bg-zinc-500">
        <h1 className='text-3xl'>TESTING</h1>
        <input type="text" placeholder='Search...' value={search} onChange={handleFilterChange(setSearch)}/>

        <select value={Genre} onChange={"handleFilterChange(setGenre)"}>
          <option value="">All Genres</option>
          <option value="books">Books</option>
        </select>
        
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="createdAt">Latest</option>
          <option value="price">Price</option>
          <option value="name">Name</option>
        </select>

        <button onClick={() => setOrder(order === "asc" ? "desc" : "asc")}>
          {order === 'asc' ? "Asc" : "Desc"}
        </button>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <ul>
            {Book && Book.map((b) => (
              <li key={b._id}>
                <p className='text-2xl'>
                  {b.title}
                </p>
                 <p>$USD {b.price}</p>
                 <p>Genres: {b.genre}</p>
              </li>
            ))}
          </ul>
        )}

        <div>
          <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            Previous
          </button>
          <span>Page {page} of {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
            Next
          </button>
        </div>
      </div>
      {/* TESTING... */}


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
                      onChange={handleFilterChange(setGenre)}
                      onClick={applyFilter}/>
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
                      onChange={(e) => {
                        if(e.target.checked === true){
                          setAuthor(e.target.value);
                          setPage(1);
                        }
                      }}/>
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

            <button 
              type="reset" 
              className='px-4 py-2 mt-2 mb-4 text-gray-100 font-semibold w-[100%] bg-blue-600 rounded'
              onClick={resetFilters}>Reset</button>

              <button 
              type="button" 
              className='px-4 py-2 mt-2 mb-4 text-gray-100 font-semibold w-[100%] bg-blue-600 rounded'
              onClick={"testGenre"}>Testing</button>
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

export default TestBooks