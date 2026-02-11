"use client"
import EditDocumentIcon from '@mui/icons-material/EditDocument'; import { CircularProgress, MenuItem } from '@mui/material';
import TextField from '@mui/material/TextField';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface products {
  name: string,
  url: string,
  price: number,
  category_id: number,
  description: string,
  product_id: number
  category_name: string
}

interface categoryData {
  name: string;
  image: string;
  id: number;
}

export default function EditProduct({ id }: { id: number }) {
  const router = useRouter();

  const [categories, setCategories] = useState<categoryData[]>([])
  const [isSend, setIsSend] = useState<boolean>(false);
  const [name, setName] = useState<string>("")
  const [url, setUrl] = useState<string>("")
  const [price, setPrice] = useState<number>(0)
  const [categoryID, setCategoryID] = useState<number>(-1)
  const [description, setDescription] = useState<string>("");
  const [image, setImage] = useState<File | null>(null)

  async function HandleSubmit() {

    if (price <= 0) {
      return;
    }
    setIsSend(true)

    if (image) {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('file', image);
      formData.append('price', price.toString());
      formData.append('category_id', categoryID.toString());
      formData.append('description', description);
      await axios.put(`https://shopbackend-production-df00.up.railway.app/product/${id}`, formData)
        .then(res => {
          if (res.status === 200) alert("Product updated successfully");
        })
    } else {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('price', price.toString());
      formData.append('category_id', categoryID.toString());
      formData.append('description', description);
      await axios.put(`https://shopbackend-production-df00.up.railway.app/product/${id}`, formData)
        .then(res => {
          if (res.status === 200) alert("Product updated successfully");
        })
    }
    setIsSend(false)
    router.push("/products")
  }
  useEffect(() => {
    axios.get(`https://shopbackend-production-df00.up.railway.app/product/${id}`)
      .then(res => {
        setName(res.data.name)
        setUrl(res.data.url)
        setPrice(res.data.price)
        setCategoryID(res.data.category_id)
        setDescription(res.data.description)
      })
    axios.get(`https://shopbackend-production-df00.up.railway.app/category`)
      .then(res => {
        setCategories(res.data)
      })
  }, [])
  return (
    <div className='flex flex-col items-center  w-full py-16 px-3 '>
      {
        name === "" ?
          <div className={`mb-7 flex flex-col items-center gap-y-1`}>
            <CircularProgress className='text-sky-400'></CircularProgress>
            <p className='text-sky-400'>Please wait for server response</p>
          </div>
          :
          <div className='w-full md:w-4/5 lg:w-3/5 xl:w-1/2 px-3 bg-white flex flex-col items-center pt-10  gap-y-5 rounded-md'>
            <div className='w-full md:w-3/4'>
              <img src={url} className='rounded-lg' />
            </div>
            <TextField
              disabled={isSend}
              value={name}
              type="text"
              className=' w-full  md:w-3/4'
              label='Name'
              onChange={(e) => setName(e.target.value)}
            />
            <TextField
              disabled={isSend}
              InputLabelProps={{ shrink: true }}
              type="file"
              className=' w-full md:w-3/4'
              label='Image'
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                if (e.target.files && e.target.files[0]) {
                  setImage(e.target.files[0])
                }
              }}
            />
            <TextField
              disabled={isSend}
              value={price}
              type="number"
              className=' w-full r md:w-3/4'
              label='Price'
              onChange={(e) => setPrice(Number(e.target.value))}
            />

            <TextField
              disabled={isSend}
              value={categoryID}
              select
              className='w-full md:w-3/4'
              label='Category'
              onChange={(e) => setCategoryID(Number(e.target.value))}
            >
              {
                categories.map(item => {
                  return (
                    <MenuItem value={item.id}>{item.name}</MenuItem>
                  )
                })
              }
            </TextField>
            <TextField
              disabled={isSend}
              multiline
              value={description} type='text'
              className=' w-full md:w-3/4'
              label="Description"
              onChange={(e) => setDescription(e.target.value)}
            />

            <button disabled={isSend} onClick={HandleSubmit}
              className={`flex gap-4 bg-black text-white rounded-lg mb-6 py-2 px-5 ${isSend ? "opacity-50 cursor-not-allowed" : ""}  items-center justify-center mt-5`}>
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
