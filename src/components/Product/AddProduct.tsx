"use client"
import AddCircleIcon from '@mui/icons-material/AddCircle';
import { CircularProgress } from '@mui/material';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import axios from 'axios';
import { use, useEffect, useState } from 'react';
import { useRouter } from "next/navigation"

interface categoryData {
  name: string;
  image: string;
  id: number;
}

export default function AddProduct() {
  const router = useRouter()
  const [data, setData] = useState<categoryData[]>([]);
  const [isSend, setIsSend] = useState<boolean>(false);
  const [errors, setErrors] = useState<boolean[]>([false, false, false, false, false]);
  const [name, setName] = useState<string>("")
  const [price, setPrice] = useState<number>(0)
  const [categoryID, setCategoryID] = useState<number>(-1)
  const [description, setDescription] = useState<string>("");
  const [image, setImage] = useState<File | null>(null)

  useEffect(() => {
    axios.get("https://shopbackend-production-df00.up.railway.app/category")
      .then(res => {
        setData(res.data)
      })
  }, [])

  async function HandleSubmit() {
    if (name === "") {
      setErrors([true, false, false, false, false]);
      return;
    }
    if (image === null) {
      setErrors([false, true, false, false, false]);
      return;
    }
    if (price <= 0) {
      setErrors([false, false, true, false, false]);
      return;
    }
    if (categoryID === -1) {
      setErrors([false, false, false, true, false]);
      return;
    }
    if (description === "") {
      setErrors([false, false, false, false, true]);
      return;
    }
    setErrors([false, false, false, false, false]);
    setIsSend(true)
    const formData = new FormData();
    formData.append('name', name);
    formData.append('file', image);
    formData.append('price', price.toString());
    formData.append('category_id', categoryID.toString());
    formData.append('description', description);
    try {
      await axios.post("https://shopbackend-production-df00.up.railway.app/product", formData)
        .then(res => {
          if (res.status === 200) alert("Product added successfully");
          router.push("/products")
        })
    } catch (error) {
      alert("Insert failed , server is busy now .")
    } finally {
      setIsSend(false)
    }

  }

  return (
    <div className='flex flex-col items-center  w-full py-16 px-3 '>
      <div className='w-full rounded-lg px-3  bg-white flex flex-col items-center pt-10  gap-y-5 md:w-4/5 lg:w-3/5 xl:w-1/2'>
        <TextField
          disabled={isSend}
          value={name}
          error={errors[0]}
          type="text"
          className=' w-full   md:w-3/4'
          label='Name'
          onChange={(e) => setName(e.target.value)}
        />
        <TextField
          disabled={isSend}
          InputLabelProps={{ shrink: true }}
          error={errors[1]}
          type="file"
          className='w-full md:w-3/4'
          label='Image'
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            if (e.target.files && e.target.files[0]) {
              setImage(e.target.files[0])
            }
          }}
        />
        <TextField
          disabled={isSend}
          error={errors[2]}
          type="number"
          className='w-full md:w-3/4'
          label='Price'
          onChange={(e) => setPrice(Number(e.target.value))}
        />
        <TextField
          className=' w-full md:w-3/4 '
          disabled={isSend}
          select
          error={errors[3]}
          value={categoryID}
          label="category"
          onChange={(e) => setCategoryID(Number(e.target.value))}>
          {
            data.map(item => {
              return (
                <MenuItem className='px-2' value={item.id}>{item.name}</MenuItem >
              )
            })
          }
        </TextField>
        <TextField
          multiline
          disabled={isSend}
          value={description}
          error={errors[4]}
          type="text"
          className='w-full md:w-3/4'
          label="Description"
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          disabled={isSend}
          onClick={HandleSubmit}
          className={`flex gap-1 bg-black text-white rounded-lg mb-6 py-2 px-5
          ${isSend ? "opacity-50 cursor-not-allowed" : ""}items-center justify-center mt-5`}
        >
          <AddCircleIcon></AddCircleIcon>
          <p>ADD</p>
        </button>
        <div className={`mb-7 ${isSend ? "flex" : "hidden"} flex-col items-center gap-y-1`}>
          <CircularProgress></CircularProgress>
          <p className='text-sky-400'>Please wait for server response</p>
        </div>
      </div>
    </div >
  )
}
