import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Players from './Players';
import NewPlayer from './NewPlayer';
import Navbar from './Navbar';

function App() {
  return (
    <>
      <Navbar />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jatekosok" element={<Players />} />
          <Route path="/ujjatekos" element={<NewPlayer />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
