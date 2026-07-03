import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgDairy from '../../assets/dairy-banner.jpg'
import { useAppContext } from "../../context/AppContext";


const Dairy = () => {
    const { search } = useAppContext();
  return (
    <div>
       <CategoryPage title="Dairy & Eggs" bgImg={BgDairy} categories={["Dairy"]}    search={search}/>
    </div>
  )
}

export default Dairy
