import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '60vh', textAlign: 'center' }}>
      <h2>Not Found</h2>
      <p>Could not find requested resource</p>
      <Link href="/" style={{ marginTop: '16px', color: '#3ea6ff', textDecoration: 'underline' }}>
        Return Home
      </Link>
    </div>
  );
}
