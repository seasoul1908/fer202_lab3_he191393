import logo from './logo.svg';
import './App.css';
import Home from './pages/Home';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Students from './pages/Students'
import StudentDetail from './pages/StudentDetail';
import Header from './components/Header';
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/students' element={<Students />} />
          <Route path='/students/:id' element={<StudentDetail />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
