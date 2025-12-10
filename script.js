function ajouterTache() {
    const input=document.getEelementById("taskInput");
    const texte=input.value.trim();

    if (text !=="") {
        const li=document.createElement("li");
        li.textContent=texte;
        document.getElementById("taskList").appendChild(li);
        input.value="";
    }
}
const boutonAjout=document.getElementById("addTaskBtn");
boutonAjout.addEventListener("click", ajouterTache);