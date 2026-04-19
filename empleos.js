const jobs = document.querySelector('section#jobs');
const form = jobs.querySelector('header > search form');
const formMenu = form.querySelector('menu');
const jobsList = jobs.querySelector('footer > ul');
const searchInput = form.querySelector('.searchInputContainer input');

async function getJobs() {
    const res = await fetch('./data.json');
    return res.json();
}

async function setupJobsList() {
    const jobsData = await getJobs();

    jobsData.forEach((job, index) => {
        const item = document.createElement('li');

        const article = document.createElement('article');
        article.dataset.tecnologia = job.data.tecnologia;
        article.dataset.modalidad = job.data.modalidad;
        article.dataset.nivel = job.data.nivel;

        const title = document.createElement('h3');
        title.textContent = job.titulo;

        const small = document.createElement('small');
        small.textContent = `${job.empresa} | ${job.ubicacion} `

        const description = document.createElement('p');
        description.textContent = job.descripcion;

        const button = document.createElement('button');
        button.textContent = 'Aplicar';

        article.appendChild(title);
        article.appendChild(small);
        article.appendChild(description);
        article.appendChild(button);

        item.appendChild(article);
        jobsList.append(item);
    })
}

function handleSearchInput() {
    const searchValue = searchInput.value.toLowerCase();

    const jobsItems = jobsList.querySelectorAll('li');
    jobsItems.forEach(item => {
        const title = item.querySelector('article h3').textContent.toLowerCase();
        const isHidden = searchValue === '' || title.includes(searchValue);

        item.classList.toggle('hidden', isHidden === false);
    })
}

function filterSelect(event) {
    const { value, name } = event.target;
    const jobsItems = jobsList.querySelectorAll('li');

    jobsItems.forEach(item => {
        const elementDataValues = item.querySelector('article').getAttribute(`data-${name}`).split(',');
        const isFiltered = elementDataValues.includes(value);
        const isHidden = value === '' || isFiltered;

        item.classList.toggle('hidden', isHidden === false);
    })
}

function handleApplyButton(event) {
    const element = event.target;
    const elementName = element.tagName.toLowerCase();

    if (elementName === 'button') {
        element.classList.add('applied');
        element.textContent = "Aplicado";
        element.disabled = true;
    }
}


searchInput.addEventListener('input', handleSearchInput)

formMenu.addEventListener('change', filterSelect)

jobsList.addEventListener('click', handleApplyButton)

document.addEventListener('DOMContentLoaded', () => {
    setupJobsList();
})