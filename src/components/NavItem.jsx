import { NavLink } from "react-router"

const NavItem = ({ label, icon, activeIcon, inactiveIcon, index, activePage, setActivePage, setMenu }) => {

  // handle menu navigation 
  const handleNavigation = (index) => {
    setActivePage(index)
    setMenu(false)
  }

  return (
    <li className="cursor-pointer text-list select-none" onClick={() => handleNavigation(index)}>
      <NavLink to={label === "Home" ? "/" : `/${label.toLowerCase()}`} aria-label={label} className="flex items-center gap-2 py-2 custom-focus">
        <i aria-hidden="true" className={`${icon} text-accent font-semibold`}></i>
        <span className="mr-auto font-family-primary">{label}</span>
        <i aria-hidden="true" className={`${activePage === index ? activeIcon : inactiveIcon} text-yellow-400`}></i>
      </NavLink>
    </li>
  )
}

export default NavItem