const screens = document.querySelectorAll(".screen");

function show(id) {
    screens.forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

function startGame() {
    show("scene");
    playScene(
        "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/yallo.png",
        scene2
    );
}

function playScene(image, next) {
    const img = document.getElementById("mainImage");
    const video = document.getElementById("fareedVideo");
    const sound = document.getElementById("sound");

    img.src = image;
    video.src = "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/fareed%201%20sec.mp4";
    sound.src = "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/yellow.mp3";

    video.play();
    sound.play();

    sound.onended = () => {
        video.pause();
        setTimeout(next, 4000);
    };
}

function scene2() {
    playScene(
        "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/sun%20yallo.png",
        scene3
    );
}

function scene3() {
    playScene(
        "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/lemon%20yallo.png",
        showChoice
    );
}

function showChoice() {
    show("choice");

    document.getElementById("rightChoice").src =
        "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/sun%20yallo.png";

    document.getElementById("wrongChoice").src =
        "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/red.png";

    const video = document.getElementById("fareedChoice");
    const sound = document.getElementById("choiceSound");

    video.src = "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/fareed%201%20sec.mp4";
    sound.src = "https://raw.githubusercontent.com/rubyahmadgh-creator/filecolor-/main/yellow.mp3";

    video.play();
    sound.play();

    sound.onended = () => video.pause();

    document.getElementById("rightChoice").onclick = () => show("end");

    document.getElementById("wrongChoice").onclick = () => {
        document.body.classList.add("shake");
        setTimeout(() => document.body.classList.remove("shake"), 400);
    };
}

function exitGame() {
    location.reload();
}
