import { projects } from './projects.js';

const projectsContainer = document.getElementById('projects-container');
const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalGallery = document.getElementById('modalGallery');
const modalStack = document.getElementById('modalStack');
const closeModalButton = document.getElementById('closeModal');


function openModal(project) {

    modalTitle.textContent = project.title;

    modalDesc.textContent = project.description;

    modalImage.src = project.images[0];
    modalImage.alt = project.title;

    modalStack.innerHTML = project.technologies
        .map(technology => `<span>${technology}</span>`)
        .join('');

    modalGallery.innerHTML = '';

    project.images.forEach((image, index) => {

        const button = document.createElement('button');

        button.classList.add('gallery-thumb');

        button.innerHTML = `
            <img
                src="${image}"
                alt="${project.title} - imagem ${index + 1}"
                loading="lazy">
        `;

        if (index === 0) {
            button.classList.add('active');
        }

        button.addEventListener('click', () => {

            modalGallery
                .querySelectorAll('.gallery-thumb')
                .forEach(thumb => {
                    thumb.classList.remove('active');
                });

            button.classList.add('active');

            changeModalImage(image);
        });

        modalGallery.appendChild(button);
    });

    modal.classList.add('open');
}


function changeModalImage(image) {
    modalImage.src = image;
}


function closeModal() {
    modal.classList.remove('open');
}


closeModalButton.addEventListener('click', closeModal);


projects.forEach(project => {

    const article = document.createElement('article');

    article.classList.add('project');

    article.innerHTML = `
        <div class="project-img">
            <img
                src="${project.images[0]}"
                alt="${project.title}"
                loading="lazy">
        </div>

        <div class="project-body">

            <span class="tag">
                ${project.status}
            </span>

            <h3>
                ${project.title}
            </h3>

            <p>
                ${project.description}
            </p>

            <div class="stack">
                ${project.technologies
                    .map(technology => `<span>${technology}</span>`)
                    .join('')}
            </div>

        </div>
    `;

    article.addEventListener('click', () => {
        openModal(project);
    });

    projectsContainer.appendChild(article);
});

const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});