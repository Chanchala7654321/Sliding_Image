


let imgs = [
    "https://static.vecteezy.com/system/resources/previews/005/734/824/non_2x/programming-code-icon-3d-low-polygonal-abstract-programming-code-symbol-in-hand-coding-or-hacker-background-development-and-software-concept-illustration-vector.jpg",
    "https://static.vecteezy.com/system/resources/previews/005/538/999/non_2x/programming-code-coding-or-hacker-concept-with-magnifier-in-wireframe-hand-and-icons-magnifying-glass-and-programming-code-infographic-future-cyber-technology-illustration-vector.jpg",
    "https://static.vecteezy.com/system/resources/previews/016/219/342/non_2x/computer-programming-script-vector.jpg",
    "https://static.vecteezy.com/system/resources/previews/015/952/340/non_2x/web-development-programming-and-code-testing-ui-concept-with-laptop-displaying-futuristic-code-vector.jpg",
    "https://static.vecteezy.com/system/resources/previews/008/095/064/non_2x/low-code-platform-low-code-development-technology-concept-lcdp-easy-coding-hexagonal-grid-sphere-in-wireframe-hand-on-blue-background-illustration-vector.jpg",
    "https://static.vecteezy.com/system/resources/previews/010/376/649/non_2x/api-application-programming-interface-in-the-shape-of-sphere-with-hexagon-pattern-in-wireframe-hand-software-development-tool-information-technology-and-business-concept-illustration-vector.jpg",
    "https://static.vecteezy.com/system/resources/previews/010/376/640/non_2x/copyright-patents-and-intellectual-property-protection-law-and-rights-protect-business-ideas-and-headhunter-concept-with-magnifier-in-wireframe-hand-and-icons-illustration-vector.jpg"
];

let slidingImage = document.querySelector(".sliding-image");
slidingImage.src = imgs[0];

let btnPreviours = document.getElementById("btnPrevious");
let btnNext = document.getElementById("btnNext");

let dots = document.getElementById("dots");



let currentImg = 0;

btnNext.addEventListener("click", function () {
    currentImg++;
    if (currentImg >= imgs.length) {
        currentImg = 0;
    }

    slidingImage.src = imgs[currentImg];

});


btnPreviours.addEventListener("click", function () {
    currentImg--;
    if (currentImg < 0) {
        currentImg = imgs.length - 1;
    }

    slidingImage.src = imgs[currentImg];
});






