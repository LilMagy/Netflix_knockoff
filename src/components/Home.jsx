import { useEffect, useState } from "react";
import { Poster } from "./Poster";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { fetchMovies } from "../api";



function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMovies("Harry Potter")
      .then((data) => {
        if (data.Response === "False") throw new Error(data.Error);
        setMovies(data.Search);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <Container fluid>
      <h4 className="nf-h4">Harry Potter</h4>
      <Row md={10} className="g-0">
        {movies.map((m) => (
          <Col key={m.imdbID}>
            <Poster url={m.Poster} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Home;
