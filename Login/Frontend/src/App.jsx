import React, { useEffect, useState } from "react";
import Nav from "./Components/Nav";
import MainRoutes from "./Routes/Main.routes.jsx";

const App = () => {
  const [Auth, setAuth] = useState(false);

  useEffect(() => {
    if (
      window.location.pathname === "/login" ||
      window.location.pathname === "/register"
    ) {
      setAuth(true);
    } else {
      setAuth(false);
    }
  });

  return (
    <div>
      {!Auth && (
        <>
          <Nav />
        </>
      )}
      <MainRoutes />
    </div>
  );
};

export default App;
