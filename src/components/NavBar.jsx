import React from 'react'

const NavBar = () => {
  return (
    <nav className='p-5 flex justify-between items-center'>
        <h1 className='text-3xl font-bold gradient-text'>Portfolio</h1>
        <div className='flex gap-6 text-lg'>
            <a href="#about" className='hover:text-purple-300 transition'>About</a>
            <a href="#about" className='hover:text-purple-300 transition'>Projects</a>
            <a href="#about" className='hover:text-purple-300 transition'>Contact</a>
        </div>
    </nav>
  )
}

export default NavBar