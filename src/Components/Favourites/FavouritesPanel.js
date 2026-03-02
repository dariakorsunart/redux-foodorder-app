import { useSelector, useDispatch } from "react-redux";
import { toggleFavourite } from "../../redux/favouritesSlice";
import dataDishes from "../../data/dataDishes";



const FavouritesPanel = () => {
  const dispatch = useDispatch();

  const favourites = useSelector(state => state.favourites || []);
  //const dishes = useSelector(state => state.dishes.dishes  || []); 
  const favouriteDishes = dataDishes.filter(dish =>
    favourites.includes(dish.id)
  );

  //const favouriteDishes = dishes.filter(dish =>
  //  favourites.includes(dish.id)
  //);

  if (favouriteDishes.length === 0) {
    return  <div>
                <h2>Your favourites ❤️ (0)</h2>
                <p>Not selected yet</p>
            </div>; 
  }
  


  return (
    <div>
      <h2>Your favourites ❤️ ({favouriteDishes.length})</h2>

      {favouriteDishes.map(dish => (
        <div key={dish.id} style={{ marginBottom: "10px" }}>
          <p>{dish.name}</p>

          <span onClick={() => dispatch(toggleFavourite(dish.id))}>
            <img class="icon" src="https://img.icons8.com/material-outlined/48/000000/trash--v1.png"></img>
          </span>
        </div>
      ))}
    </div>
  );
};

export default FavouritesPanel;