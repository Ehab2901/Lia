function openLetter() {
    const letter = document.getElementById("letter");

    letter.style.display = "block";

    setTimeout(() => {
        letter.classList.add("show");
    }, 50);
}