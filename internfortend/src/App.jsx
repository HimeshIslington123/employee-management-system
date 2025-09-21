import { useState } from 'react';
import './App.css';
import Home from './Home';
import Form from './Form';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  const [count, setCount] = useState(0);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Form />} />       {/* Default route */}
        <Route path="/home" element={<Home />} /> 
         <Route path="/form" element={<Form />} />    {/* Home route */}
      </Routes>
    </Router>
  );
}

export default App;
