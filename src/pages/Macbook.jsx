import { useState } from "react"
import { macbookModels } from "../data"

const Macbook = () => {
  const [selectedChip, setSelectedChip] = useState(1)
  const [macbook, setMacbook] = useState(macbookModels[0])
  const [selectedColor, setSelectedColor] = useState(macbook.colors[0])

  const selectedColorLabel = selectedColor.label

  // focus on selected chip
  const handleChipClick = (id) => {
    const selectedModel = macbookModels[id - 1]

    setMacbook(selectedModel)
    setSelectedChip(id)

    // reset color to first color of selected model
    setSelectedColor(selectedModel.colors[0])
  } 

  const handleColors = (color) => {
    setSelectedColor(color)
  }

  return (
    <section className="card-layout grid grid-rows-[auto_auto_.5fr_1fr] xs:grid-rows-[auto_auto_1fr] sidebar:flex flex-col gap-2 h-full items-center min-h-0">
      <h2 className="text-center flex-1 mt-5 xs:mt-0">Choose Your new MacBook Air</h2>
      {/* macbook chip buttons */}
      <div className="flex">
        {
          macbookModels.map((mac) => (
            <button key={mac.chip} onClick={() => handleChipClick(mac.id)} className={`p-2 flex-1 px-4 custom-focus cursor-pointer first:rounded-l-xl last:rounded-r-xl border ${selectedChip === mac.id ? "border-pale-blue" : "border-slate-gray"}`}>
              <h3>With {mac.chip} chip</h3>
              <p className="text-slate-gray font-family-primary text-paragraph">{mac.price}</p>
            </button>
          ))
        }
      </div>
      {/* macbook image and detail */}
      <div className="grid gap-2 grid-rows-subgrid row-span-2 xs:grid-cols-2 sidebar:grid-cols-none sidebar:grid-rows-[40%_1fr] p-1 overflow-hidden">
        {/* macbook image */}
        <figure className="flex flex-1 min-h-0 max-h-full overflow-hidden">
          <img loading="lazy" src={selectedColor.img} alt={`${selectedColor.label} color macbook`} width={452} height={420} className="flex-1" />
        </figure>
        {/* Macbook detail */}
        <div className="grid flex-1 items-center xs:text- sidebar:text-center gap-3 sidebar:gap-1 h-fit self-center min-h-0">
          <h3 className="max-xs:text-center mb-2 ">{selectedColor.label}</h3>
          {/* macbook colors */}
          <ul className="flex gap-3 max-xs:mx-auto sidebar:mx-auto">
          {
            macbook.colors.map((color) => (
              <li key={color.label} className="flex justify-center items-center"><button aria-label={`${selectedColor.label} color`} style={{backgroundColor: color.bg}} onClick={() => handleColors(color)} className={`w-6 h-6 custom-focus cursor-pointer border-2 rounded-full ${selectedColorLabel === color.label ? "border-pale-blue" : "border-transparent"}`} ></button></li>
            ))
          }
          </ul>
          {/* macbook specifications */}
          <ul className="grid grid-cols-2 gap-2 sidebar:gap-x-3 gap-y-1 font-family-primary max-xs:text-center">
            {
              macbook.specs.map((spec) => (
                <li key={spec} className="text-list">{spec}</li>
              ))
            }
          </ul>
          <button className="custom-focus btn sidebar:mx-auto mt-2 sidebar:mt-0 self-center px-4 py-1">Buy</button>
        </div>
      </div>
    </section>
  )
}

export default Macbook