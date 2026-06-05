import { useNavigate, useOutletContext } from "react-router"
import { items } from "../data"

const Home = () => {
  const navigate = useNavigate()
  const { setActivePage }  = useOutletContext()

  // navigation to specific page
  const handleProductClick = (index, label) => {
    setActivePage(index)

    if (label.toLowerCase() === "smart watch") {
      navigate(`watch`)
    } else {
      navigate(`${label.toLowerCase()}`)
    }
  }

  // keyboard button click handle
  const handleKeyDown = (e, pageIndex, label) => {
    if (e.key === "Enter" || e.key === " ") {
      handleProductClick(pageIndex, label)    
    }
  }
 
  return (
    <section className="grid grid-cols-2 grid-rows-2 gap-2 h-full p-1">
      {/* Home Product Cards */}
      {
        items.map((item) => (
          <div tabIndex={0} key={item.label} onClick={() => handleProductClick(item.pageIndex, item.label)} onKeyDown={(e) => handleKeyDown(e, item.pageIndex, item.label)} className="card-layout group shadow-md grid justify-center border-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-1 cursor-pointer">
            <h2 className="text-center text-gradient-primary xs:mb-2 select-none">{item.label}</h2>
            <figure className="flex items-center justify-center overflow-hidden">
              <img src={item.img} alt={`${item.label} product image`} className="select-none group-hover:scale-110 group-focus-visible:scale-110 md:group-hover:scale-105 md:group-focus-visible:scale-105 transition-transform duration-300" />
            </figure>
          </div>
        ))
      }
    </section>
  )
}

export default Home