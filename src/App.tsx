export default function App() {
  const students = [
    { name: "Andi", score: 85 },
    { name: "Budi", score: 72 },
    { name: "Cici", score: 90 },
    { name: "Doni", score: 60 },
    { name: "Eka", score: 75 },
  ];

 
  const sorted = [...students].sort((a, b) => b.score - a.score);

  const avg = students.reduce((sum, s) => sum + s.score, 0) / students.length;
  
  const above = students.filter(s => s.score >= 75).map(s => s.name);

  const grade = (s: number): string  => s >= 85 ? "A" : s >= 75 ? "B" : s >= 65 ? "C" : s >= 50 ? "D" : "E";

  return (
    <div style={{ fontFamily: "sans-serif", padding: 20 ,position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)" }}>
      <h3>DumbWays Leaderboard</h3>
      <ol>
        {sorted.map((s, i) => (
          <li key={i}>
            {s.name} - {s.score} ({grade(s.score)})
          </li>
        ))}
      </ol>
      <p>Rata-rata: {avg.toFixed(1)}</p>
      <p>Siswa di atas rata-rata: {above.join(", ")}</p>
    </div>
  );
}
