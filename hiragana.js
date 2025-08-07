document.addEventListener("DOMContentLoaded", function() {
    const characters = document.querySelectorAll(".hiragana-char");
    const detailsSection = document.getElementById("details");
    const characterTitle = document.getElementById("character-title");
    const characterImage = document.getElementById("character-image");
    const characterAudio = document.getElementById("character-audio");
    const playAudioButton = document.getElementById("play-audio");
    const closeDetailsButton = document.getElementById("close-details");

    characters.forEach(char => {
        char.addEventListener("click", function() {
            const charName = this.dataset.char;
            const imageUrl = this.dataset.image;
            const audioUrl = this.dataset.audio;

            characterTitle.textContent = charName + "の書き方";
            characterImage.src = imageUrl;
            characterAudio.src = audioUrl;
            detailsSection.classList.remove("hidden");
        });
    });

    playAudioButton.addEventListener("click", function() {
        characterAudio.play();
    });

    closeDetailsButton.addEventListener("click", function() {
        detailsSection.classList.add("hidden");
    });
});
