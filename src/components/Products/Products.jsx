import React, { useState } from 'react'
import Heading from '../Heading/Heading'
import ProductList from '../ProductList/ProductList'
import Cards from '../Cards/Cards'
import Button from '../Button/Button'
import {Link} from 'react-router-dom'
import { useAppContext } from "../../context/AppContext";

const Products = () => {
   const { search} = useAppContext();
    const categories = ['All' , 'Fruits' , 'Vegetables' , 'Dairy' , 'SeaFood']
    const [activeTab , setActiveTab] = useState("All");

   const filteredItems = ProductList.filter((item) => {
     const categoryMatch = activeTab === "All" || item.category === activeTab;
     const searchMatch = item.title .toLowerCase() .includes(search.toLowerCase());
     
     
  console.log(
    item.title,
    categoryMatch,
    searchMatch
  );
     return categoryMatch && searchMatch; });

    const renderCards = filteredItems.map((product) => (
      <Cards      key={product.id}
    product={product} />
  
));

  return (
    <section>
        <div className='max-w-[1400px] mx-auto px-10 py-20'>
            <Heading highlights="Our" heading="Products" />

            <div className='flex flex-wrap gap-3 justify-center mt-10'>
                {categories.map((category) =>(
                      <button key={category} 
                      
                      className={`px-5 py-2    cursor-pointer text-lg ${activeTab === category  ? 'bg-gradient-to-b from-orange-400 to-orange-500 text-white'  : 'bg-zinc-100'}`}
                      onClick={()=>setActiveTab(category)}
                      >
                        {category}
                    </button>
                )
                  

                )}
            </div>

            <div className='grid  grid-cols-1 md:grid-cols-4 gap-9 mt-20'>
              {renderCards}
            </div>

            <div className='flex justify-center mt-20'>
               <Link to="/allproducts" className='bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg 
    md:text-lg text-md  hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer'>View All</Link>


             
            </div>

        </div>
    </section>
  )
}

export default Products


