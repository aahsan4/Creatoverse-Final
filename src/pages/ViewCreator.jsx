import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../client';

export default function ViewCreator() {
  const { id } = useParams();
  const [creator, setCreator] = useState(null);

  useEffect(() => {
    async function fetchCreator() {
      const { data } = await supabase
        .from('creators')
        .select()
        .eq('id', id)
        .single();
      setCreator(data);
    }
    fetchCreator();
  }, [id]);

  if (!creator)
    return (
      <main className="container">
        <p>Loading...</p>
      </main>
    );

  return (
    <main className="container" style={{ maxWidth: '700px' }}>
      <nav>
        <ul>
          <li>
            <Link to="/">← Back to all creators</Link>
          </li>
        </ul>
        <ul>
          <li>
            <Link to={`/edit/${creator.id}`} role="button">
              Edit
            </Link>
          </li>
        </ul>
      </nav>

      {creator.imageURL && (
        <img
          src={creator.imageURL}
          alt={creator.name}
          style={{
            width: '100%',
            height: '320px',
            objectFit: 'cover',
            borderRadius: '8px',
            marginBottom: '1.5rem',
          }}
        />
      )}

      <hgroup>
        <h1>{creator.name}</h1>
        <h2>
          <a href={creator.url} target="_blank" rel="noreferrer">
            {creator.url} →
          </a>
        </h2>
      </hgroup>

      <p>{creator.description}</p>
    </main>
  );
}
