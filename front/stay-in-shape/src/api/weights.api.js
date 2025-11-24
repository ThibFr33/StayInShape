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