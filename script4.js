const secondHand = document.querySelector('.second-hand');
const minuteHand = document.querySelector('.minute-hand');
const hourHand = document.querySelector('.hour-hand');

function clockTick() {
    const now = new Date();

    const secondsFraction = now.getSeconds() / 60;
    const minutesFraction = (now.getMinutes() + secondsFraction) / 60;
    const hoursFraction = (now.getHours() % 12 + minutesFraction) / 12;

    rotateClockHand(secondHand, secondsFraction);
    rotateClockHand(minuteHand, minutesFraction);
    rotateClockHand(hourHand, hoursFraction);
}

function rotateClockHand(element, fraction) {
    if (!element) return;
    const degrees = fraction * 360;
    element.style.setProperty('--rotate', `${degrees}deg`);
}
clockTick();
setInterval(clockTick, 1000);

const dateRing = document.querySelector('.circle1');
const weekRing = document.querySelector('.circle3');
const monthRing = document.querySelector('.circle2');

function setRings(dateObj) {

    const date = dateObj.getDate();
    const month = dateObj.getMonth() +1 ;
    const week = dateObj.getDay();

    const convertWeek = [7, 1, 2, 3, 4, 5, 6];

    const fixedWeekIndex = convertWeek[week];

    // rotation angles
    const dateAngle = date * 11.6129032258;
    const monthAngle = (month - 0) * 30;
    const weekAngle = fixedWeekIndex * 51.428;

    dateRing.style.transform = `rotate(-${dateAngle}deg)`;
    monthRing.style.transform = `rotate(-${monthAngle}deg)`;
    weekRing.style.transform = `rotate(-${weekAngle}deg)`;

    highlightValues(date, month, fixedWeekIndex);
}

function highlightValues(date, month, weekIndex) {
    document.querySelectorAll('.number').forEach(n => n.classList.remove('active'));
    document.querySelectorAll('.m').forEach(n => n.classList.remove('active'));
    document.querySelectorAll('.w').forEach(n => n.classList.remove('active'));

    document.querySelector(`.number[style*="--i:${date}"]`)?.classList.add('active');
    document.querySelector(`.m[style*="--j:${month}"]`)?.classList.add('active');
    document.querySelector(`.w[style*="--k:${weekIndex}"]`)?.classList.add('active');
}

setRings(new Date());
const dateInput = document.querySelector('.date-container input');

dateInput.addEventListener("change", () => {
    const selected = new Date(dateInput.value);
    if (!isNaN(selected)) {
        setRings(selected);
    }
});
