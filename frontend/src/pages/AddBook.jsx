import axios from 'axios';
import React, { useEffect, useState } from 'react'

const AddBook = () => {

    const [Genres, setGenres] = useState([]);
    
    const headers = { 
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

    useEffect(() => {
      async function fetchGenres() {
        try {
            const res = await fetch("https://it-capstone-jlxl.onrender.com/api/v1/books", 
            {headers: {
                'Accept': 'application/json'
            }})
            .then((res) => res.json())
            .then((data) => {
                setGenres(data.genres);
            })
        }
        catch (error) {
            console.log(error);   
        }
      }
      
      fetchGenres();
    }, [])
    
    const [Book, setBook] = useState({
        url: "",
        title: "",
        author: "",
        genre: [],
        price: "",
        desc: "",
    });

  const change = (e) => {
    const { name, value } = e.target;
    setBook({...Book, [name]: value});
  };

  const updateGenreArr = (e) => {
    const target = e.target;
    const value = target.value;
    Book.genre.push(value)
  }

  const submit = async () => {
    try {
        if(
            Book.url === "" ||
            Book.title === "" ||
            Book.author === "" ||
            Book.price === "" ||
            Book.desc === ""
        ){
            alert("All fields are required");
        } else {
            const response = await axios.post(
                "https://it-capstone-jlxl.onrender.com/api/v1/add-book",
                Book,
                { headers }
            );
            setBook({
                url: "",
                title: "",
                author: "",
                genre: [],
                price: "",
                desc: "",
            });
            
            const checked = document.querySelectorAll('input[type="checkbox"]:checked')
            checked.forEach((input) => input.checked = false);
            alert(response.data.message);
        };
    } catch (error){ 
        console.log(error);
    }
  };

  return (
    <div className='p-0 md:p-4 sm:h-[100%]'>
        <h1 className='mb-4 text-2xl md:text-4xl text-zinc-500 font-semibold text-center sm:text-start'>
            Add Book
        </h1>
        <div className='p-6 bg-zinc-800 rounded'>
            <div>
                <label htmlFor="" className='text-zinc-400'>
                    Image
                </label>
                <input 
                    type="text"
                    className='p-2 mb-6 text-zinc-100 w-full bg-zinc-900 outline-none' 
                    placeholder='Image url'
                    name="url" 
                    required
                    value={Book.url} 
                    onChange={change}
                />
            </div>
            <div>
                <label htmlFor="" className='text-zinc-400'>
                    Title
                </label>
                <input 
                    type="text"
                    className='p-2 mb-6 text-zinc-100 w-full bg-zinc-900 outline-none' 
                    placeholder='Title of the book'
                    name="title" 
                    required
                    value={Book.title} 
                    onChange={change}
                />
            </div>
            <div>
                <label htmlFor="" className='text-zinc-400'>
                    Author
                </label>
                <input 
                    type="text"
                    className='p-2 mb-6 text-zinc-100 w-full bg-zinc-900 outline-none' 
                    placeholder='Author of the book'
                    name="author" 
                    required
                    value={Book.author} 
                    onChange={change}
                />
            </div>
            <div>
                <label htmlFor="" className='text-zinc-400'>
                    Genres
                </label>
                {Genres && Genres.map(
                    (items, i) => (
                        <div className='px-2' key={i}>
                            <label className='flex gap-2'>
                                <input 
                                type="checkbox" 
                                name="genre" 
                                value={items} 
                                id=""
                                onClick={updateGenreArr} />
                                {items}
                            </label>                            
                        </div>
                    )
                )}
            </div>
            <div>
                <label htmlFor="" className='text-zinc-400'>
                    Price
                </label>
                <input 
                    type="number"
                    className='p-2 mb-6 text-zinc-100 w-full bg-zinc-900 outline-none' 
                    placeholder='Price of the book'
                    name="price" 
                    required
                    value={Book.price} 
                    onChange={change}
                />
            </div>
            <div>
                <label htmlFor="" className='text-zinc-400'>
                    Description
                </label>
                <input 
                    type="text"
                    className='p-2 mb-6 text-zinc-100 w-full bg-zinc-900 outline-none' 
                    placeholder='Description of the book'
                    name="desc" 
                    required
                    value={Book.desc} 
                    onChange={change}
                />
            </div>
            <div className='flex items-center justify-center'>
                <button
                    className='block mx-auto px-14 py-2 mt-2 w-[50%] text-white font-semibold bg-blue-500 hover:bg-blue-600 transition-all duration-300 rounded-xl'
                    onClick={submit}
                >
                    Submit
                </button>
            </div>
        </div>
    </div>
  )
}

export default AddBook