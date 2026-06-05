const Product = ({ name, description, price, img, imgs }) => {
  return (
    <li className="grid grid-cols-[30%_1fr] self-center xs:grid-rows-subgrid xs:grid-cols-none xs:row-span-2 justify-center items-center gap-1 xs:gap-2 sm:gap-2 xl:gap-1 text-center h-full min-h-0 overflow-hidden">
      {/* product image */}
      <figure className="group overflow-hidden flex justify-center flex-1 min-h-full self-start w-full min-h-0 min-w-0 aspect-square max-h-full md:h-auto xs:self-end select-none">
        {
          imgs ? (
            <div className="relative">
              <img loading="lazy" src={imgs[0]} alt={`${name} image`} draggable="false" width={341} height={381} className="flex-1 transition-opacity duration-300 opacity-100 group-hover:opacity-0" />
              <img loading="lazy" src={imgs[1]} alt={`${name} image`} draggable="false" width={341} height={381} className="flex-1 transition-opacity duration-300 opacity-0 group-hover:opacity-100 absolute top-0" />
            </div>
          ) : (
            <img loading="lazy" src={img} alt={`${name} image`} draggable="false" width={341} height={381} className="flex-1" />
          )
        }
      </figure>
      {/* product detail */}
      <div className="font-family-primary xs:self-start text-left xs:text-center grid">
        <h3 className="font-medium text-balance mb-1">{name}</h3>
        <div aria-label={`${name} description`} className="text-slate-gray text-paragraph text-balance mb-0.5 leading-tight">{Array.isArray(description) ? description.join(", ") : description}</div>
        <span className="text-pale-blue font-medium text-paragraph text-balance mb-0.5">{price}</span>
        <button className="w-fit xs:mx-auto xs:mt-2 custom-focus btn px-2.5 py-0.5">Buy</button>
      </div>
    </li>
  )
}

export default Product