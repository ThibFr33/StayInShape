import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

// Enregistrer les composants nécessaires
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function WeightChart({ weights }) {
  if (!weights || weights.length === 0) {
  return (
    <div className="card">
      <p>Aucune donnée pour afficher le graphique.</p>
    </div>
  );
}

  // On s'assure qu'ils sont triés par date
  const sorted = [...weights].sort((a, b) =>
    a.date.localeCompare(b.date)
  );

  const labels = sorted.map((w) => w.date);
  const dataValues = sorted.map((w) => Number(w.weight));

  const data = {
    labels,
    datasets: [
      {
        label: "Poids (kg)",
        data: dataValues,
        borderColor: "#ff7a00",
        backgroundColor: "rgba(255, 122, 0, 0.2)",
        tension: 0.3,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: { color: "#ffffff" },
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.parsed.y} kg`,
        },
      },
    },
    scales: {
      x: {
        ticks: { color: "#cccccc" },
        grid: { color: "#333333" },
      },
      y: {
        ticks: { color: "#cccccc" },
        grid: { color: "#333333" },
      },
    },
  };

  return (
    <div className="card chart-card">
      <h3>Évolution du poids</h3>
      <Line data={data} options={options} />
    </div>
  );
}
export default WeightChart;