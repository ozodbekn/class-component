import React from "react";
import { Link, NavLink } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-violet-300">
      <div className="container flex justify-between items-center p-5">
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/user"}>User</NavLink>
        <NavLink to={"/product"}>Product</NavLink>
      </div>
    </header>
  );
};

export default Header;
