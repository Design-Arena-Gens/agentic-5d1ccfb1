export default function Page() {
  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div style={{
        width: '100%',
        maxWidth: 560,
        background: 'white',
        borderRadius: 16,
        padding: 24,
        boxShadow: '0 10px 25px rgba(2, 6, 23, 0.08)'
      }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>Download My Project</h1>
        <p style={{ marginTop: 8, color: '#475569' }}>
          Click the button below to download a ZIP archive of this project.
        </p>
        <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
          <a
            href="/project.zip"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              background: '#111827',
              color: 'white',
              borderRadius: 10,
              padding: '12px 16px',
              textDecoration: 'none',
              fontWeight: 600
            }}
            download
          >
            Download ZIP
          </a>
          <a
            href="https://agentic-5d1ccfb1.vercel.app"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              background: '#e2e8f0',
              color: '#0f172a',
              borderRadius: 10,
              padding: '12px 16px',
              textDecoration: 'none',
              fontWeight: 600
            }}
            target="_blank"
            rel="noreferrer"
          >
            Open Live Site
          </a>
        </div>
        <div style={{ marginTop: 16, fontSize: 12, color: '#64748b' }}>
          If the ZIP isn?t ready yet, please refresh after a moment.
        </div>
      </div>
    </main>
  );
}
