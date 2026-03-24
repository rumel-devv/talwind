import { CircleCheck } from 'lucide-react';
import React from 'react';

const Featues = ({item}) => {
    
    return (
        <p className='flex gap-2 mt-3'>
          <CircleCheck></CircleCheck>  {item}
        </p>
    );
};

export default Featues;