
export function Poster({ url, onClick }) {
  return (
    <img
      src={url}
      className="img-fluid"
      style={{ cursor: "pointer" }}
      onClick={onClick}
    />
  );
}




