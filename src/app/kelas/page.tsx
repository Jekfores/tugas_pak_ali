"use client"
import React, { useState, useEffect } from 'react'
import { getKelas } from "@/app/action/kelas"

function Page() {
  const [rows, setRows] = useState<any[]>([])
  const ambilKelas = async () => {
    const data = await getKelas()
    setRows(data)
    console.log(data)
  }
  useEffect(() => {
    ambilKelas()
  }, [])
  return (
    <>
      <div className='flex justify-center'>
        <h1 className='text-7xl'>welcome to kelas</h1>
      </div>
      <div className='flex justify-center'>
        <table className='w-4xl'>
          <thead className='text-sm text-white uppercase bg-gray-400'>
            <tr>
              <th>KODE RUANGAN</th>
              <th>NAMA KELAS</th>
              <th>AKSI</th>
            </tr>
          </thead>
          <tbody>
            {
              rows.map((item) => (
                <tr key={item.id} className='text-center'>
                  <td className='col px-6 py-3 border-b border-amber-500'>{item.kode_ruangan}</td>
                  <td className='col px-6 py-3 border-b border-amber-500'>{item.nama}</td>
                  <td className='col px-6 py-3 border-b border-amber-500'>
                    <div className='gap-2'>
                      <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>edit</button>
                      <button className='bg-red-500 ml-1 hover:bg-red-700 text-white font-bold py-2 px-4 rounded'>hapus</button>
                    </div>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </>

  )
}

export default Page