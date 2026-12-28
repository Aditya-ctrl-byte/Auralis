console.log("Welcome to Auralis");

let songIndex = 0;
let audioElement = new Audio("1.mp3");
let masterPlay = document.getElementById("masterPlay");
let myProgressBar = document.getElementById("myProgressBar");
let Play = document.getElementById("Play");
let masterSongName = document.getElementById("masterSongName");
let currentTimeText = document.getElementById("currentTimeText");
let durationTimeText = document.getElementById("durationTimeText");
let songitems = Array.from(document.getElementsByClassName("songitem"));

let songs = [
    {songName: "Thaat (STUDIO VERSION) | BABBAR", filepath: "1.mp3", coverPath: "1.jpg"},
    {songName: "Deewane-(Official Video ) Navaan Sandhu", filepath: "2.mp3", coverPath: "2.jpg"},
    {songName: "Perfect-Ed Sheeran ", filepath: "3.mp3", coverPath: "3.jpg"},
    {songName: "For a Reason (Official Video) Karan Aujla", filepath: "4.mp3", coverPath: "4.jpg"},
    {songName: "Mi Amor- SHARN | MEET ", filepath: "5.mp3", coverPath: "5.jpg"},
    {songName: "Midnight Call (Official Video) - Harkirat Sangha", filepath: "6.mp3", coverPath: "6.jpg"},
    {songName: "Noormahal-Chani Nattan, Inderpal Moga ", filepath: "7.mp3", coverPath: "7.jpg"},
    {songName: "Paisa-(Official Music Video) Duryodhan Rana", filepath: "8.mp3", coverPath: "8.jpg"},
    {songName: "Safar (Official Video) Juss x MixSingh", filepath: "9.mp3", coverPath: "9.jpg"}
];

const formatTime = (seconds) => {
    if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
};

const updateBottomTime = () => {
    if (currentTimeText) {
        currentTimeText.innerText = formatTime(audioElement.currentTime);
    }
    if (durationTimeText) {
        durationTimeText.innerText = formatTime(audioElement.duration);
    }
};

songitems.forEach((element, i) => {
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;

    const timestampEl = element.getElementsByClassName("timestamp")[0];
    if (timestampEl && songs[i]) {
        const icon = timestampEl.querySelector(".songItemPlay");
        const probe = new Audio(songs[i].filepath);
        probe.preload = "metadata";
        probe.addEventListener("loadedmetadata", () => {
            const label = formatTime(probe.duration);
            if (icon) {
                timestampEl.firstChild.nodeValue = `${label} `;
            } else {
                timestampEl.innerText = label;
            }
        });
    }
});

const makeAllPlays = () => {
    Array.from(document.getElementsByClassName("songItemPlay")).forEach((element) => {
        element.classList.remove("fa-pause-circle");
        element.classList.add("fa-play-circle");
    });
};

const syncUI = (isPlaying) => {
    makeAllPlays();
    const currentIcon = document.getElementById(String(songIndex));
    if (isPlaying) {
        masterPlay.classList.remove("fa-play-circle");
        masterPlay.classList.add("fa-pause-circle");
        if (currentIcon) {
            currentIcon.classList.remove("fa-play-circle");
            currentIcon.classList.add("fa-pause-circle");
        }
        if (Play) Play.style.opacity = 1;
    } else {
        masterPlay.classList.remove("fa-pause-circle");
        masterPlay.classList.add("fa-play-circle");
        if (Play) Play.style.opacity = 0;
    }
};

const loadAndPlay = (index) => {
    songIndex = index;
    audioElement.src = `${songIndex + 1}.mp3`;
    if (masterSongName) masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    myProgressBar.value = 0;
    updateBottomTime();
    audioElement.play().catch(() => {});
    syncUI(true);
};

masterPlay.addEventListener("click", () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play().catch(() => {});
        syncUI(true);
    } else {
        audioElement.pause();
        syncUI(false);
    }
});

audioElement.addEventListener("loadedmetadata", () => {
    updateBottomTime();
});

audioElement.addEventListener("timeupdate", () => {
    if (audioElement.duration) {
        myProgressBar.value = parseInt((audioElement.currentTime / audioElement.duration) * 100, 10);
    }
    updateBottomTime();
});

myProgressBar.addEventListener("change", () => {
    if (audioElement.duration) {
        audioElement.currentTime = (myProgressBar.value * audioElement.duration) / 100;
        updateBottomTime();
    }
});

Array.from(document.getElementsByClassName("songItemPlay")).forEach((element) => {
    element.addEventListener("click", (e) => {
        const icon = e.currentTarget;
        const clickedIndex = parseInt(icon.id, 10);
        if (Number.isNaN(clickedIndex)) return;

        if (songIndex === clickedIndex && !audioElement.paused) {
            audioElement.pause();
            syncUI(false);
            return;
        }
        loadAndPlay(clickedIndex);
    });
});

document.getElementById("next").addEventListener("click", () => {
    const nextIndex = songIndex >= songs.length - 1 ? 0 : songIndex + 1;
    loadAndPlay(nextIndex);
});

document.getElementById("previous").addEventListener("click", () => {
    const prevIndex = songIndex <= 0 ? songs.length - 1 : songIndex - 1;
    loadAndPlay(prevIndex);
});