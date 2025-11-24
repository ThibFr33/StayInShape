function StatsCard({ min, max, imc }) {
  return (
    <div className="card">
      <h3>Chiffres clés</h3>
      <p>Min : {min} kg</p>
      <p>Max : {max} kg</p>
      <p>IMC : {imc}</p>
      
    </div>
  );
}
export default StatsCard;
