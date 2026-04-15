export default class Timer {
    #timeRemaining;
    #intervalId;
    #mode;
    #TickMode;
    #SwitchMode;
    constructor(workTime = 1*60, breakTime = 1*60, TickMode , SwitchMode) {
        this.workTime = workTime;
        this.breakTime = breakTime;
        this.#timeRemaining = this.workTime;
        this.#mode = 'work';
        this.#TickMode = TickMode;
        this.#SwitchMode = SwitchMode;
    }

    start() {
        if(this.#intervalId) return; 
        this.#intervalId = setInterval(() => {
            this.#timeRemaining--;
            this.#TickMode(this.getTime());
            if(this.#timeRemaining <= 0) {
                this.#switch();
            }
        }, 1000);
    }

    pause() {
        clearInterval(this.#intervalId);
        this.#intervalId = null;
    }

    reset() {
        this.pause();
        this.#mode = 'work';
        this.#timeRemaining = this.workTime;
        this.#TickMode(this.getTime());
        this.#SwitchMode(this.#mode);
    }

    #switch() {
        if(this.#mode === 'work') {
            this.#mode = 'break';
            this.#timeRemaining = this.breakTime;
        } else {
            this.#mode = 'work';
            this.#timeRemaining = this.workTime;
        }
        this.#SwitchMode(this.#mode);
    }

    getTime() {
        const minutes = String(Math.floor(this.#timeRemaining / 60)).padStart(2, '0');
        const seconds = String(this.#timeRemaining % 60).padStart(2, '0');
        return `${minutes}:${seconds}`;
    }
}   

