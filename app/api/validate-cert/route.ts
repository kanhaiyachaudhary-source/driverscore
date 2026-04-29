import { NextRequest, NextResponse } from 'next/server';
import { validateCertificate } from '@/lib/certificates';

export const runtime = 'nodejs';

/**
 * POST /api/validate-cert
 *
 * Validates a Good Driver Certificate against the registry database.
 * Checks: certificate number exists + first/last name match + not expired
 *
 * Request body (JSON):
 * {
 *   "cert_number": "GDC-2024-MH-447821",
 *   "first_name": "Rahul",
 *   "last_name": "Sharma",
 *   "email": "rahul@example.com"  // optional
 * }
 *
 * Response:
 * {
 *   "is_valid_certificate": true,
 *   "is_good_driver": true,
 *   "name_match": true,
 *   "cert_number_found": true,
 *   "expiry_valid": true,
 *   "failure_reason": null,
 *   "certificate_details": { ... }
 * }
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { cert_number, first_name, last_name, email } = body;

    if (!cert_number || !first_name || !last_name) {
      return NextResponse.json(
        { error: 'cert_number, first_name, and last_name are required' },
        { status: 400 }
      );
    }

    const result = validateCertificate(cert_number, first_name, last_name);

    return NextResponse.json({
      ...result,
      email: email || null,
      validated_at: new Date().toISOString(),
    });

  } catch (e: any) {
    return NextResponse.json(
      { error: 'Validation failed', details: e?.message },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    service: 'certificate-validation-api',
    endpoint: 'POST /api/validate-cert',
    required_fields: ['cert_number', 'first_name', 'last_name'],
    optional_fields: ['email'],
    example: {
      cert_number: 'GDC-2024-MH-447821',
      first_name: 'Rahul',
      last_name: 'Sharma',
      email: 'rahul@example.com'
    }
  });
}
