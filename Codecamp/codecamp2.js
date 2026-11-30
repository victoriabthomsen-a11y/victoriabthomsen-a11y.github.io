document.addEventListener("keydown", function(event) {

    let key = event.key.toLowerCase();

    switch(key) {

        case "a":
            play("sounds/kick.wav");
            animatePad("a");
            break;

        case "s":
            play("sounds/snare.wav");
            animatePad("s");
            break;

        case "d":
            play("sounds/hihat.wav");
            animatePad("d");
            break;

        case "f":
            play("sounds/clap.wav");
            animatePad("f");
            break;
    }
});

function animatePad(key) {

    const pad = document.getElementById(key);

    pad.classList.add("active");

    setTimeout(function() {
        pad.classList.remove("active");
    }, 200);
}

function startRecord() {

    startRecording();

    document.getElementById("status").textContent =
        "🔴 Recording...";
}

function stopRecord() {

    stopRecording();

    document.getElementById("status").textContent =
        "✅ Recording saved";
}

function playback() {

    playRecording();

    document.getElementById("status").textContent =
        "▶️ Playing recording";
}