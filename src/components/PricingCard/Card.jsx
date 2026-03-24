import React from 'react';
import Featues from './Featues';
import { Circle, CirclePlus } from 'lucide-react';

const Card = ({pricing}) => {
    // console.log(pricing);
    const { name,price,duration,features }= pricing
    return (
        <div className='bg-blue-700 border-2 text-white rounded-md p-3 flex flex-col space-y-3'>
           <h2 className='text-3xl'>{name} </h2>
           <h4 className='text-xl'>{price} </h4>
           <div className='bg-blue-500 p-2 rounded-sm flex-1'>
              <h3 className='flex gap-2 text-lg' >  <CirclePlus></CirclePlus> You Will get access for {duration} </h3>
              {features.map((item,index) => <Featues key={index} item={item} ></Featues> )}
           </div>
            <button className='bg-blue-400 py-2 w-full  rounded-sm'>Subscribe</button>
        </div>
       
    );
};

export default Card;