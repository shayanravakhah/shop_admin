import React from 'react'

interface props {
    name: string,
    email: string,
    phoneNumber: string,
    zipcode: string,
    address: string,
    productID: number,
    productName: string
}

export default function OrderItem({ name, email, phoneNumber, zipcode, address, productID, productName }: props) {
    return (
        <div className='flex  w-full  border-gray-300 hover:bg-amber-300 hover:text-lg hover:font-bold'>
            <div className='w-1/12 px-5 py-10 text-center  text-nowrap border border-black'>{name}</div>
            <div className='w-1/6  px-5 py-10 text-center  text-nowrap border border-black'>{email}</div>
            <div className='w-1/6  px-5 py-10 text-center  text-nowrap border border-black'>{phoneNumber}</div>
            <div className='w-1/12  px-5 py-10 text-center text-nowrap border border-black'>{zipcode}</div>
            <div className='w-1/4  px-5 py-10 text-center  text-nowrap border border-black'>{address}</div>
            <div className='w-1/6  px-5 py-10 text-center  text-nowrap border border-black'>{productName}</div>
            <div className='w-1/12 px-5 py-10 text-center  text-nowrap border border-black'>{productID}</div>
        </div>
    )
}
// اوردر ها باید زمان سفارش هم داشته باشن که بدونیم کی ساخته شدن