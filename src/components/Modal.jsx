import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import ListGroup from "react-bootstrap/ListGroup";
import { getComments, postComment } from "../api";

function CommentsModal({ imdbID, show, onHide }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [text, setText] = useState("");
  const [rate, setRate] = useState(5);

  // fetch only when the modal is open
  useEffect(() => {
    if (!show) return;
    let ignore = false;
    setComments([]);  
    setLoading(true);
    setError(null);

    getComments(imdbID)
      .then((data) => !ignore && setComments(data))
      .catch((err) => !ignore && setError(err.message))
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true;
    };
  }, [show, imdbID]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const created = await postComment({
        comment: text.trim(),
        rate: Number(rate),
        imdbID,
      });
      setComments((prev) => [...prev, created]); // no refetch needed
      setText("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>

      <Modal show={show} onHide={onHide} scrollable>
        <Modal.Header closeButton>
          <Modal.Title>Commenti</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {loading && <p>Loading...</p>}
          {error && <p className="text-danger">{error}</p>}
          {!loading && comments.length === 0 && <p>No comments yet.</p>}

          <ListGroup className="mb-3">
            {comments.map((c) => (
              <ListGroup.Item key={c._id}>
                <strong>{c.author}</strong> · {c.rate}/5
                <div>{c.comment}</div>
              </ListGroup.Item>
            ))}
          </ListGroup>

          <Form id="comment-form" onSubmit={handleSubmit}>
            <Form.Control
              type="text"
              placeholder="Write a comment"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="mb-2"
            />
            <Form.Select value={rate} onChange={(e) => setRate(e.target.value)}>
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </Form.Select>
          </Form>
        </Modal.Body>

        <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Close</Button>
        <Button variant="primary" type="submit" form="comment-form">
          Add Comment
        </Button>
      </Modal.Footer>
    </Modal>
    </>
  );
}

export default CommentsModal;