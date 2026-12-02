
import { Routes,Route } from 'react-router-dom';
import {Home} from './home';
 import { About } from './about';
 import { Contact } from './contact';
import {Tech} from './tech';
 import { Projects } from './projects';


function App() {


  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/skills" element={<Tech />} />
      <Route path="/projects" element={<Projects />} />
    </Routes>
  );
}

export default App
