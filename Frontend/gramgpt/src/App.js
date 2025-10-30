import './App.css';
import {Routes,Route } from 'react-router-dom';
import Navbar from './Content/Navbar';
import Home from './Content/Home';
import Advice from './Content/Advice';
import Dashboard from './Content/Dashboard';
import About from './Content/About';
function App() {
  return (
  <>
    <Navbar/>
      <Routes>

          <Route path='/Home' element={<Home/>}/>
          <Route path='/Advice' element={<Advice/>}/>
          <Route path='/Dashboard' element={<Dashboard/>}/>
          <Route path='/About' element={<About/>}/>
          
      </Routes>
  </>
  );
}

export default App;
