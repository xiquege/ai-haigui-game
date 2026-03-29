import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Game } from './pages/Game';
import { Result } from './pages/Result';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/game/:storyId" element={<Game />} />
        <Route path="/result/:storyId" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;