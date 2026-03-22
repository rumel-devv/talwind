import React from 'react';
import Link from './Link';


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
    return (
        <nav>
      <ul className='flex'>
          {navItems.map(nav => <Link key={nav.id} nav={nav} ></Link>)}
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
        </nav>
    );
};

export default Navbar;