import { useState } from "react";

function AddWeightForm({ onSuccess }) {
  const [weight, setWeight] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:3000/api/weights", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
        body: JSON.stringify({
          weight,
          date,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Erreur lors de l'ajout");
        return;
      }

      onSuccess(); // referme le form + recharge les weights

    } catch {
      setError("Erreur serveur");
    }
  }

  return (
    <div className="card">
      <form className="add-weight-form" onSubmit={handleSubmit}>
        <h3>Ajoute ton poids</h3>
        <input
          type="number"
          step="0.1"
          placeholder="Poids (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button type="submit" className="submit-weight">Valider</button>

        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
  );
}
export default AddWeightForm