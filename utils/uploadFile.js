// 本地打包压缩完上传给服务器封装的一个方法
export default async function uploadFile(ssh, config, local) {
  await ssh.putFile(local, config.deployDir + config.releaseDir)
  console.log('上传成功')
}
