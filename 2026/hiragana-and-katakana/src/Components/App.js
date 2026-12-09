import Navbar from "./Navbar";
import { Routes, Route } from "react-router";
import Hiragana from "./Japanese/Hiragana";
import Katakana from "./Japanese/Katakana";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/katakana" element={<Katakana />} />
          <Route path="/" element={<Hiragana />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
