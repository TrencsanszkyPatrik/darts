import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Players from './Players';
import NewPlayer from './NewPlayer';
import Navbar from './Navbar';
import SinglePlayer from './SinglePlayer';

function App() {
  return (
    <>
      <Navbar />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jatekosok" element={<Players />} />
          <Route path="/ujjatekos" element={<NewPlayer />} />
          <Route path="/jatekos/:id" element={<SinglePlayer />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
