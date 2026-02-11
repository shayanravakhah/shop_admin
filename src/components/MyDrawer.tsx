"use client"
import Link from 'next/link'
import { useState } from 'react'
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import CategoryIcon from '@mui/icons-material/Category';
import InventoryIcon from '@mui/icons-material/Inventory';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';


export default function MyDrawer() {
    const [isOpen, setIsOpen] = useState<boolean>(false)

    return (
        <>
            <div className=' absolute top-0 z-[100]'>
                <button onClick={() => setIsOpen(!isOpen)} className={`${isOpen ? "hidden" : "flex"}`}>
                    <MenuIcon className='text-black hover:text-violet-500 ' />
                </button>
            </div>
            <div className={`fixed top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] z-50 font-iran-sans transition-all duration-500 ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}`} onClick={() => setIsOpen(false)} >
                <div className={`min-h-screen max-h-full absolute left-0 z-50 py-5 transition-all duration-500 ${isOpen ? "w-4/5 sm:w-3/5 md:w-2/5 lg:w-1/4 xl:w-1/5 bg-white" : "w-0 bg-gray-200"}`} onClick={(e) => e.stopPropagation()}>
                    <div className={` flex-col w-full text-start ${isOpen ? "flex" : "hidden"}`} >

                        <Link onClick={() => setIsOpen(false)}
                            className='flex gap-4 py-5 px-16 rounded-md hover:bg-violet-50 text-gray-400 text-lg hover:text-black hover:font-bold'
                            href="/">

                            <DashboardIcon></DashboardIcon>
                            <p>Dashboard</p>
                        </Link>

                        <Link onClick={() => setIsOpen(false)}
                            className='flex gap-4 py-5 text-lg px-16 rounded-md text-gray-400 hover:bg-violet-50 hover:text-black hover:font-bold'
                            href="/categories">

                            <CategoryIcon></CategoryIcon>
                            <p>Categories</p>
                        </Link>
                        <Link onClick={() => setIsOpen(false)}
                            className='flex gap-4 py-5 text-lg px-16 rounded-md text-gray-400 hover:bg-violet-50 hover:text-black hover:font-bold'
                            href="/products">

                            <InventoryIcon></InventoryIcon>
                            <p>Products</p>
                        </Link>
                        <Link onClick={() => setIsOpen(false)}
                            className='flex gap-4 py-5 text-lg px-16 rounded-md text-gray-400 hover:bg-violet-50 hover:text-black hover:font-bold'
                            href="/orders">
                            <ShoppingCartIcon></ShoppingCartIcon>
                                <p> Orders</p>
                    </Link>

                </div>
            </div>
        </div >

        </>
    )
}
