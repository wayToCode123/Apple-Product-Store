import { navItems } from "../data"
import NavItem  from "../components/NavItem"
import { useMediaQuery } from "../hooks/useMediaQuery"

const Navbar = ({ activePage, setActivePage, menu, setMenu }) => {
  const isMobile = useMediaQuery()

  return (
    <nav inert={isMobile && !menu} className="bg-surface w-full p-5 h-full flex flex-col relative">
      <h1 className="text-red-500 mb-5 select-none">Apple Products</h1>
      {/* navigation menu buttons */}
      <ul aria-label="menu" className="flex-1">
        {
          navItems.map((nav, index) => (
            <NavItem key={nav.label} {...nav} index={index} activePage={activePage} setActivePage={setActivePage} setMenu={setMenu} />
          ))
        }
      </ul>
      {/* social media icons */}
      <ul className="flex justify-between text-icon *:text-social">
        <li>
          <a href="#" aria-label="instagram" className="custom-focus"><i className="bx bxl-instagram"></i></a>
        </li>
        <li>
          <a href="#" aria-label="twitter" className="custom-focus"><i className="bx bxl-twitter"></i></a>
        </li>
        <li>
          <a href="#" aria-label="facebook" className="custom-focus"><i className="bx bxl-facebook"></i></a>
        </li>
        <li>
          <a href="#" aria-label="youtube" className="custom-focus"><i className="bx bxl-youtube"></i></a>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar