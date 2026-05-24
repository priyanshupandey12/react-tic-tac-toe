import { BrowserRouter } from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'
import StopwatchTimer from './components/StopwatchTimer'
import TictacToe from './components/TicTac'
function App() {


  return (
    <BrowserRouter>
        <Routes>
        <Route path="/" element={<StopwatchTimer />} />
         <Route path="/tictactoe" element={<TictacToe />} />
      </Routes>

      
    </BrowserRouter>
  )
}

export default App
