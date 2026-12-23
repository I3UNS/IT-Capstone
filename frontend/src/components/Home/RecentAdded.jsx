import React, { useEffect, useState } from 'react';
import axios from "axios";
import BookCard from '../BookCard/BookCard';
import Loader from '../Loader/Loader';

const RecentAdded = () => {
  const [Book, setBook] = useState();
  useEffect(() => {
    const fetch = async() => {
      const response = await axios.get(
        "http://localhost:3000/api/v1/get-recent-books"
      );
      setBook(response.data.data);
    };    
    fetch();
  }, [])
  
  return (
    <div className='mt-16 sm:mt-8 flex flex-col items-center md:block'>
      <h4 className='text-3xl text-zinc-100 font-bold border-b-4 border-zinc-400'>Recently Added</h4>
      {!Book && (
        <div className='flex items-center justify-center my-8'>
          <Loader />{" "}
        </div>
      )}
      <div className='my-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6'>
        {Book && Book.map(
          ( items, i ) => 
          <div key={i}>
            <BookCard data={ items }/>{" "} 
          </div>
        )}
      </div>
    </div>
  )
}

export default RecentAdded