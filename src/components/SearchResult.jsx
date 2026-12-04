import { fetchMovies } from "../api";
import { useState, useEffect } from "react";
import { Poster } from "./Poster";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

export default function SearchResults({ query }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    fetchMovies(query)
      .then((data) => {
        if (ignore) return;
        if (data.Response === "False") {
          setMovies([]);
          setError(data.Error);
        } else {
          setMovies(data.Search);
        }
      })
      .catch((err) => !ignore && setError(err.message))
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true; // se cerchi due volte di fila, ignora la risposta vecchia
    };
  }, [query]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <Container fluid>
      <h2>Risultati per "{query}"</h2>
      <Row md={6} className="g-0">
        {movies.map((m) => (
          <Col key={m.imdbID}>
            <Poster url={m.Poster} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}
