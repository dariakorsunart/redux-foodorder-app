import Filter from "./Filter"

const AllCategories = () => {
    return (<div>
        <h1>What kind of food wood you like?</h1>
        {['SEAFOOD', 'ITALIAN', 'APPETIZERS', 'SALADS', 'ALL'].map( category => {
            return <Filter key={category} category = {category}/>}
        )
        }
        <Filter/>
        </div>)
}

export default AllCategories