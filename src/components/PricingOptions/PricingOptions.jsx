import React, { use } from 'react';
import PricingCard from '../PricingCard/PricingCard';
import DaisyPricing from '../DaisyPricing/DaisyPricing';

const PricingOptions = ({pricingPromise}) => {

    const pricingData = use(pricingPromise);

//  console.log(pricingData)
    return (
        <div className='mt-10'>
            <h2 className='text-5xl pb-6'>Get our Membership</h2>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
                {/* {
                    pricingData.map(pricing => <PricingCard 
                        key={pricing.id}
                        pricing={pricing}>
                    </PricingCard>)
                } */}
                    {
                        // ekta kore princing aslo
                        //
                        pricingData.map(pricing => <DaisyPricing
                            key={pricing.id}
                               //princing moddhe pathabo
                            pricing={pricing}
                        ></DaisyPricing>)
                    }

            </div>
        </div>
    );
};

export default PricingOptions;