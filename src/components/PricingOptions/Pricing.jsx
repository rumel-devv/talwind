import React, { use } from 'react';
import Card from '../PricingCard/Card';
import DaisyPricing from '../DaisyPricinCard/DaisyPricing';

const Pricing = ({pricingpromise}) => {
    
    const pricingData = use(pricingpromise)
    // console.log(pricingData);
    return (
        <div className='px-3 md:px-10'>
             <h2 className='text-3xl mb-3'>Get our Membership</h2>
             <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4'>
                {/* {pricingData.map(pricing => <Card key={pricing.id} pricing={pricing} ></Card> ) } */}
                {pricingData.map(pricing => <DaisyPricing key={pricing.id} pricing={pricing} ></DaisyPricing>)}
             </div>
             
        </div>
    );
};

export default Pricing;