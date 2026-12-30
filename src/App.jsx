import { useState } from 'react'
import './App.css'
import { WelcomePage } from './pages/WelcomePage'
import { QuestionPage } from './pages/QuestionPage'

function App() {
  const [selectedSubject, setSelectedSubject] = useState(null);

  return (
    <>
      {selectedSubject === null 
      ? <WelcomePage onSelect={setSelectedSubject}/> 
      : <QuestionPage quiz={selectedSubject} />}
    </>
  )
}

export default App
