import React, { useCallback, useEffect, useState } from 'react'
import Loader from '../Loader/Loader'
import axios from 'axios';
import BookCard from '../BookCard/BookCard';


const Recommender = () => {
  const [Recommendations, setRecommendations] = useState([]);

  const fetchRecommendations = useCallback(async () => {
    try {
      const response = await axios.get(`https://it-capstone-jlxl.onrender.com/api/v1/recommendations`, {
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
    <div className='flex flex-col items-center md:block mt-2'>
      <h4 className='text-3xl text-zinc-100 font-bold border-b-4 border-zinc-400'>Recommendations</h4>

      {Recommendations && (
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 my-8'>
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