import React, { useCallback, useEffect, useState } from 'react'
import Loader from '../Loader/Loader'
import axios from 'axios';
import BookCard from '../BookCard/BookCard';


const Recommender = () => {
  const [Recommendations, setRecommendations] = useState([]);

  const fetchRecommendations = useCallback(async () => {
    try {
      const response = await axios.get(`http://localhost:3000/api/v1/recommendations`, {
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          id: localStorage.getItem("id"),
          authorization: `Bearer ${localStorage.getItem("token")}`,
        }
      });

      setRecommendations(response.data.recommendations);
    } catch (error) {
      console.log(`Error: ${error.message} - ${error}`)
    }
  }, [userId]);

  useEffect(() => {
    fetchRecommendations();
  }, [fetchRecommendations]);

  // When there's no user interactions or recommendations, the recommender div will be hidden
  if(Recommendations.length === 0) return null;

  return (
    <div className='mt-8 px-4 flex flex-col items-center md:block'>
      <h4 className='text-3xl text-zinc-100 font-bold border-b-4 border-zinc-400'>Recommendations</h4>

      {Recommendations && (
        <div className='my-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4'>
            {Recommendations.map(
              ( items, i ) => 
              <div key={i}>
                <BookCard data={ items }/>{" "} 
              </div>
            )}
        </div>
      )}
      
    </div>
  )
};

export default Recommender;