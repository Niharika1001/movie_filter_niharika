function MovieCard(props) {

  return (

    <div className="movie-card"id={"movie-" + props.id} data-title={props.title}data-genre={props.genre}>
    <h2>{props.title}</h2>

     <p>
        <strong>Year:</strong>
        {props.year}
      </p>

      <p>
        <strong>Rating:</strong>
        {props.rating}
      </p>

      <p>
        <strong>Genre:</strong>
        {props.genre}
      </p>

      <p>{props.description}</p>

      <button onClick={() =>props.onShowMore(props.title)}>
        Show More
      </button>

      <button onClick={() =>props.onDelete(props.id)}>
        Delete
      </button>

    </div>
  );
}

export default MovieCard;