import fs from 'node:fs/promises'
import path from 'node:path'
import crypto from 'node:crypto'
import { MultipartFile } from '@fastify/multipart'

const UPLOAD_DIR = path.resolve(process.cwd(), 'uploads')

export async function ensureUploadDir() {
    await fs.mkdir(UPLOAD_DIR, { recursive: true })
}

export interface UploadedFile {
    name: string     // оригинальное имя
    url: string      // публичный путь, который сохраняем в БД
    type: string     // mimetype
}

export async function saveFileToDisk(file: MultipartFile): Promise<UploadedFile> {
    await ensureUploadDir()

    const ext = path.extname(file.filename) || ''
    const uniqueName = `${crypto.randomUUID()}${ext}`
    const filePath = path.join(UPLOAD_DIR, uniqueName)

    const buffer = await file.toBuffer()
    await fs.writeFile(filePath, buffer)

    return {
        name: file.filename,
        url: `/uploads/${uniqueName}`,   // отдаём как статику через fastify-static
        type: file.mimetype,
    }
}

export async function deleteFileFromDisk(url: string) {
    // url вида /uploads/uuid.ext
    const relativePath = url.replace(/^\/uploads\//, '')
    const filePath = path.join(UPLOAD_DIR, relativePath)

    try {
        await fs.unlink(filePath)
    } catch {
        // файл уже удалён или не существует — не критично
    }
}