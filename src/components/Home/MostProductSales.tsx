"use client"

import axios from "axios";
import Link from "next/link";
import { useState, useEffect } from "react";

interface ProductData {
    product_id: number,
    name: string,
    url: string,
    price: number,
    category_name: string,
    total_sold: number
}

export default function MostProductSales() {
    const [data, setData] = useState<ProductData[]>([]);

    useEffect(() => {
        axios.get("https://shopbackend-production-df00.up.railway.app/most/products")
            .then(res => {
                setData(res.data);
            })
    }, []);
    return (
        <div className="w-full bg-gray-300">
            <div className="w-full text-center font-bold text-lg my-5">Best Selling Products</div>
            <table className="w-full border">
                <tr className="bg-green-200">
                    <th className="md:w-5/12 border py-2"> Information </th>
                    <th className="md:w-1/6 border py-2">Price</th>
                    <th className="md:w-1/4 border py-2">Category Name</th>
                    <th className="md:w-1/6 border py-2">Total Sales</th>
                </tr>
                {data.map((product) => (
                    <tr key={product.product_id} className="hover:bg-cyan-100">
                        <td className=" border py-4 px-4 text-center">
                            <Link className="w-full " href={`/products/${product.product_id}`}>
                                <div className="w-full flex justify-center">
                                    <img className="w-full md:w-1/2 xl:w-1/2 max-h-64 object-cover rounded-lg" src={product.url} alt={product.name} />
                                </div>
                                <div className="w-full flex justify-center my-3">
                                    {product.name}
                                </div>
                            </Link>
                        </td>
                        <td className="border py-2 px-4 text-center">{product.price}</td>
                        <td className="border py-2 px-4 text-center">
                            <Link href={`/categories/${product.category_name}`} className="text-blue-500 hover:underline hover:text-lg">
                                {product.category_name}
                            </Link>
                        </td>
                        <td className="border py-2 px-4 text-center">{product.total_sold}</td>
                    </tr>
                ))}
            </table>
        </div>
    )
}
