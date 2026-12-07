const images = ["1.jpeg", "2.jpeg", "3.jpeg"];
const targetImage = document.querySelector(".profile-image img");
let i = 1;

targetImage.addEventListener("click", () => {

    targetImage.style.opacity = "0";

    setTimeout(() => {

        if (i === images.length) {
            i = 0;
        }

        targetImage.src = "images/" + images[i];
        i++;

        targetImage.style.opacity = "1";

    }, 500);

});
