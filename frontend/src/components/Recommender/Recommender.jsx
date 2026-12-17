import React, { useCallback, useEffect, useState } from 'react'
import Loader from '../Loader/Loader'

const Recommender = ({ userId }) => {
  const [Recommendations, setRecommendations] = useState([]);

  const fetchRecommendations = useCallback(async () => {
    if(!userId) return;

    try {
      const response = await fetch(`/api/v1/recommendations/${userId}`);
      const data = await response.json();

      console.log(data);
      setRecommendations(data);
    } catch (error) {
      console.log(`Error: ${error.message} - ${error}`)
    }
  }, [userId]);

  useEffect(() => {
    fetchRecommendations();
  }, [fetchRecommendations]);

  // When there's no user interactions or recommendations, the recommender div will be hidden
  if(!userId) return null;
  if(Recommendations.length === 0) return null;

  return (
    <div className='mt-8 px-4'>
      <h4 className='text-3xl text-yellow-100'>Recommendations</h4>
      {!Recommendations && (
        <div className='flex items-center justify-center my-8'>
          <Loader />{" "}
        </div>
      )}
      <div className='my-8 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-4'>
        {Recommendations && Recommendations.map(
          ( items, i ) => 
          <div key={i}>
            <BookCard data={ items }/>{" "} 
          </div>
        )}
      </div>
    </div>
  )
};

export default Recommender;