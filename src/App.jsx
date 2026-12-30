import { BrowserRouter, Routes, Route } from 'react-router'
import './App.css'
import { WelcomePage } from './pages/WelcomePage'
import { QuestionPage } from './pages/QuestionPage'

function App() {
  return (
    // basename makes routes work under /simple-quiz-project/ on GitHub Pages
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/:subject" element={<QuestionPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
