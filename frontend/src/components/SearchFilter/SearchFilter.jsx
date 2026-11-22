import React, { useEffect, useState } from 'react'
import SearchBar from '../SearchBar/SearchBar'
import axios from 'axios';

const SearchFilter = () => {

  const [Checked, setChecked] = useState([]);
  const [Genre, setGenre] = useState();
  const [FilteredGenre, setFilteredGenre] = useState();
    
  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get(
        "http://localhost:3000/api/v1/get-all-books"
      );

      // An array of each book's id and genre
      const data = response.data.data
      const mappedGenre = data.map(({_id, genre}) => ({
        [_id]: genre
      }))
      setGenre(mappedGenre);
    };
    fetch();
  }, [])

  /*
    Combine both Books and SearchFilter into one component
    This is due to dependencies which can't be accessed across different components
  */

  const handleFilter = async (genre) => {
    // Check if genres are selected
    setChecked(genre);
    const allChecks = [...Checked];
    console.log(allChecks)
  }

  const handleOnBtnClicks = async (e) => {
    const isBtnDisabled = !e.target.disabled? "false" : "true";
    console.log(isBtnDisabled);
    console.log("name: " + e.target.name)
    console.log(e.target)
  }

  return (
    <div className='bg-zinc-800 mt-4 mb-4 p-8 rounded-xl'>
      <SearchBar />

      <h2 className='text-2xl mt-4 mb-4'>Filter by Categories</h2>
      <h2 className='text-xl mt-4 mb-4 underline underline-offset-3'>Genres</h2>

    {/* Insert a mapped list of all the genre from the database */}
      <div className='flex flex-col'>
        <label className="flex space-between gap-2" htmlFor="">
          <input 
            type="checkbox" 
            name="action" 
            id="action"
            value={Genre}
            onClick={(e) => handleOnBtnClicks(e)}
          />
           Action
        </label>
      </div>
    </div>
  )
}

export default SearchFilter