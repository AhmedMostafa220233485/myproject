import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import  NavBar  from './compoments/navBar'; 
import  {Banner}  from './compoments/Banner';
import Skill from './compoments/Skill'
function App() {
  return (
    <div className="App">
      <NavBar />
       <Banner />
       <Skill />
    </div>
  );
}

export default App;