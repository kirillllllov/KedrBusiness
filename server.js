const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 5000;
const HOST = '0.0.0.0';

function getFileTree(dir, baseDir) {
  const result = [];
  const items = fs.readdirSync(dir, { withFileTypes: true });
  for (const item of items) {
    if (item.name.startsWith('.') || item.name === 'node_modules' || item.name === 'build') continue;
    const fullPath = path.join(dir, item.name);
    const relPath = path.relative(baseDir, fullPath);
    if (item.isDirectory()) {
      result.push({ type: 'dir', name: item.name, path: relPath, children: getFileTree(fullPath, baseDir) });
    } else {
      result.push({ type: 'file', name: item.name, path: relPath });
    }
  }
  return result;
}

function renderTree(nodes, depth) {
  let html = '';
  for (const node of nodes) {
    const indent = depth * 16;
    if (node.type === 'dir') {
      html += `<div class="tree-item dir" style="padding-left:${indent}px"><span class="icon">📁</span><strong>${node.name}</strong></div>`;
      html += renderTree(node.children, depth + 1);
    } else {
      const ext = path.extname(node.name).slice(1);
      const icon = ext === 'kt' ? '🟣' : ext === 'xml' ? '🟡' : ext === 'toml' ? '🔵' : '📄';
      html += `<div class="tree-item file" data-path="${node.path}" style="padding-left:${indent + 16}px"><span class="icon">${icon}</span><span class="filename">${node.name}</span></div>`;
    }
  }
  return html;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (url.pathname === '/file') {
    const filePath = url.searchParams.get('path');
    if (!filePath || filePath.includes('..')) {
      res.writeHead(400);
      res.end('Bad request');
      return;
    }
    const fullPath = path.join(__dirname, filePath);
    if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const content = fs.readFileSync(fullPath, 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(content);
    return;
  }

  const treeHtml = renderTree(getFileTree(__dirname, __dirname), 0);
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KedrBusiness</title>
<style>
body{margin:0;font-family:system-ui,sans-serif;background:#1e1e2e;color:#cdd6f4;height:100vh;display:flex;flex-direction:column}
header{background:#313244;padding:12px 16px;border-bottom:1px solid #45475a;display:flex;gap:12px;align-items:center}
.layout{flex:1;display:flex;overflow:hidden}
.sidebar{width:280px;background:#181825;border-right:1px solid #313244;overflow:auto}
.main{flex:1;display:flex;flex-direction:column;overflow:hidden}
.file-header{padding:10px 16px;background:#181825;border-bottom:1px solid #313244;color:#89b4fa}
.code-area{flex:1;overflow:auto;padding:16px;white-space:pre-wrap}
.tree-item{padding:4px 8px;cursor:pointer;display:flex;gap:6px;align-items:center}
.tree-item.file:hover,.tree-item.file.active{background:#313244}
.info{display:flex;gap:8px;flex-wrap:wrap;padding:12px 16px}
.card{background:#313244;border-radius:8px;padding:10px 14px}
pre{margin:0}
</style>
</head>
<body>
<header><strong>KedrBusiness</strong><span>Android + Kotlin + Compose</span></header>
<div class="info">
<div class="card">Kotlin 2.2.10</div><div class="card">Jetpack Compose</div><div class="card">Room</div><div class="card">Hilt</div>
</div>
<div class="layout">
<div class="sidebar">${treeHtml}</div>
<div class="main">
<div class="file-header" id="file-header">Select a file</div>
<div class="code-area" id="code-area">Click a file in the sidebar.</div>
</div>
</div>
<script>
document.querySelectorAll('.tree-item.file').forEach(el=>{el.addEventListener('click',async()=>{document.querySelectorAll('.tree-item.file').forEach(x=>x.classList.remove('active'));el.classList.add('active');const p=el.dataset.path;document.getElementById('file-header').textContent=p;const r=await fetch('/file?path='+encodeURIComponent(p));const t=await r.text();document.getElementById('code-area').innerHTML='<pre>'+t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')+'</pre>';});});
</script>
</body>
</html>`;
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'X-Frame-Options': 'ALLOWALL', 'Cache-Control': 'no-store' });
  res.end(html);
});

server.listen(PORT, HOST, () => {
  console.log(`KedrBusiness project viewer running at http://${HOST}:${PORT}`);
});