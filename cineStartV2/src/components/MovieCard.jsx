import './MovieCard.css';

const MovieCard = ({ title, image, badge }) => {
  return (
    <div className="movie-card">
      <div className="movie-card-image">
        <img src={image} alt={title} />
        {badge && <div className={`badge ${badge.type}`}>{badge.text}</div>}
      </div>
    </div>
  );
};

export default MovieCard;
