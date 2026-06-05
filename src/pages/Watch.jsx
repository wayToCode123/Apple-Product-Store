import { watchModels } from "../data"
import { ProductCard } from "../components"

const Watch = () => {
  return <ProductCard data={[...watchModels]} label="Which Apple Watch is right for you?" />
}

export default Watch