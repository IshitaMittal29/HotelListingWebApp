function Filters({
  locations,
  selectedLocation,
  selectedRating,
  sortOption,
  onLocationChange,
  onRatingChange,
  onSortChange,
}) {
  return (
    <div className="filters-panel">
      <div className="filter-group">
        <label>Location</label>

        <select
          value={selectedLocation}
          onChange={(event) => onLocationChange(event.target.value)}
        >
          <option value="all">All Locations</option>

          {locations.map((location) => (
            <option key={location} value={location}>
              {location}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Minimum Rating</label>

        <select
          value={selectedRating}
          onChange={(event) => onRatingChange(event.target.value)}
        >
          <option value="all">All Ratings</option>
          <option value="4">4★ and above</option>
          <option value="3">3★ and above</option>
          <option value="2">2★ and above</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Sort By</label>

        <select
          value={sortOption}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value="default">Recommended</option>
          <option value="price-low-high">Price: Low to High</option>
          <option value="price-high-low">Price: High to Low</option>
          <option value="rating-high-low">Rating: High to Low</option>
          <option value="name-a-z">Name: A to Z</option>
        </select>
      </div>
    </div>
  );
}

export default Filters;