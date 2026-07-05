import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchHotelById } from "../services/api";

function HotelDetails() {
  const { id } = useParams();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadHotel() {
      try {
        setLoading(true);
        setError("");

        const data = await fetchHotelById(id);

        setHotel(data);
      } catch (error) {
        setError("Unable to load hotel details.");
      } finally {
        setLoading(false);
      }
    }

    loadHotel();
  }, [id]);

  if (loading) {
    return (
      <section className="container page-section">
        <p className="status-message">
          Loading hotel details...
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="container page-section">
        <p className="error-message">
          {error}
        </p>
      </section>
    );
  }

  return (
    <section className="container page-section">
      <Link to="/" className="back-link">
        ← Back to Hotels
      </Link>

      <div className="hotel-details-card">
        <img
          src={hotel.thumbnail}
          alt={hotel.name}
          className="details-image"
        />

        <div className="details-content">
          <p className="details-location">
            📍 {hotel.location}
          </p>

          <h1>{hotel.name}</h1>

          <div className="details-meta">
            <span>⭐ {hotel.rating}</span>

            <span>
              ₹
              {Number(hotel.price).toLocaleString(
                "en-IN"
              )}
              / night
            </span>
          </div>

          <h3>About This Hotel</h3>

          <p className="details-description">
            {hotel.description}
          </p>
        </div>
      </div>
    </section>
  );
}

export default HotelDetails;