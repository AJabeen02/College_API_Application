
import { useState, useEffect } from 'react';

function App() {
  const [age, setAge] = useState(18);
  const [search, setSearch] = useState("");
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts');
      const result = await res.json();

      if (search.trim()) {
        const filteredData = result.filter((item) =>
          item.title.toLowerCase().includes(search.toLowerCase())
        );

        setData(filteredData);
      } else {
        setData(result);
      }
    };

    fetchPosts();
  }, [search]);

  return (
    <div>
      <h2>Search Posts</h2>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search posts"
      />

      {data.map((item) => (
        <p key={item.id}>{item.title}</p>
      ))}
    </div>
  );
}

export default App;
