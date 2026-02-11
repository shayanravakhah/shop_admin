'use client'
import Link from "next/link"
import CategoryItem from "./CategoryItem"
import { useEffect, useState } from "react";
import axios from "axios";
import AddBoxIcon from '@mui/icons-material/AddBox';
import CircularProgress from "@mui/material/CircularProgress";



export default function CategoryList() {
    const [data, setData] = useState<{ name: string; url: string; id: number }[]>([])
    useEffect(() => {
        axios.get('https://shopbackend-production-df00.up.railway.app/category').then(res => {
            setData(res.data)
            console.log(res.data);
        }).catch(err => {
            console.log(err)
        }
        )
    }, [])
    return (
        <div className='flex flex-col items-center  h-screen  w-full py-16 px-3 '>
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
                                <div className='w-2/4 border border-gray-200 px-2 py-1 '> Image </div>
                                <div className='w-1/4 border border-gray-200 px-2 py-1 '> Category  </div>
                                <div className='w-1/4 border border-gray-200 px-2 py-1 '> Action  </div>
                            </div>
                            <div className='flex flex-col w-full py-3 '>
                                {data.map(item => {
                                    return (
                                        <CategoryItem name={item.name} url={item.url} id={item.id}></CategoryItem>
                                    )
                                })
                                }
                            </div>
                        </div>
                        <div className='mt-5'>
                            <Link href="/categories/add">
                                <button className='flex gap-1 bg-black rounded-md text-white py-2 px-4'>
                                    <AddBoxIcon></AddBoxIcon>
                                    <p>Add Category </p>
                                </button>
                            </Link>
                        </div>
                    </>
            }
        </div >
    )
}
