import { useEffect, useState } from "react";

export const useMediaQuery = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 800);
    
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 800px)")
  
    const handleResize = (e) => {
      setIsMobile(e.matches)
    }
  
    setIsMobile(mediaQuery.matches)
  
    mediaQuery.addEventListener('change', handleResize)
    return () => mediaQuery.removeEventListener("change", handleResize)
  }, [])

  return isMobile
}