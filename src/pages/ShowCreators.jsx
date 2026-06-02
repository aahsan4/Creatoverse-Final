import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../client';
import Card from '../components/Card';

export default function ShowCreators() {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCreators() {
      const { data } = await supabase.from('creators').select();
      setCreators(data || []);
      setLoading(false);
    }
    fetchCreators();
  }, []);

  return (
    <main className="container">
      <nav>
        <ul>
          <li>
            <strong>Creatorverse ✨</strong>
          </li>
        </ul>
        <ul>
          <li>
            <Link to="/add" role="button">
              + Add Creator
            </Link>
          </li>
        </ul>
      </nav>

      {loading ? (
        <p>Loading...</p>
      ) : creators.length === 0 ? (
        <p>
          No creators yet. <Link to="/add">Add one!</Link>
        </p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.5rem',
            marginTop: '2rem',
          }}
        >
          {creators.map((c) => (
            <Card key={c.id} creator={c} />
          ))}
        </div>
      )}
    </main>
  );
}
