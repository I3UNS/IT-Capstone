import React from 'react'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center h-screen md:h-[75vh]">
        <div className="flex flex-col items-center lg:items-start justify-center mb-12 md:mb-0 w-full lg:w-3/6">
            <h1 className="text-3xl lg:text-4xl lg:text-6xl font-semibold text-zinc-100 text-center lg:text-left">
                Your Favorite Books <br /> All In One Place
            </h1>
            <p className="mt-4 text-xl text-zinc-300 text-center lg:text-start">
                Enrich your knowledge, discover intriguing stories and cultivate inspirations in our curated library of books
            </p>
            <div className='mt-8'>
                <Link
                    to="/books" 
                    className="px-10 py-4 text-xl lg:text-2xl text-zinc-100 font-semibold border border-zinc-100 hover:bg-zinc-800 transition-all duration-300 rounded-full">Browse Books
                </Link>
            </div>
        </div>

        <div className="flex items-center justify-center w-full lg:w-3/6 h-auto lg:h-[100%]">
            <img 
                className="h-[85%] rounded-4xl"
                src="./hero.jpg" 
                alt="Hero: Photo by Iñaki del Olmo on Unsplash" 
            />
        </div>
    </div>
  )
}

export default Hero