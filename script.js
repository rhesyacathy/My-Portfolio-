const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalImages = document.getElementById("modalImages");
const closeBtn = document.querySelector(".close");
const backBtn = document.querySelector(".back-btn");

const projects = {
    backend: {
        title: "Backend Development",
        description: "Membangun API, autentikasi login, dan database menggunakan Node.js & MySQL.",
        images: ["images/backend 1.png","images/backend 2.png","images/backend 3.png","image/backend 4.png"]
    },
    design: {
        title: "Pembuatan 2D",
        description: "Membuat asset game 2D, animasi.",
        images: ["images/2d 1.png","images/2d 2.png","images/2d 3.png","image/2d 4.png"]

    },
    uiux: {
        title: "UI/UX Design",
        description: "Mendesain tampilan aplikasi menggunakan Figma dengan style modern minimalis.",
        images: ["images/ui ux 1.png","images/ui ux 2.png"]
    }
};

document.querySelectorAll(".open-modal").forEach(button => {
    button.addEventListener("click", () => {
        const project = projects[button.dataset.project];
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        modalImages.innerHTML = "";
        project.images.forEach(src => {
            const img = document.createElement("img");
            img.src = src;
            img.classList.add("modal-img");
            modalImages.appendChild(img);
        });
        modal.style.display = "block";
    });
});

closeBtn.onclick = () => modal.style.display = "none";
backBtn.onclick = () => modal.style.display = "none";
window.onclick = e => { if(e.target == modal) modal.style.display = "none"; }