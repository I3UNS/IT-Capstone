import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

const UpdateBook = () => {

    const [Genres, setGenres] = useState([]);
    const { id } = useParams();
    const navigate = useNavigate();
    const headers = { 
        id: localStorage.getItem("id"),
        authorization: `Bearer ${localStorage.getItem("token")}`,
        bookid: id
    };

    const [Book, setBook] = useState({
        url: "",
        title: "",
        author: "",
        genre: [],
        price: "",
        desc: "",
    });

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
        
    const change = (e) => {
        const { name, value } = e.target;
        setBook({...Book, [name]: value});
    };

    const updateGenreArr = (e) => {
        const target = e.target;
        const value = target.value;
        const newGenre = Book.genre;

        if(target.checked === true){
            newGenre.push(value);
            setBook((prev) => ({
                ...prev,
                genre: newGenre,
            }));
        } else {
            setBook((prev) => ({
                ...prev,
                genre: newGenre.filter((item) => item != value),
            }));
        }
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
                const response = await axios.put(
                    "https://it-capstone-jlxl.onrender.com/api/v1/update-book",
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
                navigate(`/book-details/${id}`);
            };
        } catch (error){ 
            console.log(error);
        }
      };

    useEffect(() => {
    const fetch = async() => {
      const response = await axios.get(
        `https://it-capstone-jlxl.onrender.com/api/v1/get-book-by-id/${id}`
      );      
      setBook(response.data.data);
    };    
    fetch();
  }, []);
      
    return (
    <div className='h-full sm:h-[100%] py-4 sm:p-2 md:p-14 bg-zinc-900'>
        <h1 className='mb-4 sm:mb-8 text-2xl md:text-4xl font-semibold text-zinc-500 text-center sm:text-start'>
            Update Book
        </h1>
        <div className='p-6 bg-zinc-800 rounded'>
            <div>
                <label htmlFor="" className='text-zinc-400'>
                    Image
                </label>
                <input 
                    type="text"
                    className='w-full p-2 mb-6 bg-zinc-900 text-zinc-100  outline-none' 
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
                    className='w-full p-2 mb-6 bg-zinc-900 text-zinc-100 outline-none' 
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
                    className='w-full p-2 mb-6 bg-zinc-900 text-zinc-100 outline-none' 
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
                            <label className='flex gap-2 text-zinc-100'>
                                <input 
                                type="checkbox" 
                                name="genre"
                                checked={Book.genre.includes(items)? true: false} 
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
                    className='w-full p-2 mb-6 bg-zinc-900 text-zinc-100 outline-none' 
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
                    className='w-full p-2 mb-6 bg-zinc-900 text-zinc-100 outline-none' 
                    placeholder='Description of the book'
                    name="desc" 
                    required
                    value={Book.desc} 
                    onChange={change}
                />
            </div>
            <button
                className='block mx-auto mt-4 px-14 py-2 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 transition-all duration-300'
                onClick={submit}
            >
                Submit
            </button>
        </div>
    </div>
  )
}

export default UpdateBook