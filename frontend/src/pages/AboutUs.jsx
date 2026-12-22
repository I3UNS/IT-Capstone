import React from 'react'
import dev from '../assets/dev.jpeg'

const AboutUs = () => {
  return (
    <div className='bg-zinc-900 flex flex-col justify-center items-center text-zinc-200 h-screen'>
      <h1 className='text-3xl text-center border-b-4 mt-20 sm:mt-4'>
        About Us
      </h1>
      <div className='flex flex-col items-center gap-6 py-8'>
        <a href="https://github.com/I3UNS">
          <img 
            className='rounded-[50%] h-50 w-50 border-slate-600 border-b-8 border-r-2 hover:scale-[150%] hover:m-10 transition-all duration-300'
            src={dev} 
            alt="dev-profile-pic" />
        </a>
        <h2 className='text-5xl font-bold'>I3UNS</h2>
        <h3 className='text-3xl sm:text-4xl font-bold'>Mohammad Assad Islam</h3>

        <div className='p-10'>
          <p className='text-xl sm:text-2xl'>
            Hey, I'm Assad also known as I3UNS. I am the weird fella who likes challenging myself with coding and debugging errors. Sometimes, I triumph. Sometimes, I lose more hair than braincells.
          </p>
          <h1 className='text-3xl font-semibold underline mb-4 mt-8'>About this website</h1>
          <p className='text-xl sm:text-2xl'>BookBazaar is an online library made for the convenience of readers, students and enthusiasts.</p>
        </div>
      </div>
    </div>
  )
}

export default AboutUs