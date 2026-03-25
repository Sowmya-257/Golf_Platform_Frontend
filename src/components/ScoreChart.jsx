import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ScoreChart = ({ scores }) => {
  return (
    <div className="bg-white/10 p-6 rounded-xl">
      <h2 className="mb-4 text-lg">Performance Chart</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={scores}>
          <XAxis dataKey="date" stroke="#ccc" />
          <YAxis stroke="#ccc" />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#22c55e"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ScoreChart;