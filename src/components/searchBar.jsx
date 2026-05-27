function SearchBar(props) {

  return (
    <div className="search-container">
      <input type="text" id="searchInput" placeholder="Search movie..." onChange={props.onSearch}/>
      <select id="genreSelect"onChange={props.onSearch}>
        <option>All</option>
        <option>Sci-Fi</option>
        <option>Romance</option>
        <option>Drama</option>
      </select>
    </div>
  );
}

export default SearchBar;