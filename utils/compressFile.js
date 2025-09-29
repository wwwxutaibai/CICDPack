// 压缩文件
import archiver from "archiver"
import fs from "node:fs"

export default function compressFile(targetFile, localFile) {
  return new Promise((resolve, reject) => {
    const archive = archiver('zip', {
      zlib: { level: 9 } // 1-9等级越高越厉害
    })

    const stream = fs.createWriteStream(localFile) // 输出流
    archive.on('end', () => {
      console.log((archive.pointer() / 1024 / 1024).toFixed(2) + 'MB')
      resolve(true)
    })
    archive.on('error', (err) => {
      reject(err)
    })
    archive.pipe(stream) // 连接
    archive.directory(targetFile, 'dist') // 确定来源，dist是里面再套一个dist文件夹
    archive.finalize() // 压缩
  })
}