import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant", // "smooth" ki jagah "instant" rakhein taaki page khulte hi turant top par ho
    });
  }, [pathname]);

  return null;
}