import React from "react";
import { useNavigate } from "react-router";
import GSAPButtonRevealAnimation from "./GSAPButtonRevealAnimation";

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="w-screen h-screen bg-gray-950 flex flex-col items-center justify-center gap-10">
      <h1 className="text-5xl text-white">OOPS! Page Not Found.</h1>
      <GSAPButtonRevealAnimation label={"Go Back"} onClick={() => navigate(-1)} />
    </div>
  );
};

export default NotFound;
