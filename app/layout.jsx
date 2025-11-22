export const metadata = {
  title: 'Download Project',
  description: 'Download your project as a ZIP file',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{
        margin: 0,
        fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Inter, Arial',
        color: '#0f172a',
        background: 'linear-gradient(135deg, #f8fafc, #eef2ff)'
      }}>
        {children}
      </body>
    </html>
  );
}
