import { useState} from "react"
import ChangeQuantity from "../Cart/ChangeQuantity"
import { addItemToCart } from "../../redux/cartSlice"
import { toggleFavourite } from "../../redux/favouritesSlice";
import { useDispatch, useSelector } from "react-redux"


const Dish = ({dish}) => {
    const [quantity, setQuantity] = useState(1)
    const dispatch = useDispatch()
    const favourites = useSelector(state => state.favourites);
    const isFavourite = favourites.includes(dish.id);
    return (<div>
        <img src={ `./${dish.img}.jpg` } alt={dish.name} />
        <h2>{dish.name}</h2>
        
        <p>$ {dish.price}</p>
        <ChangeQuantity quantity={quantity} setQuantity={setQuantity}/>
        
        <span><button onClick={()=> dispatch(addItemToCart({dish,quantity}))}>add to cart</button>
        <button onClick={() => dispatch(toggleFavourite(dish.id))}>{isFavourite ? "❤️" : "🤍"}</button>
        </span>
    </div>)
}

export default Dish