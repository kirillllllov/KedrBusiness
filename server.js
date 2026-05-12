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
      html += `<div class="tree-item dir" style="padding-left:${indent}px">
        <span class="icon">📁</span> <strong>${node.name}</strong>
      </div>`;
      html += renderTree(node.children, depth + 1);
    } else {
      const ext = path.extname(node.name).slice(1);
      const icon = ext === 'kt' ? '🟣' : ext === 'xml' ? '🟡' : ext === 'toml' ? '🔵' : '📄';
      html += `<div class="tree-item file" data-path="${node.path}" style="padding-left:${indent + 16}px">
        <span class="icon">${icon}</span> <span class="filename">${node.name}</span>
      </div>`;
    }
  }
  return html;
}

function highlightKotlin(code) {
  const keywords = ['package','import','class','fun','val','var','override','return','if','else','when','true','false','null','private','public','object','companion','data','sealed','interface','abstract','open','by','in','is','as','this','super','for','while','do','break','continue','throw','try','catch','finally','suspend','inline','reified','crossinline','noinline','typealias','init','constructor','enum','annotation','external','lateinit','internal','protected','operator','infix'];
  let h = code
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  h = h.replace(/(\/\/[^\n]*)/g, '<span class="comment">$1</span>');
  h = h.replace(/("(?:[^"\\]|\\.)*")/g, '<span class="string">$1</span>');
  h = h.replace(new RegExp(`\\b(${keywords.join('|')})\\b`, 'g'), '<span class="keyword">$1</span>');
  h = h.replace(/@\w+/g, '<span class="annotation">$&</span>');
  return h;
}

