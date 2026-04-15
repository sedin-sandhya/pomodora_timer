import Timer from "./Timer.js";
import createUI from "./UI.js";
const ui = createUI();
const timer = new Timer(1*60, 1*60, ui.updateTime, ui.updateMode);

ui.updateTime("01:00");
ui.updateMode("work");

document.getElementById("start").addEventListener("click", () => {
    timer.start()
});
document.getElementById("pause").addEventListener("click", () => {
    timer.pause()
});
document.getElementById("reset").addEventListener("click", () => {
    timer.reset()
});