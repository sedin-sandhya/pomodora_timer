export default function createUI() {
    const timer1 = document.getElementById("timer");
    const mode1 = document.getElementById("mode");

    function updateTime(time) {
        timer1.textContent = time;
    }

    function updateMode(mode) {
        if(mode === 'work') {
            mode1.textContent = "Work Time";
            mode1.style.color = "red";
        } else {
            mode1.textContent = "Break Time";
            mode1.style.color = "blue";
        }
    }

    return {
        updateTime,
        updateMode
    };
}