import React from 'react'

const NewsBox = () => {
    const onSubmitHandler=(event)=>{
        event.preventDefault();
    }
  return (
    <div className='text-center'>
        <p className='inline-block text-2xl font-medium text-white  border-2 bg-red-600 px-2 py-0.5 rounded'>Subscribe & Get 20% Off</p>
         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
        <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3' >
        <input className="w-full sm:flex-1 outline-none" type="email" placeholder="Enter your Email" required />
        <button type="submit" className="bg-black text-red-500 text-xs font-semibold  px-10 py-4">SUBSCRIBE</button>
        </form>
    </div>
  )
}

export default NewsBox