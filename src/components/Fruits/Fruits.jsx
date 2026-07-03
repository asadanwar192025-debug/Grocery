import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgFruits from '../../assets/fruits-banner.jpg'
import { useAppContext } from "../../context/AppContext";



const Fruits = () => {
   const { search } = useAppContext();
  return (
    <div>
  <CategoryPage title="Fruits & Veggies" bgImg={BgFruits}  search={search} categories={["Fruits" , "Vegetables"]}/>
    </div>
  )
}

export default Fruits
