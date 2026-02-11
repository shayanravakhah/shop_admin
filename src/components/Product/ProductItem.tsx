"use client"
import Link from "next/link"
import UpdateIcon from '@mui/icons-material/Update';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from "axios";
import { useState } from "react";
import { CircularProgress } from "@mui/material";

interface props {
    name: string,
    url: string,
    price: number,
    category_name: string,
    description: string,
    product_id: number
}

export default function ProductItem({ name, url, price, category_name, description, product_id }: props) {
    const [isSend, setIsSend] = useState<boolean>(false);

    async function DeleteHandler() {
        setIsSend(true);
        await axios.delete(`https://shopbackend-production-df00.up.railway.app/product/${product_id}`)
            .then((res) => {
                
                if (res.status === 200) alert("The product deleted successfully .")
            })
        window.location.reload()
    }
    return (
        <div className='flex  w-full  border-b border-gray-300 '>
            <div className='w-2/5  px-2 py-3 flex flex-col '>
                <div className='w-full  lg:w-3/4 '><img className='w-full object-cover rounded-lg' src={url} alt="" /></div>
                <div className='px-7 font-bold '>{name}</div>
            </div>
            <div className='w-1/5  px-8 lg:px-12 py-1  flex items-center justify-center text-xs md:text-base'>{price}</div>
            <div className='w-1/5  px-8 lg:px-12 py-1  flex items-center justify-center text-xs md:text-base'>{category_name}</div>
            <div className='w-1/5  px-8 py-1 '>
                <div className=' flex flex-col gap-y-3 gap-x-0 justify-center items-center  h-full md:gap-x-3 md:gap-y-0 md:flex-row'>
                    <Link href={`/products/${product_id}`}>
                        <button className='text-white px-2 py-1 rounded-md bg-blue-500'>
                            <UpdateIcon></UpdateIcon>
                        </button>
                    </Link>
                    <button onClick={DeleteHandler} className='text-white f px-2 py-1 rounded-md bg-red-400 '>
                        {
                            !isSend ?
                                <DeleteIcon></DeleteIcon>
                                :
                                <div className="h-full w-full flex justify-center items-center">
                                    <CircularProgress className="text-white size-6"></CircularProgress>
                                </div>
                        }
                    </button>
                </div>
            </div>
        </div>
    )
}
