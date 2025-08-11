"use client";

import React, { useState } from "react";
import { uploadFile } from "../action/upload";

function Page() {
  const [hasil, setHasil] = useState<{ gambar: string; judul: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // supaya halaman tidak reload
    setLoading(true);
    setErrorMsg(null);

    try {
      const form = new FormData(e.currentTarget); // ambil data dari form
      const response = await uploadFile(form);
      setHasil({ gambar: response.gambar, judul: response.judul });
    } catch (error) {
      console.error(error);
      setErrorMsg("Upload gagal. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto">
      <div className="flex justify-center">
        <h1 className="font-bold text-5xl">Masukkan</h1>
      </div>

      <div className="flex justify-center mt-6">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col space-y-4 w-full max-w-md border p-4 rounded-lg"
        >
          <input
            type="text"
            name="judul"
            placeholder="Judul Gambar"
            className="border p-2 rounded"
            required
          />
          <input
            type="file"
            name="gambar"
            accept="image/*"
            className="border p-2 rounded"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-amber-600 text-white p-2 rounded-3xl"
          >
            {loading ? "Uploading..." : "Upload"}
          </button>
        </form>
      </div>

      {errorMsg && (
        <p className="text-red-500 text-center mt-4">{errorMsg}</p>
      )}

      {hasil && (
        <div className="mt-6 text-center">
          <h2 className="text-2xl mb-2">Hasil Upload</h2>
          <p>Judul: {hasil.judul}</p>
          <img
            src={`/${hasil.gambar}`}
            alt={hasil.judul}
            className="w-full max-w-md mx-auto mt-2 border rounded"
          />
        </div>
      )}
    </div>
  );
}

export default Page;
