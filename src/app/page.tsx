import MostBuyer from "@/components/Home/MostBuyer";
import MostCategorySales from "@/components/Home/MostCategorySales";
import MostProductSales from "@/components/Home/MostProductSales";

export default function Home() {
  return (
    <div className='flex flex-col w-full justify-center py-9 px-8'>
        <MostProductSales></MostProductSales>
        <MostCategorySales></MostCategorySales>
        <MostBuyer></MostBuyer>
    </div>
  )
}


