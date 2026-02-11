'use client'
import Link from 'next/link'
import ProductItem from './ProductItem'
import { useEffect, useState } from 'react'
import axios from 'axios'
import EnhancedEncryptionIcon from '@mui/icons-material/EnhancedEncryption';
import CircularProgress from '@mui/material/CircularProgress'

interface product {
    name: string,
    url: string,
    price: number,
    category_id: string,
    description: string,
    product_id: number
    category_name: string
}

export default function ProductList() {
    const [data, setData] = useState<product[]>([])
    useEffect(() => {
        axios.get('https://shopbackend-production-df00.up.railway.app/products').then(res => {
            setData(res.data)
            console.log(res.data);
        }).catch(err => {
            console.log(err)
        })
    }, [])
    return (
        <div className='flex flex-col items-center h-screen w-full py-16 px-3 '>
            {
                data.length == 0 ?
                    <div className={`mb-7 flex flex-col items-center gap-y-1`}>
                        <CircularProgress className='text-sky-400'></CircularProgress>
                        <p className='text-sky-400'>Please wait for server response</p>
                    </div>
                    :
                    <>
                        <div className='h-3/4 w-full md:w-5/6 overflow-y-scroll bg-white rounded-lg md:h-full'>
                            <div className='flex w-full sticky top-0 z-10 bg-sky-100 '>
                                <div className='w-2/5 border border-gray-200 px-2 py-1 flex items-center justify-center text-xs md:text-base'> Product </div>
                                <div className='w-1/5 border border-gray-200 px-2 py-1 flex items-center justify-center text-xs md:text-base'> Price  </div>
                                <div className='w-1/5 border border-gray-200 px-2 py-1 flex items-center justify-center text-xs md:text-base'> Category </div>
                                <div className='w-1/5 border border-gray-200 px-2 py-1 flex items-center justify-center text-xs md:text-base'> Action  </div>
                            </div>
                            <div className='flex flex-col w-full py-3 '>
                                {data.map(item => {
                                    return (
                                        <ProductItem
                                            name={item.name}
                                            price={item.price}
                                            description={item.description}
                                            url={item.url}
                                            category_name={item.category_name}
                                            product_id={item.product_id}
                                        ></ProductItem>
                                    )
                                })
                                }
                            </div>
                        </div>
                        <div className='mt-5'>
                            <Link href="/products/add">
                                <button className='flex gap-1 bg-black rounded-md text-white py-2 px-4'>
                                    <EnhancedEncryptionIcon></EnhancedEncryptionIcon>
                                    <p>Add Product</p>
                                </button>
                            </Link>
                        </div>
                    </>
            }
        </div >
    )
}
