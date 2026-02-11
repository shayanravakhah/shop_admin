"use client"
import axios from "axios";
import { useState, useEffect } from "react";

interface ProductData {
    name: string,
    email: string,
    phone_number: string,
    total_purchase: number,
    total_payment: number
}

export default function MostBuyer() {
    const [data, setData] = useState<ProductData[]>([]);

    useEffect(() => {
        axios.get("https://shopbackend-production-df00.up.railway.app/most/buyers")
            .then(res => {
                setData(res.data);
            })
    }, []);
    return (
        <div className="w-full bg-gray-300 overflow-x-scroll">
            <div className="w-full text-center font-bold text-lg my-5">Best Selling Products</div>
            <table className="w-full border">
                <tr className="bg-green-200">
                    <th className="w-1/4 border border-black py-2"> Name </th>
                    <th className="w-1/4 border border-black py-2">Email</th>
                    <th className="w-1/6 border border-black py-2">Phone Number</th>
                    <th className="w-1/6 border border-black py-2">Total Payment</th>
                    <th className="w-1/6 border border-black py-2">Total Purchase</th>
                </tr>
                {data.map((person , index) => (
                    <tr key={index} className="hover:bg-cyan-100">
                        <td className="w-1/4 border border-black py-4 px-4 text-center ">{person.name}</td>
                        <td className="w-1/4 border border-black py-4 px-4 text-center ">{person.email}</td>
                        <td className="w-1/6 border border-black py-4 px-4 text-center ">{person.phone_number}</td>
                        <td className="w-1/6 border border-black py-4 px-4 text-center ">{person.total_payment}</td>
                        <td className="w-1/6 border border-black py-4 px-4 text-center ">{person.total_purchase}</td>
                    </tr>
                ))}
            </table>
        </div>
    )
}
