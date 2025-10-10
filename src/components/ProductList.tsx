import { Product } from "../lib/api";
import ProductItem from "./ProductItem";

interface Props {
  products: Product[];
}

export default function ProductList({ products }: Props) {
  return (
    <div className="flex flex-wrap justify-center gap-6 px-6 md:px-0">
      {products.map((p) => (
        <div
          key={p.id}
          className="w-full sm:w-[48%] md:w-[32%] lg:w-[24%] xl:w-[20%]"
        >
          <ProductItem product={p} />
        </div>
      ))}
    </div>
  );
}
