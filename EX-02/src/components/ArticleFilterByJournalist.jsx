import { useEffect, useState } from 'react';
import axios from 'axios'

export default function ArticleFilterByJournalist() {
  const [articles, setArticles] = useState([]);
  const [journalists, setJournalists] = useState([]);
  const [selectedJournalist, setSelectedJournalist] = useState("");
  // Fetch all articles when component mounts
  useEffect(() => {
    fetchArticles();
    fetchJournalists();
  }, []);

  const fetchArticles = async () => {
    // Fetch articles from the API
     try {
      const res = await axios.get(
        "http://localhost:5000/articles"
      );

      setArticles(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchJournalists = async () => {
    // Fetch journalists from the API
    try {
      const res = await axios.get(
        "http://localhost:5000/journalists"
      );

      setJournalists(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const applyFilter = async () => {
    if (!selectedJournalist) {
      fetchArticles();
      return;
    }

    try {
      const res = await axios.get(
        `http://localhost:5000/journalists/${selectedJournalist}/articles`
      );

      setArticles(res.data);
    } catch (err) {
      console.log(err);
    }
  };
  const resetFilter = () => {
    setSelectedJournalist("");
    fetchArticles();
  };

  return (
    <div>
      <h2>Articles</h2>
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <label htmlFor="journalistFilter">Filter by Journalist:</label>
        <select id="journalistFilter">
          <option value="">All Journalists</option>
          {/* Options for journalists */}
          {journalists.map((journalist) => (
          <option key={journalist.id} value={journalist.id}>
            {journalist.name}
          </option>
          ))}
        </select>

        <button
          onClick={() => {
            // Logic to apply filters
            applyFilter()
          }}
        >Apply Filters</button>
        <button
          onClick={() => {
            // Logic to reset filters
            resetFilter()
          }}
        >Reset Filters</button>
      </div>

      <ul>
        {articles.map(article => (
          <li key={article.id}>
            <strong>{article.title}</strong> <br />
            <small>By Journalist #{article.journalistId} | Category #{article.categoryId}</small><br />
            <button disabled>Delete</button>
            <button disabled>Update</button>
            <button disabled>View</button>
          </li>
        ))}
      </ul>
    </div>
  );
}