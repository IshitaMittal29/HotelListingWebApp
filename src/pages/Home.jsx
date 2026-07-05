import { useEffect, useMemo, useState } from "react";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import HotelCard from "../components/HotelCard";
import { fetchHotels } from "../services/api";

function Home() {
  const [hotels, setHotels] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedRating, setSelectedRating] = useState("all");
  const [sortOption, setSortOption] = useState("default");

  useEffect(() => {
    async function loadHotels() {
      try {
        setLoading(true);
        setError("");

        const data = await fetchHotels();

        setHotels(data);
      } catch (error) {
        setError("Something went wrong while fetching hotels.");
      } finally {
        setLoading(false);
      }
    }

    loadHotels();
  }, []);

  const locations = useMemo(() => {
    return [...new Set(hotels.map((hotel) => hotel.location))].sort();
  }, [hotels]);

  const filteredHotels = useMemo(() => {
    let result = [...hotels];

    // Search

    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase();

      result = result.filter(
        (hotel) =>
          hotel.name.toLowerCase().includes(query) ||
          hotel.location.toLowerCase().includes(query)
      );
    }

    // Location Filter

    if (selectedLocation !== "all") {
      result = result.filter(
        (hotel) => hotel.location === selectedLocation
      );
    }

    // Rating Filter

    if (selectedRating !== "all") {
      result = result.filter(
        (hotel) => hotel.rating >= Number(selectedRating)
      );
    }

    // Sorting

    switch (sortOption) {
      case "price-low-high":
        result.sort(
          (a, b) => Number(a.price) - Number(b.price)
        );
        break;

      case "price-high-low":
        result.sort(
          (a, b) => Number(b.price) - Number(a.price)
        );
        break;

      case "rating-high-low":
        result.sort((a, b) => b.rating - a.rating);
        break;

      case "name-a-z":
        result.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
        break;

      default:
        break;
    }

    return result;
  }, [
    hotels,
    searchTerm,
    selectedLocation,
    selectedRating,
    sortOption,
  ]);

  return (
    <section className="container page-section">
      <div className="hero-section">
        <div>
          <p className="eyebrow">
            Premium Hotel Booking Experience
          </p>

          <h2>Find your perfect hotel stay</h2>

          <p>
            Explore comfortable hotels, compare prices,
            check ratings, and view detailed information
            before choosing your stay.
          </p>
        </div>
      </div>

      <div className="controls-card">
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <Filters
          locations={locations}
          selectedLocation={selectedLocation}
          selectedRating={selectedRating}
          sortOption={sortOption}
          onLocationChange={setSelectedLocation}
          onRatingChange={setSelectedRating}
          onSortChange={setSortOption}
        />
      </div>

      <div className="section-heading">
        <div>
          <p className="eyebrow">Explore Hotels</p>
          <h2>Recommended Stays</h2>
        </div>

        <p className="hotel-count">
          {filteredHotels.length} hotels found
        </p>
      </div>

      {loading && (
        <p className="status-message">
          Loading hotels...
        </p>
      )}

      {error && (
        <p className="error-message">
          {error}
        </p>
      )}

      {!loading && !error && (
        <div className="hotel-grid">
          {filteredHotels.map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Home;