export async function fetchMovies(title) {
  const res = await fetch(
    `https://www.omdbapi.com/?s=${encodeURIComponent(title)}&apikey=63bccecc`,
  );
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

const BASE_URL = 'https://striveschool-api.herokuapp.com/api/comments/';

const headers = {
  Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2YjEyZThkNmM0NTZjZDAwMTVjNjIxZjEiLCJpYXQiOjE3OTY0MDEzNjYsImV4cCI6MTc5NzYxMDk2Nn0.xaixwQvFT1Wulw3fyh-K6kfO58KXuSkskMNFQkWX1ok",
  'Content-Type': 'application/json',
};

export async function getComments(imdbID) {
  const res = await fetch(BASE_URL + imdbID, { method: 'GET', headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function postComment({ imdbID, comment, rate }) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ comment, rate: String(rate), elementId: imdbID }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
