import { projects } from './projects.js';

const projectsContainer = document.getElementById('projects-container');

const modal = document.getElementById('modal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalTagline = document.getElementById('modalTagline');
const modalMeta = document.getElementById('modalMeta');
const modalGallery = document.getElementById('modalGallery');
const modalBlocks = document.getElementById('modalBlocks');
const modalStack = document.getElementById('modalStack');
const modalLinks = document.getElementById('modalLinks');
const closeModalButton = document.getElementById('closeModal');

const LINK_LABELS = {
    repo: 'Ver codigo',
    demo: 'Ver demonstracao',
    store: 'Baixar na Play Store'
};

let lastFocused = null;


/* ---------------------------------------------------------- helpers */

function createTag(text) {
    const span = document.createElement('span');
    span.textContent = text;
    return span;
}

function fillStack(container, technologies) {
    container.replaceChildren();

    if (!technologies || technologies.length === 0) {
        container.hidden = true;
        return;
    }

    container.hidden = false;
    technologies.forEach(technology => {
        container.appendChild(createTag(technology));
    });
}

function fillLinks(container, links) {
    container.replaceChildren();

    const entries = Object.entries(links || {})
        .filter(([, url]) => Boolean(url));

    if (entries.length === 0) {
        container.hidden = true;
        return;
    }

    container.hidden = false;

    entries.forEach(([key, url]) => {
        const anchor = document.createElement('a');
        anchor.className = 'btn';
        anchor.href = url;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.textContent = LINK_LABELS[key] || 'Acessar';
        container.appendChild(anchor);
    });
}

/** Um bloco de texto do modal. Nao cria nada se o conteudo estiver vazio. */
function appendTextBlock(container, heading, text) {
    if (!text) {
        return;
    }

    const block = document.createElement('div');
    block.className = 'modal-block';

    const title = document.createElement('h4');
    title.textContent = heading;

    const paragraph = document.createElement('p');
    paragraph.textContent = text;

    block.append(title, paragraph);
    container.appendChild(block);
}

/** A lista de decisoes tecnicas. Tambem some se estiver vazia. */
function appendListBlock(container, heading, items) {
    if (!items || items.length === 0) {
        return;
    }

    const block = document.createElement('div');
    block.className = 'modal-block';

    const title = document.createElement('h4');
    title.textContent = heading;

    const list = document.createElement('ul');
    list.className = 'decision-list';

    items.forEach(item => {
        const listItem = document.createElement('li');
        listItem.textContent = item;
        list.appendChild(listItem);
    });

    block.append(title, list);
    container.appendChild(block);
}


/* ------------------------------------------------------------ modal */

function setModalImage(image) {
    modalImage.src = image;
}

function fillGallery(project) {
    modalGallery.replaceChildren();

    const images = project.images || [];

    if (images.length < 2) {
        modalGallery.hidden = true;
        return;
    }

    modalGallery.hidden = false;

    images.forEach((image, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'gallery-thumb';
        button.setAttribute('aria-label', `Imagem ${index + 1} de ${project.title}`);

        const thumb = document.createElement('img');
        thumb.src = image;
        thumb.alt = '';
        thumb.loading = 'lazy';
        button.appendChild(thumb);

        if (index === 0) {
            button.classList.add('active');
        }

        button.addEventListener('click', () => {
            modalGallery
                .querySelectorAll('.gallery-thumb')
                .forEach(other => other.classList.remove('active'));

            button.classList.add('active');
            setModalImage(image);
        });

        modalGallery.appendChild(button);
    });
}

function openModal(project) {
    lastFocused = document.activeElement;

    modalTitle.textContent = project.title;
    modalTagline.textContent = project.tagline || '';
    modalTagline.hidden = !project.tagline;

    modalMeta.textContent = [project.period, project.role]
        .filter(Boolean)
        .join(' · ');
    modalMeta.hidden = modalMeta.textContent === '';

    if (project.images && project.images.length > 0) {
        setModalImage(project.images[0]);
        modalImage.alt = project.title;
        modalImage.hidden = false;
    } else {
        modalImage.hidden = true;
    }

    fillGallery(project);

    /* O conteudo do modal e diferente do card de proposito:
       o card vende, o modal explica. */
    modalBlocks.replaceChildren();
    appendTextBlock(modalBlocks, 'O problema', project.problem);
    appendTextBlock(modalBlocks, 'O que eu construi', project.solution);
    appendListBlock(modalBlocks, 'Decisoes tecnicas', project.decisions);
    appendTextBlock(modalBlocks, 'Resultado', project.result);

    fillStack(modalStack, project.technologies);
    fillLinks(modalLinks, project.links);

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    closeModalButton.focus();
}

function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    if (lastFocused) {
        lastFocused.focus();
        lastFocused = null;
    }
}

closeModalButton.addEventListener('click', closeModal);

/* Fecha clicando no fundo, fora da caixa. */
modal.addEventListener('mousedown', event => {
    if (event.target === modal) {
        closeModal();
    }
});

/* Fecha no Esc. */
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
    }
});


/* ------------------------------------------------------------ cards */

function createCard(project) {
    const article = document.createElement('article');
    article.className = 'project';
    article.tabIndex = 0;
    article.setAttribute('role', 'button');
    article.setAttribute('aria-label', `Ver detalhes do projeto ${project.title}`);

    if (project.images && project.images.length > 0) {
        const imageWrapper = document.createElement('div');
        imageWrapper.className = 'project-img';

        const image = document.createElement('img');
        image.src = project.images[0];
        image.alt = project.title;
        image.loading = 'lazy';

        imageWrapper.appendChild(image);
        article.appendChild(imageWrapper);
    }

    const body = document.createElement('div');
    body.className = 'project-body';

    const status = document.createElement('span');
    status.className = 'tag';
    status.textContent = project.status;

    const title = document.createElement('h3');
    title.textContent = project.title;

    const tagline = document.createElement('p');
    tagline.textContent = project.tagline;

    const stack = document.createElement('div');
    stack.className = 'stack';
    fillStack(stack, project.technologies);

    const hint = document.createElement('span');
    hint.className = 'project-hint';
    hint.textContent = 'Ver detalhes';

    body.append(status, title, tagline, stack, hint);
    article.appendChild(body);

    article.addEventListener('click', () => openModal(project));

    article.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openModal(project);
        }
    });

    return article;
}

projects.forEach(project => {
    projectsContainer.appendChild(createCard(project));
});


/* ----------------------------------------------------------- reveal */

const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => observer.observe(element));