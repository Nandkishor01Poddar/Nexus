import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Galaxy from "./pages/Galaxy";

import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Boot from "./pages/Boot";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Boot />} />
        <Route path="/home" element={<Home />} />

        <Route path="/galaxy" element={<Galaxy />} />

        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;