import React, { useState } from 'react';
import Link from './Link';
import { Menu,X } from 'lucide-react';



const navItems = [
  {
    id: 1,
    name: "Home",
    path: "/"
  },
  {
    id: 2,
    name: "About",
    path: "/about"
  },
  {
    id: 3,
    name: "Services",
    path: "/services"
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog"
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact"
  }
];


const Navbar = () => {

  const [open,setOpen] = useState(false)
  const Links = navItems.map(nav => <Link key={nav.id} nav={nav} ></Link>)

    return (
        <nav className='flex gap-3 justify-between mx-5 my-4'>
         <span className='flex gap-4' onClick={() => {setOpen(!open)}}>
         {open ?
          <X className='md:hidden'></X> 
          : <Menu className='md:hidden'></Menu>}
           <ul className={`md:hidden absolute duration-1000 
            ${open? 'top-10' : '-top-64'}
               `}>
            {Links}
           </ul>
           <h2 className='text-2xl text-blue-700'>PikaChu</h2>
         </span>
      <ul className='md:flex hidden'>
          {Links}
      </ul>

        {/* <ul className='flex'>
            {navItems.map(nav => <li className='mr-6' >
                <a href={nav.path}>{nav.name}</a>
                </li>)}
        </ul> */}

            {/* <ul className='flex'>
                <li className='mr-6' ><a href="/">Home</a></li>
                <li className='mr-6' ><a href="/about">About</a></li>
                <li className='mr-6' ><a href="/blog">Blog</a></li>
            </ul> */}
            <button className='bg-blue-700 text-white py-1 px-3.5 rounded-xs'>Sign In</button>
        </nav>
    );
};

export default Navbar;