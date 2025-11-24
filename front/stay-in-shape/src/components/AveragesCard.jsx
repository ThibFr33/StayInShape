function AveragesCard({ averageAll, averageOnWeek, averageOnMonth }) {
  return (
    <div className="card">
      <h3>Moyennes</h3>

      <p>
        <strong>Moyenne semaine :</strong>{" "}
        {averageOnWeek !== null ? `${averageOnWeek.toFixed(1)} kg` : "—"}
      </p>

      <p>
        <strong>Moyenne mois :</strong>{" "}
        {averageOnMonth !== null ? `${averageOnMonth.toFixed(1)} kg` : "—"}
      </p>

      <p>
        <strong>Moyenne totale :</strong>{" "}
        {averageAll !== null ? `${averageAll.toFixed(1)} kg` : "—"}
      </p>
    </div>
  );
}

export default AveragesCard;
