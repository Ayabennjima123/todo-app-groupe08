console.log("to-do app initialisée.");
function ajoutertache(){
    const input =document.getElementById("taskinput");
    const text =input.ariaValueMax.trim();
    if (texte!==""){
        const li =document.createElement("li");
        li.textContent =texte;
        document.getElementById("tasklist").appendChild(li);
        input.value ="";

    }
}
//ajout d'un ecouteur d'evenement sur le bouton
const boutonajout = document.getElementById("addtaskbtn");
boutonajout.addEventListener("click",ajoutertache);
function  activersuppressiontache(){
    const liste =document.getElementById("tasklist");
    liste.addEventListener("click",function(event){
        const elementClique =event.target;
        if (elementClique.tagName === "li"){
            elementClique.removeEventListener();
        }
    });
}