import React from 'react'
import ProductList from '../ProductList/ProductList'
import Cards from '../Cards/Cards'
import Banner from '../Banner/Banner'

const CategoryPage = ({title , bgImg , categories=[] , search}) => {
   let filteredItems = categories.includes('All')
        ? ProductList : ProductList.filter(item=>categories.includes(item.category)).filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );
    
    const renderProduct = filteredItems.map(product=>{
     
 
        return(
            <Cards   key={product.id}   product={product}/>
        )
    }) 

  return (

  <div>
    <Banner title={title} bgImage={bgImg} />

      <div className='grid hrid-cols-1 md:grid-cols-4 gap-9 py-20 max-w-[1400px] px-10 mx-auto' >
      {renderProduct}
    </div>
  </div>
  )
}

export default CategoryPage
