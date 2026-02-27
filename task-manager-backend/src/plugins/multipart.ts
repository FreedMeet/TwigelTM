import fp from 'fastify-plugin'
import multipart from '@fastify/multipart'
import staticFiles from '@fastify/static'
import path from 'node:path'
import { ensureUploadDir } from '../modules/upload/upload.service'

export default fp(async (app) => {
    await ensureUploadDir()

    // Лимит 10 МБ на файл
    app.register(multipart, {
        limits: { fileSize: 10 * 1024 * 1024 },
    })

    // Отдаём загруженные файлы как статику по /uploads/*
    app.register(staticFiles, {
        root: path.resolve(process.cwd(), 'uploads'),
        prefix: '/uploads/',
        decorateReply: false,
    })
})