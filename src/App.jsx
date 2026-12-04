import Footer from "./components/Footer";
import Home from "./components/Home";
import Header from "./components/Header";
import SearchResults from "./components/SearchResult";

import { useState } from "react";

function App() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="app-layout">
      <Header onSearch={setSearchQuery} onHome={() => setSearchQuery("")} />
      <main className="app-main">
        {searchQuery ? <SearchResults query={searchQuery} /> : <Home />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
