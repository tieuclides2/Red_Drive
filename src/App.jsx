import "./App.css";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Upload from "./pages/Upload";
import FolderPage from "./pages/FolderPage";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Upload />} />
          <Route path="/folders" element={<FolderPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
