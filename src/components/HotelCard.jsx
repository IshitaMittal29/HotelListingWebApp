import { Link } from "react-router-dom";

function HotelCard({ hotel }) {
  return (
    <article className="hotel-card">
      <div className="hotel-image-wrapper">
        <img src={hotel.thumbnail} alt={hotel.name} className="hotel-image" />
        <span className="rating-badge">★ {hotel.rating}</span>
      </div>

      <div className="hotel-card-content">
        <p className="hotel-location">{hotel.location}</p>
        <h3>{hotel.name}</h3>

        <p className="hotel-description">
          {hotel.description.length > 100
            ? `${hotel.description.slice(0, 100)}...`
            : hotel.description}
        </p>

        <div className="hotel-card-footer">
          <p className="hotel-price">
            ₹{Number(hotel.price).toLocaleString("en-IN")}
            <span>/ night</span>
          </p>

          <Link to={`/hotel/${hotel.id}`} className="details-btn">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default HotelCard;