import React from "react";
import { Route, Routes } from "react-router-dom";
import Product from "./Product/Product";
import Home from "./Home/Home";
import MainLayout from "./Layout";
import User from "./User/User";

const AppRouter = () => {
  return (
    <React.Fragment>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/user" element={<User />} />
          <Route path="/product" element={<Product />} />
        </Route>
        <Route
          path="/*"
          element={
            <div className="text-9xl uppercase text-center text-red-500">
              <h1 className="text-3xl">404 not found</h1>
            </div>
          }
        />
      </Routes>
    </React.Fragment>
  );
};

export default AppRouter;
