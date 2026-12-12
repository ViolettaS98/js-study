const bugID = "BUG-01";
const title = "Button Pay doesn't work";
const severity = "critical";
const isBlocker = (severity === "critical");
let steps = 4;
const totalMinutes = 25 * steps;
const hours = Math.floor(totalMinutes / 60);
const minutes = totalMinutes % 60;
console.log(
`Баг: ${bugID}
Заголовок: ${title}
Severity: ${severity}
Blocker: ${isBlocker}
Шагов: ${steps}
Оценка фикса: ${hours} час и ${minutes} минут`);



