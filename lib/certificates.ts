// ─── CERTIFICATE DATABASE ─────────────────────────────────────────────────────
// 10 valid Good Driver Certificates — used for validation
// Certificate number + first name + last name must ALL match for validation to pass

export interface Certificate {
  cert_number: string;
  first_name: string;
  last_name: string;
  dob: string;
  issue_date: string;
  expiry_date: string;
  state: string;
}

export const CERTIFICATE_DATABASE: Certificate[] = [
  { cert_number: 'GDC-2024-MH-447821', first_name: 'Rahul',    last_name: 'Sharma',   dob: '1988-03-15', issue_date: '2024-01-10', expiry_date: '2027-01-10', state: 'Maharashtra' },
  { cert_number: 'GDC-2024-DL-339204', first_name: 'Priya',    last_name: 'Iyer',     dob: '1992-07-22', issue_date: '2024-02-14', expiry_date: '2027-02-14', state: 'Delhi' },
  { cert_number: 'GDC-2023-KA-881156', first_name: 'Amit',     last_name: 'Patel',    dob: '1985-11-30', issue_date: '2023-06-01', expiry_date: '2026-06-01', state: 'Karnataka' },
  { cert_number: 'GDC-2024-TN-225673', first_name: 'Sneha',    last_name: 'Krishnan', dob: '1990-04-18', issue_date: '2024-03-20', expiry_date: '2027-03-20', state: 'Tamil Nadu' },
  { cert_number: 'GDC-2023-GJ-774432', first_name: 'Vikram',   last_name: 'Mehta',    dob: '1983-09-05', issue_date: '2023-08-15', expiry_date: '2026-08-15', state: 'Gujarat' },
  { cert_number: 'GDC-2024-MH-558891', first_name: 'Ananya',   last_name: 'Reddy',    dob: '1995-01-27', issue_date: '2024-04-05', expiry_date: '2027-04-05', state: 'Maharashtra' },
  { cert_number: 'GDC-2023-RJ-663309', first_name: 'Karan',    last_name: 'Singh',    dob: '1987-06-14', issue_date: '2023-11-22', expiry_date: '2026-11-22', state: 'Rajasthan' },
  { cert_number: 'GDC-2024-WB-991847', first_name: 'Ritu',     last_name: 'Banerjee', dob: '1993-12-08', issue_date: '2024-01-30', expiry_date: '2027-01-30', state: 'West Bengal' },
  { cert_number: 'GDC-2023-KL-442218', first_name: 'Suresh',   last_name: 'Nair',     dob: '1980-08-19', issue_date: '2023-09-10', expiry_date: '2026-09-10', state: 'Kerala' },
  { cert_number: 'GDC-2024-PB-773654', first_name: 'Manpreet', last_name: 'Kaur',     dob: '1991-02-25', issue_date: '2024-05-01', expiry_date: '2027-05-01', state: 'Punjab' },
];

export interface ValidationResult {
  is_valid_certificate: boolean;
  is_good_driver: boolean;
  cert_number: string;
  first_name: string;
  last_name: string;
  name_match: boolean;
  cert_number_found: boolean;
  expiry_valid: boolean;
  failure_reason: string | null;
  certificate_details: Certificate | null;
}

export function validateCertificate(
  cert_number: string,
  first_name: string,
  last_name: string,
): ValidationResult {
  const certNum = cert_number.trim().toUpperCase();
  const fName   = first_name.trim().toLowerCase();
  const lName   = last_name.trim().toLowerCase();

  // Step 1 — Find certificate number in database
  const found = CERTIFICATE_DATABASE.find(
    c => c.cert_number.toUpperCase() === certNum
  );

  if (!found) {
    return {
      is_valid_certificate: false,
      is_good_driver: false,
      cert_number: certNum,
      first_name,
      last_name,
      name_match: false,
      cert_number_found: false,
      expiry_valid: false,
      failure_reason: `Certificate number ${certNum} not found in the registry`,
      certificate_details: null,
    };
  }

  // Step 2 — Match first name and last name
  const nameMatch =
    found.first_name.toLowerCase() === fName &&
    found.last_name.toLowerCase() === lName;

  if (!nameMatch) {
    return {
      is_valid_certificate: false,
      is_good_driver: false,
      cert_number: certNum,
      first_name,
      last_name,
      name_match: false,
      cert_number_found: true,
      expiry_valid: true,
      failure_reason: `Name mismatch — certificate belongs to ${found.first_name} ${found.last_name}, not ${first_name} ${last_name}`,
      certificate_details: found,
    };
  }

  // Step 3 — Check expiry
  const today = new Date();
  const expiry = new Date(found.expiry_date);
  const expiryValid = expiry >= today;

  if (!expiryValid) {
    return {
      is_valid_certificate: false,
      is_good_driver: false,
      cert_number: certNum,
      first_name,
      last_name,
      name_match: true,
      cert_number_found: true,
      expiry_valid: false,
      failure_reason: `Certificate expired on ${found.expiry_date}`,
      certificate_details: found,
    };
  }

  // All checks passed
  return {
    is_valid_certificate: true,
    is_good_driver: true,
    cert_number: certNum,
    first_name,
    last_name,
    name_match: true,
    cert_number_found: true,
    expiry_valid: true,
    failure_reason: null,
    certificate_details: found,
  };
}
