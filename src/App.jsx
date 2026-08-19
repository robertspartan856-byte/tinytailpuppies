import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Puppies from "./pages/Puppies";
import PuppyProfile from "./pages/PuppyProfile";
import Apply from "./pages/Apply";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/puppies" element={<Puppies />} />
        <Route path="/puppies/:id" element={<PuppyProfile />} />
        <Route path="/apply" element={<Apply />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
