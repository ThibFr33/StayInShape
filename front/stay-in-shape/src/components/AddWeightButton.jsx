import { Link } from "react-router-dom";

//bouton ajout de pesée
function AddWeightButton() {
  return (
    <button 
        className="add-weight-btn" 
        onClick={() => setShowAddForm(!showAddForm)}
        >
        {showAddForm ? "Fermer" : "Ajouter une pesée"}
    </button>

  );
}
export default AddWeightButton;