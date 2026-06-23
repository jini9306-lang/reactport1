import { BrowserRouter, Route, Routes } from "react-router-dom";

import './App.css';
import HomeView from "./views/HomeView";
import SubPage from "./views/SubPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomeView />} />
          <Route path="/sub1" element={<SubPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
