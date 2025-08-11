"use client";

import { useState, useEffect } from "react";

interface Siswa {
  nis: string;
  nama: string;
  kelas: string;
}

const Baso = ({ tikus }: { tikus: string }) => {
  const [nama, setNama] = useState<string>("belajar nextjs");
  const [rows, setRows] = useState<Siswa[]>([]);

  const data: Siswa[] = [
    { nis: "544231161", nama: "muhamm", kelas: "xii rpl 1" },
    { nis: "544231162", nama: "muhamma", kelas: "xii rpl 1" },
    { nis: "544231163", nama: "muhammad", kelas: "xii rpl 1" },
  ];

  const getdata = async () => {
    try {
      setRows(data);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    }
  };

  useEffect(() => {
    getdata();
  }, []);

  return (
    <>
      <div className="bg-purple-200 my-5 p-4">
        <h1 className="text-7xl">baso {tikus}</h1>
        <div className={`${nama === "besse" ? "bg-red-500" : "bg-green-500"} p-2 rounded`}>
          {nama}
        </div>
      </div>

      <div className="text-center mb-5">
        <input
          className="bg-blue-500 text-white p-3 rounded-3xl"
          type="text"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
        />
      </div>

      <table className="w-full divide-y divide-gray-500 border">
        <thead>
          <tr>
            <th className="px-6 py-3 text-start font-medium text-gray-500 uppercase border">
              NIS
            </th>
            <th className="px-6 py-3 text-start font-medium text-gray-500 uppercase border">
              NAMA
            </th>
            <th className="px-6 py-3 text-start font-medium text-gray-500 uppercase border">
              KELAS
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((item) => (
            <tr key={item.nis}>
              <td className="p-4 border">{item.nis}</td>
              <td className="p-4 border">{item.nama}</td>
              <td className="p-4 border">{item.kelas}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Baso;
