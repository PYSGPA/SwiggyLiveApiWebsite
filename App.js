import React from "react";
import ReactDOM from "react-dom/client";
import Swiggy from "./components/Swiggy"
import Cards from "./components/Cards";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <div className="mainBody">
        <Swiggy/>
    </div>
);