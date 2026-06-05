import { useState } from "react"
import { Navbar, Controls } from "./components"
import { Outlet } from "react-router"
import { useMediaQuery } from "./hooks/useMediaQuery";

const App = () => {
  const [isZoom, setIsZoom] = useState(false);
  const [menu, setMenu] = useState(false)
  const [activePage, setActivePage] = useState(0)
  const isMobile = useMediaQuery()
  
  return (
    <div className="min-h-screen w-full bg-white grid place-content-center">
      <div className={`main-container shadow-lg bg-pink-50/55 relative transition-all p-0.5 duration-300 ${isZoom ? "zoomed" : ""} overflow-hidden`}>
        {/* mobile menu button */}
        <button onClick={() => setMenu((prev) => !prev)} aria-label="Toggle Menu" aria-expanded={menu} className={`sidebar:hidden absolute bg-surface p-1 xs:p-2 z-20 transition-all duration-300 custom-focus cursor-pointer top-1 ${menu ? "left-[190px]" : "left-1"}`}>
          <i className={`bx ${menu ? "bx-x" : "bx-menu"} text-3xl`}></i>
        </button>
        {/* controls */}
        <Controls isZoom={isZoom} setIsZoom={setIsZoom} activePage={activePage} setActivePage={setActivePage} menu={menu} /> 
        {/* Overlay color */}
        {
          menu && (
            <div
              className="fixed inset-0 bg-black/40 z-10 sidebar:hidden"
              onClick={() => setMenu(false)}
            />
          )
        }
        {/* left side menu */}
        <aside className={`absolute h-full top-0 max-sidebar:w-[240px] z-10 transition-transform duration-300 ${menu ? "translate-x-0" : "-translate-x-full"} sidebar:translate-x-0 sidebar:static`}>
          <Navbar activePage={activePage} setActivePage={setActivePage} menu={menu} setMenu={setMenu} />
        </aside>
        {/* right side main content */}
        <main inert={isMobile && menu} aria-hidden={isMobile && menu} className={`w-full h-full overflow-hidden relative`}>
          <Outlet context={{ setActivePage }} />
        </main>
      </div> 
    </div>
  )
}

export default App