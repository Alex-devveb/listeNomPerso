let noms = [];
const input = document.getElementById("nom");
const bouton = document.getElementById("ajouter");
const ul = document.getElementById("liste");

function afficher() {
  ul.innerHTML = "";
  noms.forEach((nom, index) => {
    const li = document.createElement("li");
    li.textContent = nom;

    const btnModiffier = document.createElement("button");
    btnModiffier.textContent = "Modiffier";
    btnModiffier.style.marginLeft = "10px";
    btnModiffier.addEventListener("click", () => {
      const modif = prompt("Modiffier le nom :", noms[index]);
      if (modif !== null && modif.trim() !== "") {
        noms[index] = modif.trim();
        afficher();
      }
    });

    const btnSupprimer = document.createElement("button");
    btnSupprimer.textContent = "Supprimer";
    btnSupprimer.style.marginLeft = "5px";
    btnSupprimer.addEventListener("click", () => {
      if (confirm("Voulez-vous supprimer !?")) {
        noms.splice(index, 1);
        afficher();
      }
    });

    li.appendChild(btnModiffier);
    li.appendChild(btnSupprimer);
    ul.appendChild(li);
  });
}

bouton.addEventListener("click", () => {
  const nom = input.value.trim();
  if (nom !== "") {
    noms.push(nom);
    input.value = "";
    afficher();
  }
});
