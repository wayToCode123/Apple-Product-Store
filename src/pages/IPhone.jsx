import { iphoneModels } from "../data"
import { ProductCard } from "../components"

const IPhone = () => {
  return <ProductCard data={[...iphoneModels]} label="Which IPhone is right for you?" />
}

export default IPhone