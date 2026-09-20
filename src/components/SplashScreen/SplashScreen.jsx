
import React, { useEffect } from "react";
import "./SplashScreen.css";
import logo from "../../assets/logo.png";

export default function SplashScreen({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="splash">
      <div className="splash__content">
        <img
          src={logo}
          alt="Jeevan Fine Art Photography"
          className="splash__logo"
        />
      </div>
    </div>
  );
}

