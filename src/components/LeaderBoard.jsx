function Leaderboard() {
  const data = [
    { name: "Dr. Sharma (IIT Delhi)", score: 12 },
    { name: "Prof. Iyer (IIM Bangalore)", score: 9 },
    { name: "NIT Trichy Faculty Team", score: 7 },
  ];

  return (
    <div className="bg-white shadow rounded p-4">
      <h3 className="font-semibold mb-3">Top Contributors</h3>
      <ul>
        {data.map((entry, i) => (
          <li key={i} className="flex justify-between p-2 border-b">
            <span>{entry.name}</span>
            <span className="font-bold text-blue-600">{entry.score}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default Leaderboard;
