import React from 'react'
import {FaHeart , FaPlus} from 'react-icons/fa'
import Button from '../Button/Button'
import { useAppContext } from "../../context/AppContext";


const Cards = ({ product }) => {
  const { addToCart } = useAppContext();
  

 

  return (
    <div className='bg-zinc-100 p-5 rounded-xl'>
        <div className='flex justify-between'>
            <span className='text-3xl text-zinc-300'><FaHeart/></span>
            <button
  className="bg-gradient-to-b from-orange-400 to-orange-500 text-white text-xl px-4 py-3 rounded-lg"
  onClick={() => addToCart(product)}
>
  <FaPlus />
</button>
         </div>




        <div className='  w-full  h-50 '>
            <img src={product.image} alt="" className='w-full h-full mx-auto object-contain'/>
        </div>

        <div className='text-center'> 
            <h3 className='2xl font-semibold '>{product.title}</h3> 
            <p className='text-2xl font-bold mt-4 mb-3'>  ${product.price.toFixed(2)}</p>
            <Button content="Shop Now"/>
            
           
        </div>
      
      
    </div>
  )
}

export default Cards
