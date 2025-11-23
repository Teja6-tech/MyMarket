
import { Route, Routes } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Component from "./Componet";
import Navbar from "./Navbar";
import Mycart from "./Mycart";
import Nonveg from "./Nonveg";
import Aboutus from "./Aboutus";
import Contact from "./Contact";
import Order from "./Order";

function App(){
  return(
    <div>
      <Navbar />
      <>
      <Routes>
       <Route path="/home"  element={<Home/>}/>
       <Route path="/about" element={<About/>}/>
       <Route path="/component" element={<Component/>}/>
       <Route path="/nonveg" element={<Nonveg/>}/>
       <Route path="/mycart" element={<Mycart/>}/>
       <Route path="/aboutus" element={<Aboutus/>}/>
       <Route path="/contact" element={<Contact/>}/>
       <Route path="/order" element={<Order/>}/>
       </Routes>
      </>
    </div>
  );
 }

export default App;
