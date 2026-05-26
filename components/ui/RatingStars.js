export default function RatingStars({ rating = 0, reviewCount = 0 }) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars.push(
        <span key={i} className="material-symbols-outlined star star-filled" aria-hidden="true">
          star
        </span>
      );
    } else if (i - 0.5 <= rating) {
      stars.push(
        <span key={i} className="material-symbols-outlined star star-half" aria-hidden="true">
          star_half
        </span>
      );
    } else {
      stars.push(
        <span key={i} className="material-symbols-outlined star star-empty" aria-hidden="true">
          star
        </span>
      );
    }
  }

  return (
    <div className="rating-stars" aria-label={`${rating} out of 5 stars`}>
      <div className="stars-row">
        {stars}
      </div>
      {rating > 0 && <span className="rating-number">{rating}</span>}
      {reviewCount > 0 && <span className="review-count">({reviewCount})</span>}
    </div>
  );
}
