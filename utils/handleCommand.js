// 执行服务器命令
export default async function handleCommand(ssh, command, path) {
    await ssh.execCommand(command, {
        cwd: path
    })
    console.log('执行成功')
}