import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../client';

export default function EditCreator() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    url: '',
    description: '',
    imageURL: '',
  });

  useEffect(() => {
    async function fetchCreator() {
      const { data } = await supabase
        .from('creators')
        .select()
        .eq('id', id)
        .single();
      if (data) setForm(data);
    }
    fetchCreator();
  }, [id]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleUpdate = async (e) => {
    e.preventDefault();
    await supabase
      .from('creators')
      .update({
        name: form.name,
        url: form.url,
        description: form.description,
        imageURL: form.imageURL,
      })
      .eq('id', id);
    navigate('/');
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete ${form.name}? This can't be undone.`)) return;
    await supabase.from('creators').delete().eq('id', id);
    navigate('/');
  };

  return (
    <main className="container" style={{ maxWidth: '600px' }}>
      <nav>
        <ul>
          <li>
            <Link to="/">← Back</Link>
          </li>
        </ul>
      </nav>

      <h1>Edit Creator</h1>

      <form onSubmit={handleUpdate}>
        <label>
          Name
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Channel URL
          <input name="url" value={form.url} onChange={handleChange} required />
        </label>
        <label>
          Description
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Image URL <small>(optional)</small>
          <input
            name="imageURL"
            value={form.imageURL || ''}
            onChange={handleChange}
          />
        </label>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button type="submit" style={{ flex: 1 }}>
            Save changes
          </button>
          <button
            type="button"
            className="outline contrast"
            onClick={handleDelete}
            style={{ flex: 1 }}
          >
            Delete creator
          </button>
        </div>
      </form>
    </main>
  );
}
