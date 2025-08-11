'use server'

import { db } from "@/lib/db"
import { revalidatePath } from "next/cache"
import fs from "fs/promises"
import path from "path"

export async function uploadFile(form: FormData) {
  const gambar = form.get("gambar") as File
  const judul = form.get("judul") as string

  if (!gambar) {
    throw new Error("Gambar tidak boleh kosong")
  }
  if (!judul) {
    throw new Error("Judul tidak boleh kosong")
  }

  // Buat folder uploads jika belum ada
  const uploadDir = path.join(process.cwd(), "public", "uploads")
  await fs.mkdir(uploadDir, { recursive: true })

  // Bersihkan nama file agar aman
  const safeFileName = gambar.name
    .replace(/\s+/g, "-") // ganti spasi jadi -
    .replace(/[^a-zA-Z0-9.\-_]/g, "") // hapus karakter aneh

  // Path file di public
  const filePath = `uploads/${Date.now()}-${safeFileName}`
  const fullPath = path.join(process.cwd(), "public", filePath)

  // Simpan file
  const buffer = Buffer.from(await gambar.arrayBuffer())
  await fs.writeFile(fullPath, buffer)

  const con = await db()
  try {
    await con.query(
      "INSERT INTO tb_upload (judul, gambar) VALUES (?, ?)",
      [judul, filePath]
    )
    revalidatePath("/upload") // kalau mau auto-refresh halaman
    return {
      status: 'success',
      gambar: filePath,
      judul
    }
  } catch (error) {
    // Hapus file jika DB insert gagal
    await fs.unlink(fullPath).catch(() => {})
    console.error("Error uploadFile:", error)
    throw error
  } finally {
    con.release()
  }
}
