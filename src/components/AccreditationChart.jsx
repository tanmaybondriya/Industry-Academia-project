import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const COLORS = ["#085eb2", "#fc0202", "#27b737"];

function AccreditationChart() {
  const barData = [
    { metric: "NBA", value: 8 },
    { metric: "NAAC", value: 6 },
    { metric: "NIRF", value: 4 },
  ];

  const pieData = [
    { name: "Publications", value: 10 },
    { name: "Patents", value: 4 },
    { name: "Consultancy", value: 6 },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white p-4 shadow rounded">
        <h3 className="font-semibold mb-2">Accreditation Contribution</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="metric" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#085eb2" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-4 shadow rounded">
        <h3 className="font-semibold mb-2">Research Outputs</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
export default AccreditationChart;
