# Redux Food Order App

## App Description

The Redux Food Order App is a dynamic, single-page React application designed for browsing and ordering food. It leverages Redux Toolkit for robust state management across the shopping cart and user favorites. This application provides a seamless interface for users to explore a menu, manage a shopping cart, and track their favorite dishes in real-time.


## Key Features:

- Category Filtering: Users can filter a menu of dishes (Italian, Seafood, Appetizers, Salads) or view all items at once.
- Cart Management: An interactive cart system that allows users to select specific quantities and add items to their order.
- Persistent Shopping Cart: Add items with custom quantities. The cart updates instantly using Redux dispatch actions.
- Favorites System: A personalized "Favourites" panel where users can toggle a heart icon to save their favorite dishes for quick access.
- Responsive UI: Components are modularly organized into Dishes, Categories, and Cart for a clean user experience.


# Description
This project demonstrates advanced state management in React. It handles complex interactions like filtering data sets from local storage and syncing multiple state slices (Cart and Favourites) to create a cohesive user experience. The app uses a modular component architecture to ensure scalability and maintainability.

# Technologies Used
- Frontend: React.js
- State Management: Redux Toolkit (Slices for Cart, Dishes, and Favourites)
- Styling: CSS3 (Module-based layouts)


# Getting Started
## Prerequisites
- Node.js (v14.0.0 or higher)
- npm 


## Installation
1. Clone the repository:

    ```Bash
    git clone https://github.com/your-username/redux-foodorder-app.git
    ```

1. Navigate to the project directory:

    ```
    cd redux-foodorder-app
    ```

1. Install dependencies:

    ```
    npm install
    ```


## Running the App
To start the development server:

```
npm start
```

The app will be available at http://localhost:3000.

## Project Structure

```
src/
├── Components/         # UI Components (Cart, Dishes, Filter, Favourites)
├── data/               # Static data for dishes
├── redux/              # Redux store and slices (cartSlice, dishesSlice, etc.)
├── App.js              # Root component
└── index.js            # Entry point with Redux Provider
```
