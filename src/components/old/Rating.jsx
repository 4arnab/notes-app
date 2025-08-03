import { useState } from "react";
import Star from "./Star";
import RatingFeedback from "./RatingFeedback";
import Button from "./Button";
const Rating = ({ heading = "Rate your experience", color = "green" }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const feedbackMessage = ["Poor", "Terrible", "Average", "Good", "Excellent"];
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  const closeModel = () => {
    setSubmitted(false);
    setHover(0);
    setRating(0);
  };

  const handleSubmit = () => {
    if (rating > 0) {
      setSubmitted(true);
    }
  };
  return (
    <div className="rating-container">
      <h2> {heading}</h2>
      <div className="start">
        {stars.map((star, index) => (
          <Star
            key={star}
            star={star}
            hoverLeave={() => setHover(0)}
            setHover={setHover}
            ratingClick={setRating}
            rating={rating}
            hover={hover}
            color={color}
          />
        ))}
        <div>
          {rating > 0 && <p>{feedbackMessage[rating - 1]}</p>}
          <Button onClick={handleSubmit} disabled={rating === 0}>
            Submit ratings
          </Button>

          {submitted && (
            <RatingFeedback rating={rating} closeModel={closeModel} />
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    fontFamily: "cursive",
  },
};
export default Rating;
