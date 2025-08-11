"use server"
import { db } from "@/lib/db"
import { revalidatePath } from "next/cache"

// CREATE
export async function createKelas(form: FormData) {
    const connection = await db()
    try {
        const kode_ruangan = form.get("kode_ruangan") as string
        const kelas = form.get("kelas") as string

        if (!kode_ruangan || !kelas) {
            throw new Error("Data tidak lengkap")
        }

        await connection.query(
            "INSERT INTO tb_kelas (kode_ruangan, nama) VALUES (?, ?)",
            [kode_ruangan, kelas]
        )

        revalidatePath("/kelas")
    } catch (error) {
        console.error("Error createKelas:", error)
        throw error
    } finally {
        connection.release()
    }
}

// READ
export async function getKelas() {
    const connection = await db()
    try {
        const [rows] = await connection.query("SELECT * FROM tb_kelas")
        return rows as { id: number; kode_ruangan: string; nama: string }[]
    } catch (error) {
        console.error("Error getKelas:", error)
        throw error
    } finally {
        connection.release()
    }
}

// UPDATE
export async function updateKelas(form: FormData) {
    const connection = await db()
    try {
        const id = form.get("id") as string
        const kode_ruangan = form.get("kode_ruangan") as string
        const kelas = form.get("kelas") as string

        if (!id || !kode_ruangan || !kelas) {
            throw new Error("Data tidak lengkap")
        }

        await connection.query(
            "UPDATE tb_kelas SET kode_ruangan = ?, nama = ? WHERE id = ?",
            [kode_ruangan, kelas, id]
        )

        revalidatePath("/kelas")
    } catch (error) {
        console.error("Error updateKelas:", error)
        throw error
    } finally {
        connection.release()
    }
}

// DELETE
export async function hapusData(id: number) {
    const connection = await db()
    try {
        await connection.query("DELETE FROM tb_kelas WHERE id = ?", [id])
        revalidatePath("/kelas")
    } catch (error) {
        console.error("Error hapusData:", error)
        throw error
    } finally {
        connection.release()
    }
}
