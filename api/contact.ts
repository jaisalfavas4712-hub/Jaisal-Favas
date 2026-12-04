import crypto from 'node:crypto';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_SERVICES = new Set([
  'Social Media Marketing',
  'Content Marketing',
  'Personal Branding',
  'Website Design & Development',
  'Shopify Store Design & Development',
  'Search Engine Optimization (SEO)',
  'E-commerce Marketing',
  'Meta & Google Ads',
  'Graphic Design & Creative Content',
  'Video Promotion',
  'General Brand Consultation',
]);

function sanitizeField(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().slice(0, maxLength);
}

export async function POST(request: Request): Promise<Response> {
  let body: Record<string, unknown> | undefined;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({error: 'Invalid request payload.'}, {status: 400});
  }

  if (!body || typeof body !== 'object') {
    return Response.json({error: 'Invalid request payload.'}, {status: 400});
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
    return Response.json(
      {
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      },
      {status: 400},
    );
  }

  const inquiryId = `JF-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const parsed = new URL(webhookUrl);
      if (parsed.protocol === 'https:') {
        await fetch(parsed.toString(), {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            id: inquiryId,
            fullName,
            email,
            businessName,
            service,
            projectDescription,
            submittedAt,
          }),
        });
      }
    } catch {
      // Optional webhook notification failure should not block validated user confirmation.
    }
  }

  return Response.json(
    {
      success: true,
      inquiryId,
      submittedAt,
      message: 'Thank you. Your project inquiry has been received by Jaisal Favas.',
    },
    {status: 201},
  );
}
