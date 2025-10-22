const imgSlider = ["IMG/home-slide-1.jpg", "IMG/home-slide-2.jpg", "IMG/home-slide-3.jpg", "IMG/home-slide-4.jpg", "IMG/home-slide-5.jpg", "IMG/home-slide-6.jpg"];

let index = 0;

setInterval(() => {
    index = (index + 1) % imgSlider.length;
    document.getElementById("slider").src = imgSlider[index];
}, 3000);
