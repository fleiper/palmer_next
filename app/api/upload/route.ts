import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { filename, data } = body;

    if (!filename || !data) {
      return NextResponse.json({ error: 'Missing filename or data' }, { status: 400 });
    }

    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    await fs.promises.mkdir(uploadsDir, { recursive: true });

    // data can be 'data:<mime>;base64,<base64data>' or raw base64
    const matches = typeof data === 'string' ? data.match(/^data:(.+);base64,(.+)$/) : null;
    let buffer: Buffer;
    let ext = path.extname(filename);

    if (matches) {
      const base64Data = matches[2];
      buffer = Buffer.from(base64Data, 'base64');
      if (!ext) {
        const mime = matches[1];
        const parts = mime.split('/');
        if (parts[1]) ext = '.' + parts[1];
      }
    } else {
      buffer = Buffer.from(data, 'base64');
    }

    const safeName = `${Date.now()}-${filename}`.replace(/\s+/g, '-');
    const filePath = path.join(uploadsDir, safeName);
    await fs.promises.writeFile(filePath, buffer);

    const publicPath = `/uploads/${safeName}`;
    return NextResponse.json({ path: publicPath });
  } catch (err) {
    return NextResponse.json({ error: 'Upload failed', details: String(err) }, { status: 500 });
  }
}
