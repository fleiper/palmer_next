// Test script for local upload endpoint
// Usage: node scripts/test-upload.js
const fetch = global.fetch || require('node-fetch');

async function run() {
  const url = 'http://localhost:3000/api/upload';

  // 1x1 transparent PNG
  const dataUrl = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAASsJTYQAAAAASUVORK5CYII=';
  const payload = { filename: 'test.png', data: dataUrl };

  try {
    console.log('Posting to', url);
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const json = await res.json();
    console.log('Status:', res.status);
    console.log('Response:', json);

    if (res.ok && json.path) {
      console.log('Upload seems successful. Public path:', json.path);
    } else {
      console.error('Upload failed or returned error');
    }
  } catch (err) {
    console.error('Request error:', err);
  }
}

run();
