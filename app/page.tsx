export default function Home() {
  const siteName: string = "CSMJU Website";
  const isOpen: boolean = true;
  const topics: string[] = ["HTML", "CSS", "TypeScript", "Next.js"];

  return (
    <main className="page">
      <h1>{siteName}</h1>
      <p>สถานะระบบ: {isOpen ? <span className="status-open">เปิดใช้งาน</span> : <span className="status-closed">ปิดใช้งาน</span>}</p>

      <div className="badge-group">
        {topics.map((topic) => (
          <span key={topic} className="badge">
            {topic}
          </span>
        ))}
      </div>
    </main>
  );
}