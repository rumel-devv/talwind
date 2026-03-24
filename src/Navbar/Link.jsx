import React from 'react';

const Link = ( {nav}) => {
    return (
        <div>
            <li className='mr-6 border-b md:border-0'>
                <a className='uppercase' href={nav.path} > {nav.name} </a>
            </li>
        </div>
    );
};

export default Link;