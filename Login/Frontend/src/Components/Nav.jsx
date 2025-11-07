import React, { use } from 'react';
import { useState, useEffect } from 'react';
import {Link} from 'react-router-dom';
import { Ellipsis } from 'lucide-react';

const Nav = () => {
      const [isWide, setIsWide] = useState(window.innerWidth >= 768);
      const [isAdmin, setisAdmin] = useState(false);
      

  useEffect(() => {
    const handleResize = () => setIsWide(window.innerWidth >= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  useEffect(() => {
    const userRole = localStorage.getItem('userRole');
    if (userRole === 'admin') {
      setisAdmin(true);
    } else {
      setisAdmin(false);
    }
  })
    return (
        <div className='h-16 bg-zinc-900 flex items-center px-4 text-[1rem] shadow-md fixed top-0 w-full text-white justify-between'>
            <div className="left flex gap-8">
                <h1 className='font-[monument] text-[1.3rem]'>Store</h1>
                {isWide &&
                    <>
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="contact">Contact</Link>
                    <Link to="/products">Products</Link>
                    {isAdmin && <Link to="/admin">Admin</Link>}
                    </>
                }
            </div>
            <div className="right flex items-center gap-4">
                <Link to="/login"><button className='px-3 py-1 rounded-2xl bg-emerald-600 text-[1.2rem]'>Login</button></Link>
                {
                    !isWide && <Ellipsis />
                }
            </div>

        </div>
    );
}

export default Nav;
