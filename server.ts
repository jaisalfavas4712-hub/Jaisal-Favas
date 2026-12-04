import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import dotenv from 'dotenv';
import express, {type Request, type Response} from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.json');

interface ContactInquiry {
  id: string;
  fullName: string;
  email: string;
  businessName: string;
  service: string;
  projectDescription: string;
  submittedAt: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_SERVICES = new Set([
  'Website Design & Development',
  'Shopify Store Design & Development',
  'Personal Branding',
  'Social Media Marketing',
  'Search Engine Optimization (SEO)',
  'E-commerce Marketing',
  'Content Marketing',
  'Meta & Google Ads',
  'Graphic Design & Creative Content',
  'Video Promotion',
  'General Brand Consultation',
]);

async function persistInquiry(inquiry: ContactInquiry): Promise<void> {
  if (!INQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid inquiry storage path');
  }

  await fs.mkdir(DATA_DIR, {recursive: true});

  let existing: ContactInquiry[] = [];
  try {
    const raw = await fs.readFile(INQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch (err) {
    const errorCode = (err as NodeJS.ErrnoException).code;
    if (errorCode !== 'ENOENT') {
      throw err;
    }
  }

  existing.push(inquiry);
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf8');
}

function sanitizeField(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().slice(0, maxLength);
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({limit: '32kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({status: 'ok'});
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({error: 'Invalid request payload.'});
      return;
    }

    const fullName = sanitizeField(body.fullName, 120);
    const email = sanitizeField(body.email, 160).toLowerCase();
    const businessName = sanitizeField(body.businessName, 160);
    const service = sanitizeField(body.service, 100);
    const projectDescription = sanitizeField(body.projectDescription, 3000);

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (!ALLOWED_SERVICES.has(service)) {
      fieldErrors.service = 'Please select a valid service from the list.';
    }
    if (projectDescription.length < 15) {
      fieldErrors.projectDescription =
        'Please share a brief description of your project (at least 15 characters).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const inquiry: ContactInquiry = {
      id: `JF-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
      fullName,
      email,
      businessName,
      service,
      projectDescription,
      submittedAt: new Date().toISOString(),
    };

    try {
      await persistInquiry(inquiry);

      res.status(201).json({
        success: true,
        inquiryId: inquiry.id,
        submittedAt: inquiry.submittedAt,
        message: 'Thank you. Your project inquiry has been received by Jaisal Favas.',
      });
    } catch {
      res.status(500).json({
        error: 'Unable to save your inquiry right now. Please reach out directly via email or WhatsApp.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
