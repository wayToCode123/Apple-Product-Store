import { useEffect } from "react"
import { useLocation, useNavigate } from "react-router"

const Controls = ({ isZoom, setIsZoom, activePage, setActivePage, menu }) => {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const routeMap = {
      "/": 0,
      "/iphone": 1,
      "/macbook": 2,
      "/watch": 3,
      "/imac": 4
    }

    setActivePage(routeMap[location.pathname])
  }, [location.pathname, setActivePage])

  const handleGoBackToHomePage = () => {
    if (activePage !== 0 ) {
      navigate('/') // move to home page
      setActivePage(0) // home index
    }
  }

  return (
    <div aria-hidden={menu} inert={menu} className="absolute top-2 xs:top-3 right-3 flex gap-2 z-1">
      <button type="button" aria-label={isZoom ? "Zoom out" : "Zoom in"} className="custom-focus cursor-pointer" onClick={() => setIsZoom(!isZoom)}>
        <i className={`${isZoom ? "bx bxs-zoom-out" : "bx bxs-zoom-in"} text-lg md:text-xl xl:text-2xl 2xl:text-3xl text-accent`}></i>
      </button>

      <button type="button" aria-label="go back to home page" disabled={activePage === 0} onClick={handleGoBackToHomePage} className={`custom-focus ${activePage === 0 ? "cursor-not-allowed" : "cursor-pointer"}`}>
        <i className={`bx bx-x-circle text-lg md:text-xl xl:text-2xl 2xl:text-3xl ${activePage === 0 ? "text-accent-light" : "text-accent"}`}></i>
      </button>
    </div>
  )
}

export default Controls