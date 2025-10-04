import './App.css';
import routes from './router';
import { useRoutes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/footer';


function App() {
  let Router = useRoutes(routes);
  return (
    <div>
      <Navbar></Navbar>
      {Router}
      <Footer></Footer>
    </div>
  );
}

export default App;
