export async function fetchMovies(title) {
  const res = await fetch(
    `https://www.omdbapi.com/?s=${encodeURIComponent(title)}&apikey=63bccecc`,
  );
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}