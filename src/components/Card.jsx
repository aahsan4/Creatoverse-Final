import { Link } from 'react-router-dom';

export default function Card({ creator }) {
  return (
    <article>
      {creator.imageURL && (
        <img
          src={creator.imageURL}
          alt={creator.name}
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            borderRadius: '4px',
          }}
        />
      )}
      <hgroup>
        <h2>{creator.name}</h2>
        <h3>
          <a href={creator.url} target="_blank" rel="noreferrer">
            Visit channel →
          </a>
        </h3>
      </hgroup>
      <p>{creator.description}</p>
      <footer>
        <Link to={`/creator/${creator.id}`} role="button" className="outline">
          View
        </Link>
        <Link
          to={`/edit/${creator.id}`}
          role="button"
          className="outline contrast"
        >
          Edit
        </Link>
      </footer>
    </article>
  );
}
