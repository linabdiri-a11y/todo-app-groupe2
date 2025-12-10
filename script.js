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
function activerSuppressionTache(){
    const liste=document.getElementById("taskList");
    liste.addEventListener("click", function (event) {
        const elementClique=event.target;
        if(elementClique.tagName === "LI") {
            elementClique.removeEventListener();
        }
    });
}
const boutonAjout=document.getElementById("addTaskBtn");
boutonAjout.addEventListener("click", ajouterTache);