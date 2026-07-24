import React from "react";
import { useDispatch } from "react-redux";
import { toggleTheme } from "../../../../shared/State/themeSlice";

const Home = () => {
  let dispatch = useDispatch();

  let handleThemeChange = () =>{
    dispatch(toggleTheme());
  }
  return (
    <div>
      <h1>Home page</h1>
      <button onClick={handleThemeChange}>Change Theme</button>
    </div>
  );
};

export default Home;
