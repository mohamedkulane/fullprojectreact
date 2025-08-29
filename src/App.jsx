import { Route, Routes } from "react-router-dom";
import Header from "./components/header";
import Home from "./pages/home";
import About from "./pages/about";
import Shop from "./pages/shop";
import Blog from "./pages/blog";
import Contact from "./pages/contact";
import Cartpage from "./components/carpage";
import Footer from "./components/footer";

export default function App(){
  return <>
  <Header/>
  <Routes>
    <Route path="/" element={<Home/>}></Route>
    <Route path="/About" element={<About/>}></Route>
    <Route path="/Shop" element={<Shop/>}></Route>
    <Route path="/Blog" element={<Blog/>}></Route>
    <Route path="/Contact" element={<Contact/>}></Route>
    <Route path="/Cart" element={<Cartpage/>}></Route>
  </Routes>
  <Footer/>
  </>
}