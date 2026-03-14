function saveJournal(){

let text = document.getElementById("journalText").value;

/* get old journals */
let journals = JSON.parse(localStorage.getItem("journals")) || [];

/* add new journal */
journals.push(text);

/* save again */
localStorage.setItem("journals", JSON.stringify(journals));

document.getElementById("savedMessage").innerText =
"✅ Journal saved successfully";

}

function loadJournal(){

let journals = JSON.parse(localStorage.getItem("journals")) || [];

/* show latest journal */
if(journals.length > 0){
document.getElementById("journalText").value = journals[journals.length - 1];
}

}

function clearJournal(){

localStorage.removeItem("journals");

document.getElementById("journalText").value = "";

document.getElementById("savedMessage").innerText =
"Journal cleared";

}