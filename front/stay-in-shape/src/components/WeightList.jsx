
 function WeightList({ weights }) {
    if (!weights || weights.length === 0) {
        return (
            <div className="card">
            <p>Aucune pesée enregistrée.</p>
            </div>
        );
    }

  return (
    <div className="card">
      <h3>Historique des pesées</h3>
      <ul className="weight-list">
        {weights.map((w) => (
          <li key={w.id}>
            <span>{w.date}</span>
            <span>{w.weight} kg</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default WeightList;