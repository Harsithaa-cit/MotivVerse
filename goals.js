const addGoalBtn =
document.getElementById("add-goal-btn");

const goalInput =
document.getElementById("goal-input");

const goalList =
document.getElementById("goal-list");

addGoalBtn.addEventListener("click", function(){

    const goalText = goalInput.value;

    if(goalText === ""){
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
    <input type="checkbox" class="goal-check">
    <span>${goalText}</span>
    `;

    goalList.appendChild(li);

    goalInput.value = "";

});