import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ChessTrack from './pages/ChessTrack'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chesstrack" element={<ChessTrack />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App