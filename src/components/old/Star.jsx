const Star = ({
  star,
  hover,
  rating,
  color,
  setHover,
  ratingClick,
  hoverLeave,
}) => {
  return (
    <span
      onClick={() => ratingClick(star)}
      onMouseEnter={() => setHover(star)}
      onMouseLeave={hoverLeave}
      className="star"
      style={{ color: star <= (hover || rating) ? color : "#ccffff" }}
    >
      {"\u2605"}
    </span>
  );
};

export default Star;
