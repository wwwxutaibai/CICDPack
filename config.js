// 配置文件

const config = [
  {
    name: '项目-A',
    value: 1,
    ssh: {
      host: '39.108.255.33',
      port: 22,
      username: 'root',
      password: 'Imissingyou.071810'
    },
    targetDir: '/Users/a1234/Desktop/demo/vite-project/dist', // 本地打包目录文件
    targetDirs: '/Users/a1234/Desktop/demo/vite-project', // 本地打包目录
    targetFile: 'dist.zip', // 本地打包文件，放在当前项目里
    deployDir: '/home/cicd/', // 服务器部署目录
    releaseDir: 'web', // dist 把文件名改成 web
  },
  {
    name: '项目-B',
    value: 2,
    ssh: {
      host: '39.108.255.33',
      port: 22,
      username: 'root',
      password: 'Imissingyou.071810'
    },
    targetDir: 'C:/Users/33166/Desktop/工程化/test-cicd/dist', // 本地打包目录
    targetFile: 'dist.zip', // 本地打包文件
    deployDir: '/home/cicd', // 服务器部署目录
    releaseDir: 'web', // dist 把文件名改成 web
  }
]

export default config