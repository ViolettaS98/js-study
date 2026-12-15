const bugID = "BUG-01";
const title = "Button Pay doesn't work";
const severity = "critical";
const isBlocker = (severity === "critical");
let steps = 4;
const totalMinutes = 25 * steps;
//const totalMinutes = 75;
const hours = Math.floor(totalMinutes / 60);
const minutes = totalMinutes % 60;
let timeText;
if (hours === 0) {
    timeText = `${minutes} min`;
} else if(minutes === 0){ 
    timeText = `${hours} h`;
} else {
    timeText = `${hours} h ${minutes} min`;
}
console.log(
    `Bug: ${bugID}
Title: ${title}
Severity: ${severity}
Blocker: ${isBlocker}
Steps: ${steps}
Fix estimate: ${timeText}`);
