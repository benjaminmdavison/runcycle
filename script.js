//hardcode weekly runs:
const weeklyRuns = [
    {day: "Monday", type: "easy", miles: 3},
    {day: "Wednesday", type: "threshold", miles: 2},
    {day: "Thursday", type: "recovery", miles: 3},
    {day: "Saturday", type: "easy", miles: 4}
];

//Display list items
const list = document.getElementById("runs");
for (const run of weeklyRuns){
    const item = document.createElement("li");
    item.textContent = `${run.day}: ${run.type} run, ${run.miles} miles`;
    list.appendChild(item);
}