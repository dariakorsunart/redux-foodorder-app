import './App.css';
import Dishes from './Components/DishesComponents/Dishes';
import AllCategories from './Components/Filter/AllCategories';
import Cart from './Components/Cart/Cart';
import FavouritesPanel from './Components/Favourites/FavouritesPanel';

function App() {
  return (
    <div className="App">
      <div className='block'>
        <AllCategories/>
        <Cart />
        <p>----------</p>
        <FavouritesPanel/>
      </div>
      <div className='block'>
        <Dishes/>
        
      </div>
    </div>
  );
}

export default App;
