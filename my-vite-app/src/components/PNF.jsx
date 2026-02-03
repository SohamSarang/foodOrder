import React from "react";
import { Link } from "react-router-dom";
function PNF() {
  return (
    <div>
      <div className="pnf justify-content-center align-items-center">
        <div className="pnf-title justify-content-center align-items-center ">
          <p align="center">
          <h1>404</h1>
          <h2>Opps...! Page Not Found</h2>
        </p></div>
        <p align="center">
        <Link to="/" className="btnLink text-decoration-none"  >
          <h5>Back to Home</h5>
        </Link></p>
      </div>
    </div>
  );
}

export default PNF;