function highlightXml(code) {
  return code
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/(&lt;\/?[\w:.]+)/g, '<span class="xml-tag">$1</span>')
    .replace(/(&gt;)/g, '<span class="xml-tag">$1</span>')
    .replace(/([\w:]+)=/g, '<span class="xml-attr">$1</span>=')
    .replace(/("([^"]*)")/g, '<span class="string">$1</span>');
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === '/file') {
    const filePath = url.searchParams.get('path');
    if (!filePath || filePath.includes('..')) {
      res.writeHead(400); res.end('Bad request'); return;
    }
    const fullPath = path.join(__dirname, filePath);
    if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
      res.writeHead(404); res.end('Not found'); return;
    }
    const content = fs.readFileSync(fullPath, 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(content);
    return;
  }

  const tree = getFileTree(__dirname, __dirname);
  const treeHtml = renderTree(tree, 0);

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>KedrBusiness - Android App</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Segoe UI', system-ui, sans-serif; background: #1e1e2e; color: #cdd6f4; height: 100vh; display: flex; flex-direction: column; }
  header { background: #313244; padding: 12px 20px; display: flex; align-items: center; gap: 12px; border-bottom: 1px solid #45475a; }
  header h1 { font-size: 1.1rem; color: #cba6f7; }
  header .badge { background: #45475a; color: #a6e3a1; padding: 2px 8px; border-radius: 12px; font-size: 0.75rem; }
  .android-badge { background: #3DDC84; color: #1e1e2e; padding: 2px 8px; border-radius: 12px; font-size: 0.75rem; font-weight: bold; }
  .layout { display: flex; flex: 1; overflow: hidden; }
  .sidebar { width: 280px; background: #181825; border-right: 1px solid #313244; overflow-y: auto; flex-shrink: 0; }
  .sidebar-header { padding: 10px 12px; font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1px; color: #6c7086; border-bottom: 1px solid #313244; }
  .tree-item { padding: 4px 8px; cursor: pointer; font-size: 0.82rem; white-space: nowrap; display: flex; align-items: center; gap: 6px; }
  .tree-item.file:hover { background: #313244; border-radius: 4px; }
  .tree-item.file.active { background: #45475a; border-radius: 4px; }
  .filename { color: #cdd6f4; }
  .main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
  .file-header { padding: 8px 16px; background: #181825; border-bottom: 1px solid #313244; font-size: 0.82rem; color: #89b4fa; min-height: 36px; display: flex; align-items: center; }
  .code-area { flex: 1; overflow: auto; padding: 16px; }
  pre { font-family: 'Fira Code', 'Courier New', monospace; font-size: 0.82rem; line-height: 1.6; tab-size: 4; white-space: pre-wrap; }
  .keyword { color: #cba6f7; font-weight: bold; }
  .string { color: #a6e3a1; }
  .comment { color: #6c7086; font-style: italic; }
  .annotation { color: #fab387; }
  .xml-tag { color: #89b4fa; }
  .xml-attr { color: #cba6f7; }
  .placeholder { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; color: #6c7086; gap: 12px; }
  .placeholder .big { font-size: 3rem; }
  .info-cards { display: flex; gap: 12px; padding: 16px; flex-wrap: wrap; }
  .card { background: #313244; border-radius: 8px; padding: 12px 16px; flex: 1; min-width: 160px; }
  .card .label { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1px; color: #6c7086; margin-bottom: 4px; }
  .card .value { font-size: 0.9rem; color: #cba6f7; }
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: #1e1e2e; }
  ::-webkit-scrollbar-thumb { background: #45475a; border-radius: 3px; }
</style>
</head>
<body>
<header>
  <span style="font-size:1.4rem">🤖</span>
  <h1>KedrBusiness</h1>
  <span class="android-badge">Android</span>
  <span class="badge">Kotlin + Jetpack Compose</span>
</header>
<div class="info-cards">
  <div class="card"><div class="label">Language</div><div class="value">Kotlin 2.2.10</div></div>
  <div class="card"><div class="label">UI Framework</div><div class="value">Jetpack Compose</div></div>
  <div class="card"><div class="label">Min SDK</div><div class="value">API 24 (Android 7.0)</div></div>
  <div class="card"><div class="label">Target SDK</div><div class="value">API 36 (Android 15+)</div></div>
  <div class="card"><div class="label">Design System</div><div class="value">Material 3</div></div>
  <div class="card"><div class="label">Build System</div><div class="value">Gradle (KTS)</div></div>
</div>
<div class="layout">
  <div class="sidebar">
    <div class="sidebar-header">Explorer</div>
    ${treeHtml}
  </div>
  <div class="main">
    <div class="file-header" id="file-header">Select a file to view its contents</div>
    <div class="code-area" id="code-area">
      <div class="placeholder">
        <span class="big">📱</span>
        <span>KedrBusiness Android App</span>
        <span style="font-size:0.8rem">Click a file in the sidebar to view its source code</span>
      </div>
    </div>
  </div>
</div>
<script>
  const files = document.querySelectorAll('.tree-item.file');
  files.forEach(f => {
    f.addEventListener('click', async () => {
      files.forEach(x => x.classList.remove('active'));
      f.classList.add('active');
      const p = f.dataset.path;
      document.getElementById('file-header').textContent = p;
      document.getElementById('code-area').innerHTML = '<pre style="color:#6c7086">Loading...</pre>';
      try {
        const r = await fetch('/file?path=' + encodeURIComponent(p));
        const text = await r.text();
        const ext = p.split('.').pop();
        let highlighted = text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
        if (ext === 'kt') highlighted = highlightKotlin(text);
        else if (ext === 'xml') highlighted = highlightXml(text);
        document.getElementById('code-area').innerHTML = '<pre>' + highlighted + '</pre>';
      } catch(e) {
        document.getElementById('code-area').innerHTML = '<pre style="color:#f38ba8">Error loading file</pre>';
      }
    });
  });

  function highlightKotlin(code) {
    const keywords = ['package','import','class','fun','val','var','override','return','if','else','when','true','false','null','private','public','object','companion','data','sealed','interface','abstract','open','by','in','is','as','this','super','for','while','do','break','continue','throw','try','catch','finally','suspend','inline','reified','crossinline','noinline','typealias','init','constructor','enum','annotation','external','lateinit','internal','protected','operator','infix'];
    let h = code.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    h = h.replace(/(\/\/[^\\n]*)/g, '<span style="color:#6c7086;font-style:italic">$1</span>');
    h = h.replace(/("(?:[^"\\\\]|\\\\.)*")/g, '<span style="color:#a6e3a1">$1</span>');
    h = h.replace(new RegExp('\\\\b(' + keywords.join('|') + ')\\\\b', 'g'), '<span style="color:#cba6f7;font-weight:bold">$1</span>');
    h = h.replace(/@\\w+/g, '<span style="color:#fab387">$&</span>');
    return h;
  }

  function highlightXml(code) {
    return code
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/(&lt;\\/?(\\w[\\w:.]*|!--)[^&]*)/g, '<span style="color:#89b4fa">$1</span>')
      .replace(/(&gt;)/g, '<span style="color:#89b4fa">$1</span>')
      .replace(/([\\w:]+)=/g, '<span style="color:#cba6f7">$1</span>=')
      .replace(/("([^"]*)")/g, '<span style="color:#a6e3a1">$1</span>');
  }
</script>
</body>
</html>`;

  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'X-Frame-Options': 'ALLOWALL',
    'Cache-Control': 'no-store'
  });
  res.end(html);
});

server.listen(PORT, HOST, () => {
  console.log(`KedrBusiness project viewer running at http://${HOST}:${PORT}`);
});
