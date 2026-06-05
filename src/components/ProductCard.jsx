import { Product } from '../components'

const ProductCard = ({data, label}) => {
  return (
    <section className="card-layout grid h-full min-h-0">
      <h2 className="text-center mt-4 sm:mt-7 md:mt-4 lg:mt-5 mb-1 xs:mb-1 lg:mb-6">{label}</h2>
      {/* product cards list */}
      <ul className="grid grid-rows-3 xs:grid-flow-col xs:grid-rows-[.9fr_1fr] xl:grid-rows-1 items-center justify-evenly gap-1 sidebar:gap-3 max-h-full overflow-hidden">
        {
          data.map((card) => (
            <Product key={card.name} {...card} />
          ))
        }
      </ul>
    </section>
  )
}

export default ProductCard