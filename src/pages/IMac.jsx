import { useState } from "react"
import { imacModels } from "../data"

const IMac = () => {
  const [iMac, setIMac] = useState(imacModels[0])
  const [selectedColorIndex, setSelectedColorIndex] = useState(0)

  const handleSelectedColorModel = (index) => {
    setSelectedColorIndex(index)
    setIMac(imacModels[index])
  }

  return (
    <section className="grid grid-rows-2 grid-cols-2 gap-1 xs:gap-2 h-full select-none">
      {/* side image iMac */}
      <div className="card-layout flex overflow-hidden row-span-2 relative items-center xs:items-stretch">    
        <figure draggable="false" className="card-layout min-h-0 p-1 mx-auto flex items-center justify-center ml-5 xs:ml-auto h-[60%] xs:h-auto">
          <img loading="lazy" src={iMac.images.side} alt={`${iMac.label} iMac side image`} width={198} height={620} className="flex-1" />
        </figure>
        <div className="absolute top-[45%] xs:top-2/4 translate-y-[-45%] translate-x-[0%] xs:translate-x-[-50%] xs:left-1/4 flex flex-col items-center gap-2 xs:gap-3">      
          {/* colors option */}
          <ul className="flex flex-col flex-wrap gap-2 xs:gap-3.5">
            {
              imacModels.map((model, index) => (
                <li key={model.label} className="flex gap-1 items-center">
                  <button aria-label={`selected color ${iMac.label}`} style={{backgroundColor: model.bg}} className={`border custom-focus w-4 h-4 xs:w-4 xs:h-4 sidebar:w-6 sidebar:h-6 rounded-full ${selectedColorIndex === index ? "border-pale-blue" : "border-transparent"}`} onClick={()=>handleSelectedColorModel(index)}></button>
                  <div className={`text-list font-family-primary ${selectedColorIndex === index ? "opacity-100" : "opacity-0"}`}>{model.label}</div>
                </li>
              ))
            }
          </ul>
          <button className="custom-focus btn text-list mr-auto px-2 sidebar:px-3 py-1">Shop</button>
        </div>
      </div>
      {/* front image of iMac */}
      <div className="card-layout flex items-center justify-center overflow-hidden h-full">
        <figure draggable="false" className="card-layout min-h-0 max-h-full overflow-hidden h-full flex items-center">
          <img loading="lazy" src={iMac.images.front} alt={`${iMac.label} iMac front image`} width={198} height={320} />
        </figure>
      </div>
      {/* back image of iMac */}
      <div className="card-layout flex items-center justify-center overflow-hidden h-full">
        <figure draggable="false" className="card-layout min-h-0 max-h-full overflow-hidden h-full flex items-center">
          <img loading="lazy" src={iMac.images.back} alt={`${iMac.label} iMac back image`} width={198} height={320} />
        </figure>
      </div>
    </section>
  )
}

export default IMac