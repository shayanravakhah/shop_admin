import ProductList from "@/components/Product/ProductList";

export default function page() {
  return (
    <div className='flex w-full'>
      <div className='w-full bg-gray-200 min-h-screen max-h-full'>
        <ProductList></ProductList>
      </div>
    </div>
  )
}
