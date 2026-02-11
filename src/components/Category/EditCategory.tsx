"use client"
import EditDocumentIcon from '@mui/icons-material/EditDocument';
import CircularProgress from '@mui/material/CircularProgress';
import TextField from '@mui/material/TextField';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

interface props {
    id: number
}

export default function Edit({ id }: props) {
    const router = useRouter();
    const [isSend, setIsSend] = useState<boolean>(false);
    const [name, setName] = useState<string>("")
    const [url, setUrl] = useState<string>("")
    const [image, setImage] = useState<File | null>(null)
    useEffect(() => {
        axios.get(`https://shopbackend-production-df00.up.railway.app/category/${id}`)
            .then(res => {
                console.log(res.data);
                setName(res.data.name)
                setUrl(res.data.url)
            })
    }, [])
    async function HandleSubmit() {
        setIsSend(true)
        try {
            const formData = new FormData()
            formData.append("name", name)
            if (image) formData.append("file", image)

            const res = await axios.put(
                `https://shopbackend-production-df00.up.railway.app/category/${id}`,
                formData
            )

            if (res.status === 200) {
                alert("Category updated successfully")
                router.push("/categories")
            }
        } catch (err) {
            alert("Update failed , server is busy now .")
        } finally {
            setIsSend(false)
        }
    }


    return (
        <div className='flex flex-col items-center  w-full py-16 px-3 '>
            {
                name === "" ?
                    <div className={`mb-7 flex flex-col items-center gap-y-1`}>
                        <CircularProgress className='text-sky-400'></CircularProgress>
                        <p className='text-sky-400'>Please wait for server response</p>
                    </div>
                    :
                    <div className='w-full px-3 bg-white flex flex-col items-center pt-10 gap-y-5 rounded-md md:w-4/5 lg:w-3/5 xl:w-1/2'>
                        <div className='w-full md:w-3/4'>
                            <img src={url} className='rounded-lg' />
                        </div>
                        <TextField
                            disabled={isSend}
                            value={name}
                            type="text"
                            className='w-full md:w-3/4'
                            label='Name'
                            onChange={(e) => setName(e.target.value)}
                        />
                        <TextField
                            disabled={isSend}
                            type="file"
                            className='w-full md:w-3/4'
                            label='Image'
                            InputLabelProps={{ shrink: true }}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                if (e.target.files && e.target.files[0]) {
                                    setImage(e.target.files[0])
                                }
                            }}
                        />
                        <button disabled={isSend} onClick={HandleSubmit}
                            className={`flex gap-4 bg-black text-white rounded-lg mb-6 py-2 px-5  ${isSend ? "opacity-50 cursor-not-allowed" : ""}  items-center justify-center mt-5`}>
                            <EditDocumentIcon></EditDocumentIcon>
                            <p> EDIT </p>
                        </button>
                        <div className={`mb-7 ${isSend ? "flex" : "hidden"} flex-col items-center gap-y-1`}>
                            <CircularProgress></CircularProgress>
                            <p className='text-sky-400'>Please wait for server response</p>
                        </div>
                    </div>
            }
        </div >
    )
}
