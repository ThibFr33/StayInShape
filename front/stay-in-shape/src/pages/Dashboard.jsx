import { useEffect, useState } from "react";
// import {fetchWeights} from "../api/weights.api";
import "../Dashboard.css";
import "../App.css"
import LastWeightCard from "../components/LastWeightCard";
import StatsCard from "../components/StatsCard";
import WeightList from "../components/WeightList";
import WeightChart from "../components/WeightChart";
import AddWeightForm from "../components/AddWeightForm";
import AveragesCard from "../components/AveragesCard";

async function fetchWeights() {
  const res = await fetch("http://localhost:3000/api/weights", {
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + localStorage.getItem("token"),
    },
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Erreur lors de la récupération des pesées");
  }
  return data;
}



function Dashboard() {
  const [weights, setWeights] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await fetchWeights();
        setWeights(res.data || []);
        setStats(res.stats || null);
      } catch (err) {
        setError(err.message);
      }
    })();
  }, []);

  async function refreshWeights() {
    const res = await fetchWeights();
    setWeights(res.data || []);
    setStats(res.stats || null);
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  if (!stats) {
    return (
      <div className="dashboard">
        <h2>Mon dashboard</h2>

        <p style={{ color: "white", marginBottom: "20px" }}>
          Aucune pesée enregistrée pour le moment.
        </p>
        <button
          className="add-weight-btn"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          {showAddForm ? "Fermer" : "Ajouter une pesée"}
        </button>

        {showAddForm && (
          <AddWeightForm
            onSuccess={() => {
              setShowAddForm(false);
              refreshWeights();
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2 className="dashboard-title">Mon suivi</h2>
          <button
            className="add-weight-btn"
            onClick={() => setShowAddForm(!showAddForm)}>
            {showAddForm ? "Fermer" : "Ajouter une pesée"}
          </button>
          
          
          {/* Formulaire d'ajout de pesée */}
          {showAddForm && (
            <AddWeightForm
              onSuccess={() => {
                setShowAddForm(false);
                refreshWeights();
              }}
            />
          )}
        </div>

      <div className="dashboard-top">
        <LastWeightCard
          lastWeight={stats.lastWeight}
          lastDate={stats.lastDate}
          days={stats.daysSinceLastMeasure}
        />

        <StatsCard
          min={stats.minWeight}
          max={stats.maxWeight}
          imc={stats.imc}
          days={stats.daysSinceLastMeasure}
        />

        <AveragesCard
          averageAll={stats.averageAll}
          averageOnWeek={stats.averageOnWeek}
          averageOnMonth={stats.averageOnMonth}
        />
      </div>
      <div className="dashboard-down">
        <WeightChart weights={weights} />
        <WeightList weights={weights} />
      </div>
    </div>
  );
}
export default Dashboard;