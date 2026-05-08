// ======================================
// WELCOME TYPING EFFECT
// ======================================

window.onload = function () {

    const text = "Selamat datang di website saya!";
    const typingText = document.getElementById("typingText");
    const welcomeBox = document.getElementById("welcomeBox");

    if(typingText){

        let index = 0;

        function typeEffect() {

            if (index < text.length) {

                typingText.innerHTML += text.charAt(index);

                index++;

                setTimeout(typeEffect, 70);
            }
        }

        typeEffect();
    }

    if(welcomeBox){

        setTimeout(() => {

            welcomeBox.style.opacity = "0";
            welcomeBox.style.transform = "translateY(-10px)";

            setTimeout(() => {

                welcomeBox.style.display = "none";

            }, 500);

        }, 5000);
    }
};


// ======================================
// CONTACT VALIDATION
// ======================================

function kirimPesan(event){

    event.preventDefault();

    let nama = document.getElementById("nama").value;
    let email = document.getElementById("email").value;
    let pesan = document.getElementById("pesan").value;

    if(
        nama === "" ||
        email === "" ||
        pesan === ""
    ){

        alert("Semua field harus diisi!");
        return;
    }

    let notif = document.getElementById("notif");

    if(notif){

        notif.style.display = "block";

        setTimeout(() => {

            notif.style.display = "none";

        }, 2000);
    }
}


// ======================================
// GALLERY SLIDESHOW
// ======================================

const images = [
    "foto/foto1.jpeg",
    "foto/foto2.jpeg",
    "foto/foto3.jpeg",
    "foto/foto4.jpeg",
    "foto/foto5.jpeg",
    "foto/foto6.jpeg",
    "foto/foto7.jpeg",
    "foto/foto8.jpeg"
];

let currentSlide = 0;
let slideInterval;


// SHOW SINGLE IMAGE
function showImage(img){

    const popup = document.getElementById("popup");
    const popupImg = document.getElementById("popupImg");

    popup.style.display = "flex";
    popupImg.src = img.src;

    clearInterval(slideInterval);
}


// START SLIDESHOW
function toggleAutoScroll(){

    const popup = document.getElementById("popup");
    const popupImg = document.getElementById("popupImg");

    popup.style.display = "flex";

    currentSlide = 0;

    popupImg.src = images[currentSlide];

    clearInterval(slideInterval);

    slideInterval = setInterval(() => {

        currentSlide++;

        if(currentSlide >= images.length){
            currentSlide = 0;
        }

        popupImg.src = images[currentSlide];

    }, 2000);
}


// CLOSE POPUP
function closePopup(){

    const popup = document.getElementById("popup");

    popup.style.display = "none";

    clearInterval(slideInterval);
}


// CLOSE IF CLICK BACKGROUND
document.addEventListener("click", function(e){

    if(e.target.id === "popup"){

        closePopup();
    }
});