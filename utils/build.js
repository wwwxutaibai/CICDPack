import { spawnSync } from 'child_process'

export default function build(path) {
    spawnSync('npm run build', { shell: true, stdio: 'inherit', cwd: path });
//   execSync('npm run build', {
//     stdio: 'inherit',
//     cwd: path
//   })
}
