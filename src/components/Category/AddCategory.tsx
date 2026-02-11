"use client"

import { CircularProgress } from "@mui/material";
import TextField from "@mui/material/TextField"
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import LibraryAddIcon from '@mui/icons-material/LibraryAdd';



export default function Add() {
    const router = useRouter()
    const [isSend, setIsSend] = useState<boolean>(false);
    const [errors, setErrors] = useState<boolean[]>([false, false]);
    const [name, setName] = useState<string>("")
    const [image, setImage] = useState<File | null>(null)

    async function HandleSubmit() {
        if (name === "") {
            setErrors([true, false]);
            return;
        }
        if (image === null) {
            setErrors([false, true]);
            return;
        }
        setErrors([false, false]);
        setIsSend(true)
        const formData = new FormData();
        formData.append('name', name);
        formData.append('file', image);
        try {
            await axios.post("https://shopbackend-production-df00.up.railway.app/category", formData)
                .then(res => {
                    if (res.status === 200) alert("Category added successfully");
                    console.log(res.data);
                })
            router.push("/categories")
        } catch (error) {
            alert(`Insert failed , server is busy now .`)
            // window.location.reload();
        } finally {
            setIsSend(false)
        }
    }
    return (
        <div className='flex flex-col items-center  w-full py-16 px-3 '>

                    <div className='w-full px-3 bg-white flex flex-col items-center pt-10 gap-y-5 rounded-md md:w-4/5 lg:w-3/5 xl:w-1/2'>
                        <TextField
                            type="text"
                            value={name}
                            className='w-full md:w-3/4'
                            disabled={isSend}
                            error={errors[0]}
                            label='Name'
                            onChange={(e) => setName(e.target.value)}
                        />
                        <TextField
                            type="file"
                            InputLabelProps={{ shrink: true }}
                            disabled={isSend}
                            error={errors[1]}
                            className='w-full md:w-3/4'
                            label='Image'
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                if (e.target.files && e.target.files[0]) {
                                    setImage(e.target.files[0])
                                }
                            }}
                        />
                        <button
                            disabled={isSend}
                            onClick={HandleSubmit}
                            className={`flex gap-1 bg-black text-white rounded-lg mb-6 py-2 px-5
                    ${isSend ? "opacity-50 cursor-not-allowed" : ""}items-center justify-center mt-5`}
                        >
                            <LibraryAddIcon></LibraryAddIcon>
                            <p>ADD</p>
                        </button>
                        <div className={`mb-7 ${isSend ? "flex" : "hidden"} flex-col items-center gap-y-1`}>
                            <CircularProgress className='text-sky-400'></CircularProgress>
                            <p className='text-sky-400'>Please wait for server response</p>
                        </div>
                    </div>
            
        </div >
    )
}
