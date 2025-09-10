import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRouter from "./pages";

const App = () => {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
};

export default App;
