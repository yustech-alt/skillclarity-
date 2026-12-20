export default function TestPage() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Test Page</h1>
      <p>If you can see this page, the app directory is working correctly!</p>
      <p>The app directory structure is:</p>
      <ul style={{ display: "inline-block", textAlign: "left" }}>
        <li>app/</li>
        <li>├── page.tsx (this page)</li>
        <li>├── layout.tsx</li>
        <li>├── dashboard/</li>
        <li>├── discovery/</li>
        <li>├── recommendation/</li>
        <li>├── roadmap/</li>
        <li>└── ... and many more</li>
      </ul>
    </div>
  );
}