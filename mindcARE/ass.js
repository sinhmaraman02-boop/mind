function calculateScore(){

let score = 0;

for(let i=1;i<=10;i++){

let q = document.querySelector(`input[name="q${i}"]:checked`);

if(q){
score += parseInt(q.value);
}

}

let result = document.getElementById("result");

if(score <=15){

result.innerHTML = `
🟢 <b>Low Stress Level</b><br>
Your responses suggest that your mental health is relatively stable.
Keep maintaining a healthy routine, meditation, and positive habits.
`;

}

else if(score <=25){

result.innerHTML = `
🟡 <b>Moderate Stress Level</b><br>
You may be experiencing some stress or anxiety.
Consider using meditation, breathing exercises, and journaling.
`;

}

else{

result.innerHTML = `
🔴 <b>High Stress Level</b><br>
Your responses indicate significant stress or emotional difficulty.
It may help to talk to a mental health professional or contact a support helpline.
`;

}

}