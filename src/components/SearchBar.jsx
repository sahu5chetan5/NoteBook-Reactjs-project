function SearchBar({search, setSearch}){
    return (
        <div className="search-box">

            <label>Search Notes:</label>
            <input
            type="text"
            value = {search}
            onChange={(e)=>setSearch(e.target.value)}
            />
        </div>
    )

}

export default SearchBar
