import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../client';

export default function AddCreator() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    url: '',
    description: '',
    imageURL: '',
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await supabase.from('creators').insert([
      {
        name: form.name,
        url: form.url,
        description: form.description,
        imageURL: form.imageURL,
      },
    ]);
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

      <h1>Add a Creator</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            name="name"
            value={form.name}
            placeholder="e.g. Marques Brownlee"
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Channel URL
          <input
            name="url"
            value={form.url}
            placeholder="https://youtube.com/..."
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Description
          <textarea
            name="description"
            value={form.description}
            placeholder="What kind of content do they make?"
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Image URL <small>(optional)</small>
          <input
            name="imageURL"
            value={form.imageURL}
            placeholder="https://..."
            onChange={handleChange}
          />
        </label>

        <button type="submit">Add Creator</button>
      </form>
    </main>
  );
}
