
const videoPart1 = [
    { src: "videos/clip01.mp4", caption: "New Day" },
    { src: "videos/clip02.mp4", caption: "Regular Routine" },
    { src: "videos/clip03.mp4", caption: "Where Am I Going?" },
    { src: "videos/clip04.mp4", caption: "Arrived" }
];


const videoPart2 = [
    { src: "videos/clip05.mp4", caption: "Unexpected" },
    { src: "videos/clip06.mp4", caption: "What Just Happened?" },
    { src: "videos/clip07.mp4", caption: "Average Moment" },
    { src: "videos/clip08.mp4", caption: "Why Not?" }
];


const videoPart3 = [
    { src: "videos/clip09.mp4", caption: "Time to Go" },
    { src: "videos/clip10.mp4", caption: "Another Day Over" },
    { src: "videos/clip11.mp4", caption: "Nighttime Routine" },
    { src: "videos/clip12.mp4", caption: "Music" }
];


const titleOverlay = document.getElementById("titleOverlay");
const player = document.getElementById("player");
const titleText = document.getElementById("titleText");
const replayBtn = document.getElementById("replayBtn");
const bgMusic = document.getElementById("bgMusic");

function picker(array) {
    const randomIndex = Math.floor(Math.random() * array.length);
    return array[randomIndex];
}

const musicTracks = [
"sounds/DITL.mp3",
"sounds/DITL.mp3",
"sounds/DITL.mp3"
];


let playlist = [];
let currentIndex = 0;

titleOverlay.addEventListener("click", buildVideo);
replayBtn.addEventListener("click", buildVideo);
function buildVideo() {
    titleOverlay.style.display = "none";
    player.classList.add("fullscreen");
replayBtn.style.display = "none";
	if (bgMusic) {
bgMusic.src = picker(musicTracks); // random music pick
bgMusic.currentTime = 0;
bgMusic.volume = 1;
bgMusic.play().catch(err => {
console.warn("Music play interrupted:", err);
});
}
	
    playlist = [
        picker(videoPart1),
        picker(videoPart2),
        picker(videoPart3)
    ];

    currentIndex = 0;
    playCurrent();
}

function playCurrent() {
    const current = playlist[currentIndex];

    // Display the caption
    titleText.textContent = current.caption;
    titleText.style.display = "block";

    // Load and play the video
    player.src = current.src;
    player.load();

    player.play().catch(err => {
        console.warn("Video playback error:", err);
    });
}

function fadeOutMusic() {
if (!bgMusic) return;
const fadeDuration = 3000; // total fade time in ms
const steps = 30; // number of volume steps
const stepTime = fadeDuration / steps;
const volumeStep = bgMusic.volume / steps;
const fadeInterval = setInterval(() => {
// Reduce volume but never go below 0
bgMusic.volume = Math.max(0, bgMusic.volume - volumeStep);
if (bgMusic.volume <= 0.01) {
bgMusic.volume = 0;
bgMusic.pause();
clearInterval(fadeInterval);
}
}, stepTime);
}



player.addEventListener("ended", () => {
    currentIndex++;

    if (currentIndex < playlist.length) {
        playCurrent();
    } else {
        console.log("All three parts finished.");

        titleText.style.display = "none";
        replayBtn.style.display = "block";

        fadeOutMusic();
    }
});