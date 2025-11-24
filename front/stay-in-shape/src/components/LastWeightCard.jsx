

function LastWeightCard({ lastWeight, lastDate, days }) {
  return (
    <div className="card">
      <h3>Dernière pesée</h3>
      <p style={{ fontSize: "24px", fontWeight: "bold" }}>
        {lastWeight} kg
      </p>
      <p>Le {lastDate}</p>
      <p>il y a {days} jours</p>
    </div>
  );
}
export default LastWeightCard;