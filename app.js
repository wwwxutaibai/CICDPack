import commanderLine from './utils/helper.js'
import compressFile from './utils/compressFile.js'
import path from 'node:path'
import server from './utils/ssh.js'
import uploadFile from './utils/uploadFile.js'
import handleCommand from './utils/handleCommand.js'
import build from './utils/build.js'

const main = async (params) => {
  const config = await commanderLine(params)
  const local = path.resolve(process.cwd(), config.targetFile)
  console.log(local)
  build(config.targetDirs)
  await compressFile(config.targetDir, local)
  await server.connectServer(config)
  await handleCommand(server.ssh, `rm -rf ${config.releaseDir}`, config.deployDir) // 删除压缩包
  await uploadFile(server.ssh, config, local)
  await handleCommand(server.ssh, `unzip ${config.releaseDir}`, config.deployDir) // 解压
  await handleCommand(server.ssh, `rm -rf ${config.releaseDir}`, config.deployDir) // 解压后删除压缩包
  await handleCommand(server.ssh, `mv dist ${config.releaseDir}`, config.deployDir) //
  server.ssh.dispose() // 关闭ssh连接
  console.log('部署完成')
}

main()