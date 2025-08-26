import React from 'react'

const Navbar = () => {
  return (
    <nav className='bg-emerald-400 p-4 font-semibold text-white text-xl relative'>
        <h1>REDUX FEEDBACK APP</h1>
        <button className='border border-emerald-600 bg-emerald-600 hover:bg-emerald-800 rounded-md p-2 absolute right-3 top-2'>Theme</button>
    </nav>
  )
}

export default Navbar
