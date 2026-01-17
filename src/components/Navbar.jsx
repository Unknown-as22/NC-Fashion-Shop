import { Link, NavLink } from "react-router";
import { useState } from "react";

function Navbar() {
  const [isopen, setisOpen] = useState(false);

  const toggleMenu = () => {
    setisOpen(!isopen);
  };

  return (
    <>
      <nav className="flex h-18 w-full items-center justify-between bg-sky-400 px-4 lg:h-16 lg:px-16">
        <h1 className="cursor-pointer text-xl font-bold text-white">
          <Link to="/">
          Fashion Shop
          </Link>
        </h1>
        <span
          onClick={toggleMenu}
          className="cursor-pointer text-xl text-white lg:hidden"
        >
          &#8801;
        </span>
             
             {/* Mobile View Navigation */}
        <ul
          className={`lg:hidden fixed inset-0 flex transform transition-all duration-400 flex-col items-center justify-center gap-3 bg-blue-500 opacity-80 ${isopen ? "translate-x-0" : "translate-x-130"}`}
        >
          <li>
            <NavLink  to="/"  onClick={toggleMenu} className={`text-3xl text-white`}>Home</NavLink>
          </li>
          <li>
            <NavLink  to="/shop"   onClick={toggleMenu} className={`text-3xl text-white`}>Shop</NavLink>
          </li>
          <li>
            <NavLink  to="/cart"  onClick={toggleMenu} className={`text-3xl text-white`}>Cart</NavLink>
          </li>
        </ul>



           {/* Desktop View Navigation  */}
        <ul className="hidden gap-4 text-white lg:flex">
          <li>
            <NavLink to="/" className={({isActive}) => isActive ? "text-yellow-400" : "text-white-400"}>Home</NavLink>
          </li>
          <li>
            <NavLink to="/shop" className={({isActive}) => isActive ? "text-yellow-400" : "text-white-400"}>Shop</NavLink>
          </li>
          <li>
            <NavLink to="/cart" className={({isActive}) => isActive ? "text-yellow-400" : "text-white-400"}>Cart</NavLink>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default Navbar;
