import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Logic: Every time the path changes, jump to the top
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;