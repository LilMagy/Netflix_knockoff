import { useEffect, useState } from "react";
import { Poster } from "./Poster";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import CommentsModal from "./Modal";
import { fetchMovies } from "../api";

function MovieRow({ title, movies, onSelect }) {
  return (
    <>
      <h4 className="nf-h4">{title}</h4>
      <Row md={10} className="g-0 mb-4">
        {movies.map((m) => (
          <Col key={m.imdbID} className="nf-poster-col">
            <Poster url={m.Poster} onClick={() => onSelect(m.imdbID)} />
          </Col>
        ))}
      </Row>
    </>
  );
}

function Home() {
  const [saga1, setSaga1] = useState([]);
  const [saga2, setSaga2] = useState([]);
  const [saga3, setSaga3] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    let ignore = false;

    // returns [] instead of throwing when a saga has no results
    const load = (query) =>
      fetchMovies(query).then((data) => {
        if (data.Response === "False") throw new Error(`${query}: ${data.Error}`);
        return data.Search;
      });

    Promise.all([
      load("Harry Potter"),
      load("Lord of the Rings"),
      load("Star Wars"),
    ])
      .then(([s1, s2, s3]) => {
        if (ignore) return;
        setSaga1(s1);
        setSaga2(s2);
        setSaga3(s3);
      })
      .catch((err) => !ignore && setError(err.message))
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <Container fluid>
      <MovieRow title="Harry Potter" movies={saga1} onSelect={setSelectedId} />
      <MovieRow title="Lord of the Rings" movies={saga2} onSelect={setSelectedId} />
      <MovieRow title="Star Wars" movies={saga3} onSelect={setSelectedId} />

      <CommentsModal
        imdbID={selectedId}
        show={selectedId !== null}
        onHide={() => setSelectedId(null)}
      />
    </Container>
  );
}

export default Home;