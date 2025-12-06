let countdownInterval;
let remainingSeconds = 0;
const timeDisplay = document.getElementById('timeDisplay');
const timeInput = document.getElementById('timeInput');
const alertSound = document.getElementById('alertSound');

function startCountdown() {
    // If already running, do nothing
    if (countdownInterval) return;

    // Get seconds from input if timer is at 0
    if (remainingSeconds === 0) {
        remainingSeconds = parseInt(timeInput.value);
    }

    // Validate input
    if (isNaN(remainingSeconds) || remainingSeconds <= 0) {
        alert("Please enter a valid number of seconds!");
        return;
    }

    // Update display
    timeDisplay.innerText = remainingSeconds;

    // Start countdown
    countdownInterval = setInterval(() => {
        remainingSeconds--;
        timeDisplay.innerText = remainingSeconds;

        // Check if time is up
        if (remainingSeconds <= 0) {
            clearInterval(countdownInterval);
            countdownInterval = null;
            timeDisplay.innerText = "Time's Up!";
            alertSound.play();
            setTimeout(() => {
                alert("⏰ Time's Up!");
            }, 100);
        }
    }, 1000);
}

function stopCountdown() {
    clearInterval(countdownInterval);
    countdownInterval = null;
}

function resetCountdown() {
    stopCountdown();
    remainingSeconds = 0;
    timeInput.value = "";
    timeDisplay.innerText = "0";
    alertSound.pause();
    alertSound.currentTime = 0;
}