import Edit from "@/components/Category/EditCategory"


export default async function page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    return (
        <div className='flex w-full'>
            <div className='w-full bg-gray-200 min-h-screen max-h-full'>
                <Edit id={Number(id)} ></Edit>
            </div>
        </div>
    )
}
