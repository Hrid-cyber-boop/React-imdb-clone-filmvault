import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../MovieLogopng.webp';

export const Navbar = () => {
  return (
    <div className='flex border space-x-8 items-center pl-3 py-4 bg-black'>
      <img className='w-[50px]' src={Logo} alt="Logo" />
      <Link to="/" className='text-blue-400 text-3xl font-bold'>Movies</Link>
      <Link to="/watchlist" className='text-green-400 text-3xl font-bold'>Watchlist</Link>
    </div>
  );
};
