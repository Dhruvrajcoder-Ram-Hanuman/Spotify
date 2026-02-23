import Navbar from './Compo/Navbar';
import Cont from './Compo/main/body/Content';
import { BrowserRouter } from 'react-router-dom';
import './App.css';

function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <Navbar/>
      <Cont/>
    </div>
    </BrowserRouter>
  );
}

export default App;
