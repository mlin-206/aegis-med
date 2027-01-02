import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { resolve, extname } from 'node:path'
import { watch } from 'node:fs'
import { execFileSync } from 'node:child_process'

const build = () => execFileSync(process.execPath, ['src/build.js'], { stdio: 'inherit' })
build()
let timer
for (const dir of ['src', 'public'])
  watch(dir, { recursive: true }, () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      try {
        build()
      } catch {
        console.error('Build failed')
      }
    }, 70)
  })
const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
}
const port = Number(process.argv[process.argv.indexOf('--port') + 1]) || Number(process.env.PORT) || 5173
createServer(async (req, res) => {
  const path = req.url.split('?')[0]
  if (!path.startsWith('/') || path.startsWith('//') || path.includes('\\')) return res.writeHead(400).end()
  const file = resolve('dist', '.' + path + (path.endsWith('/') ? 'index.html' : ''))
  try {
    if (!file.startsWith(resolve('dist') + '/')) throw Error()
    const data = await readFile(file)
    res.setHeader('Content-Type', types[extname(file)] || 'application/octet-stream')
    res.end(data)
  } catch (e) {
    if (e.code === 'EISDIR') res.writeHead(301, { Location: path + '/' }).end()
    else res.writeHead(404).end('Page not found')
  }
}).listen(port, '127.0.0.1', () => console.log('Aegis Med Global at http://localhost:' + port))
