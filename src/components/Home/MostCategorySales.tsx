"use client"

import axios from "axios";
import Link from "next/link";
import { useState, useEffect } from "react";

interface ProductData {
    id: number,
    name: string,
    url: string,
}

export default function MostCategorySales() {
    const [data, setData] = useState<ProductData[]>([]);

    useEffect(() => {
        axios.get("https://shopbackend-production-df00.up.railway.app/most/categories")
            .then(res => {
                setData(res.data);
            })
    }, []);
    return (
        <div className="w-full my-32 bg-gray-300 overflow-x-scroll">
            <div className="w-full text-center font-bold text-lg my-5">Best Selling Categories</div>
            <table className="w-full">
                <tr className="w-full bg-green-200">
                    <th className=" border border-black">Name</th>
                    <th className=" border border-black">Poster</th>
                    <th className=" border border-black">ID</th>
                </tr>
                {data.map((category) => (
                    <tr key={category.id} className="hover:bg-cyan-100">
                        <td className=" border border-black py-4 px-4 text-center ">
                            <Link className="w-full flex flex-col items-center " href={`/categories/${category.id}`}>
                                <div className="w-full flex justify-center text-xl my-3">
                                    {category.name}
                                </div>
                            </Link>
                        </td>
                        <td className=" border border-black py-4 px-4 text-center ">
                            <Link className="w-full flex flex-col items-center " href={`/categories/${category.id}`}>
                                <div className="w-full  xl:w-2/3 flex justify-center">
                                    <img className="w-full md:w-1/2 xl:w-1/2  object-cover rounded-lg" src={category.url} alt={category.name} />
                                </div>
                            </Link>
                        </td>
                        <td className="border border-black py-4 px-4 text-center ">
                            <Link className="w-full flex flex-col items-center " href={`/categories/${category.id}`}>
                                <div className="w-full flex justify-center text-xl my-3">
                                    {category.id}
                                </div>
                            </Link>
                        </td>
                    </tr>
                ))}
            </table>
        </div>
    )
}
