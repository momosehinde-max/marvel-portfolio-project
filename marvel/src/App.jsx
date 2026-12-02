import {Marve} from "./marvel/fest"
import { Name } from "./marvel/home"
import { Mesag } from "./marvel/mesag"
import { Routes, Route } from "react-router-dom";
function App() {

  return ( 
    <Routes>
      < Route path="/" element={<Marve />} />

      < Route path="/home" element={<Name />} />

      < Route path="/mesag" element={<Mesag />} />
     </Routes>
  )
}

export default App
