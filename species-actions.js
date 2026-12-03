// Añade controles de borrado sin alterar la edición y la presentación existentes.
const renderSpeciesOriginal = renderSpecies;
renderSpecies = function(){
  renderSpeciesOriginal();
  const items = $("#speciesList").children;
  db.species.forEach((species, index) => {
    const item = items[index];
    if(!item) return;

    const inRow = () => db.rows.some(row => row.speciesId === species.id) ||
      db.trees.some(tree => tree.speciesId === species.id);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn danger-outline";
    button.textContent = "Eliminar";
    button.dataset.deleteSpecies = species.id;
    button.setAttribute("aria-label", `Eliminar especie ${species.name}`);
    button.disabled = inRow();
    if(button.disabled) button.title = "No se puede eliminar: esta especie está asignada a una hilera o a sus árboles.";
    item.appendChild(button);
  });
};

// Repinta la lista inicial para que también muestre las acciones añadidas.
renderSpecies();

document.addEventListener("click", event => {
  const button = event.target.closest("button[data-delete-species]");
  if(!button) return;

  const species = db.species.find(item => item.id === button.dataset.deleteSpecies);
  if(!species) return;

  const inRow = db.rows.some(row => row.speciesId === species.id) ||
    db.trees.some(tree => tree.speciesId === species.id);
  if(inRow){
    toast("No se puede eliminar: esta especie está asignada a una hilera o a sus árboles.");
    render();
    return;
  }

  if(!confirm(`¿Eliminar la especie «${species.name}»? Esta acción no se puede deshacer.`)) return;

  db.species = db.species.filter(item => item.id !== species.id);
  save();
  render();
  toast("Especie eliminada");
});
