import React from 'react'
import Banner from '../Banner/Banner'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgSeaFood from '../../assets/seafood-banner.jpg'
import { useAppContext } from "../../context/AppContext";
const SeaFood = () => {
    const { search } = useAppContext();
  return (
   
     
      <div>
      
        <CategoryPage title="Meat and SeaFood" bgImg={BgSeaFood}   categories={["SeaFood" , "Meat"]} search={search}/>
      </div>

  )
}

export default SeaFood
