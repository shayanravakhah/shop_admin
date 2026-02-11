import CategoryList from '@/components/Category/CategoryList'

export default function page() {
  return (
    <div className='flex w-full'>
      <div className='w-full bg-gray-200 min-h-screen max-h-full'>
         <CategoryList></CategoryList>
      </div>
    </div>
  )
}
