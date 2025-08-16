import getProduct from '@/api/product.api'
import Link from 'next/link'
import React from 'react'

export default  async function page() {


  const  data = await   getProduct();


  return (
    <div>

<div   className='flex   flex-wrap'>
     {data.map( prod =>     

       <PropductItem  key={prod._id}   prod={prod}></PropductItem>


     )}


</div>

<Link   href='/products/1'>1</Link>
<Link   href='/products/2'>2</Link>




    </div>
  )
}


function  PropductItem({prod}){
   return (
<div   className='w-1/4  bg-danger'>

   <img   className='w-full'          src={prod.imageCover}></img>


</div>
  
   )
}