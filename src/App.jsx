import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Error from "./pages/Error";
import {BrowserRouter,Routes, Route} from "react-router";

function App() {
  return (
    <>
      <BrowserRouter>
      <div className="flex flex-col min-h-screen">
      <Navbar/>
      <Routes>
        
        <Route path="/" element = {<Home/>}/>
        <Route path="/shop" element = {<Shop/>}/>
        <Route path="/cart" element = {<Cart/>}/>
        <Route path="*" element = {<Error/>}/>
        
      </Routes>
      <Footer/>
      </div>
      </BrowserRouter>
    </>
  );
}

export default App;

// Alt + Shift + f, is to activate the tailwind css automatic class function
