import Dish from "./Dish" 
import dataDishes from "../../data/dataDishes"
import { useSelector } from "react-redux"
import { getSelectedCategory } from "../../redux/dishesSlice"
const Dishes = () => {
    const selectedCategory = useSelector(getSelectedCategory)
    return (dataDishes.filter(
        dish => {
            if(selectedCategory === "ALL"){
                return true
            }else{
                return selectedCategory === dish.category
            }
        }
    ).map(
        dataDish => <Dish key={dataDish.id} dish={dataDish}/>))
}

export default Dishes