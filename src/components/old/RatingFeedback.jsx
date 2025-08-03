export default function RatingFeedback({ rating, closeModel }) {
  return (
    <div>
      <h2>Thank you for your feedback!</h2>
      <p>
        you rated us {rating} {rating > 1 ? "stars" : "star"}
      </p>
      <button onClick={closeModel}>Close</button>
    </div>
  );
}
