import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';

const root = resolve('out');
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.xml':'application/xml','.txt':'text/plain; charset=utf-8'};
createServer((request,response)=>{
  if (!["GET","HEAD"].includes(request.method)) { response.writeHead(405,{Allow:"GET, HEAD"}).end(); return; }
  let pathname;
  try { pathname=decodeURIComponent(new URL(request.url,'http://localhost').pathname); }
  catch { response.writeHead(400).end(); return; }
  if(pathname==='/'){response.writeHead(302,{Location:'/ar/'}).end();return;}
  let file = resolve(root,'.'+pathname);
  if(!file.startsWith(root+sep)){response.writeHead(403).end();return;}
  if (existsSync(file) && statSync(file).isDirectory()) file=resolve(file,'index.html');
  if (!existsSync(file) || !statSync(file).isFile()){response.writeHead(404).end();return;}
  response.writeHead(200,{'Content-Type':types[extname(file)]??'application/octet-stream','X-Robots-Tag':'noindex','Cache-Control':'no-store'});
  createReadStream(file).pipe(response);
}).listen(Number(process.env.PORT??4178),'127.0.0.1',()=>console.log('http://127.0.0.1:'+(process.env.PORT??4178)+'/ar/'));

