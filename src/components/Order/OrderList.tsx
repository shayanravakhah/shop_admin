"use client"
import { useEffect, useState } from 'react'
import axios from 'axios';
import CircularProgress from '@mui/material/CircularProgress';

interface orderData {
    name: string;
    email: string;
    phone_number: string;
    zip_code: string;
    address: string;
    product_id: number;
    product_name: string,
    is_receive: boolean;
}

export default function OrderList() {
    const [data, setData] = useState<orderData[]>([])
    useEffect(() => {
        axios.get("https://shopbackend-production-df00.up.railway.app/client-order")
            .then((response) => {
                setData(response.data)
            })
    }, [])
    return (
        <div className=' w-full py-6 px-3 overflow-x-scroll'>
            {
                data.length == 0 ?
                    <div className={`mb-7 flex flex-col items-center gap-y-1`}>
                        <CircularProgress className='text-sky-400'></CircularProgress>
                        <p className='text-sky-400'>Please wait for server response</p>
                    </div>
                    :
                    <table className='w-full border bg-gray-200'>
                        <tr className=' bg-sky-100 '>
                            <th className='w-1/12 border border-black px-2 py-1 '> Name </th>
                            <th className='w-1/6  border border-black px-2 py-1 '> Email  </th>
                            <th className='w-1/6  border border-black px-2 py-1 '> PhoneNumber  </th>
                            <th className='w-1/12 border border-black px-2 py-1 '> Zipcode </th>
                            <th className='w-1/4  border border-black px-2 py-1 '> Address  </th>
                            <th className='w-1/6  border border-black px-2 py-1 '> ProductName  </th>
                            <th className='w-1/12 border border-black px-2 py-1'> ProductID </th>
                            <th className='w-1/12 border border-black px-2 py-1'> Complete? </th>
                        </tr>
                        {data.map(item => {
                            return (
                                <tr className='hover:bg-amber-300'>
                                    <td className=' w-1/12 px-5 py-10 text-center  text-nowrap border border-black'>{item.name}</td>
                                    <td className=' w-1/6  px-5 py-10 text-center  text-nowrap border border-black'>{item.email}</td>
                                    <td className=' w-1/6  px-5 py-10 text-center  text-nowrap border border-black'>{item.phone_number}</td>
                                    <td className=' w-1/12  px-5 py-10 text-center text-nowrap border border-black'>{item.zip_code}</td>
                                    <td className=' w-1/4  px-5 py-10 text-center  text-nowrap border border-black'>{item.address}</td>
                                    <td className=' w-1/6  px-5 py-10 text-center  text-nowrap border border-black'>{item.product_name}</td>
                                    <td className=' w-1/12 px-5 py-10 text-center  text-nowrap border border-black'>{item.product_id}</td>
                                    <td className=' w-1/12 px-5 py-10 text-center  text-nowrap border border-black'>{item.is_receive ? "Yes" : "No"}</td>
                                </tr>
                            )
                        })
                        }
                    </table>
            }
        </div >
    )
}
