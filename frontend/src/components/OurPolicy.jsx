import React from 'react'
import { assets } from '../assets/assets'

const OurPolicy = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-20 text-xs md:text-base text-gray-700 '>
<div>
    <img src={assets.exchange_icon} className='w-12 m-auto mb-5' alt="" />
    <p className='font-semibold'>Easy Exchange policy</p>
    <p className='text-gray-700'> Offer Hassle free Exchange </p>
</div>
<div>
    <img src={assets.quality_icon} className='w-12 m-auto mb-5' alt="" />
    <p className='font-semibold'>7 days Return Policy</p>
    <p className='text-gray-700'> We Provide 7 days Free Return policy </p>
</div>
<div>
    <img src={assets.support_img} className='w-12 m-auto mb-5' alt="" />
    <p className='font-semibold'>Best Customer Support</p>
    <p className='text-gray-700'> We Proveide 24/7 Customer Support </p>
</div>
    </div>
  )
}

export default OurPolicy