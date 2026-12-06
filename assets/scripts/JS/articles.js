"use strict"

/**
 * .featured0: Adds Bronze medal
 * .featured1: Adds Silver medal
 * .featured2: Adds Golden medal
 * .new: Adds text "new"
*/

const ARTICLE_CONTAINER = document.querySelector("main");
let i = 0;

function ArticleWebComponent({ classes = ["other"], title = "Example", link1 = "", link2 = "", image }) {
    ARTICLE_CONTAINER.append(Object.assign(document.createElement("article"), {
        classList: `article${i} proyectArticle ` + classes.join(" "),
        innerHTML: `<div class='actions'>
                        <a href='${link1}'> <h1 class='title'>${title}</h1></a>
                        ${link2 != "" ? `<a href=${link2} class='github'><img src='assets/icons/SocialMedia/github.svg'></a>` : ""}
                    </div>
                    <style>.article${i}::before {background-image: url('${image}');}</style>`
    }));
    i++;
}

ArticleWebComponent({
    classes: ["entertainment", "unfinished"],
    title: "Space Dog",
    link1: "https://nicolasblasquez.github.io/SpaceDogLegacy/",
    link2: "https://github.com/NicolasBlasquez/SpaceDogLegacy",
    image: "assets/pictures/spaceDog.png"
});

ArticleWebComponent({
    classes: ["studies", "finished", "new"],
    title: "Power supply",
    link1: "articles/psu/",
    image: "assets/pictures/psu.jpg"
});

const SEARCH_BAR = document.querySelector(".searchBar");
const ARTICLES = document.querySelectorAll(".proyectArticle");
const TEXTS = document.querySelectorAll(".title");

const FILTER_BUTTON = document.querySelector("#filters");
const FILTERS = document.querySelectorAll(".class");

function search() {

    let regex = new RegExp(`${SEARCH_BAR.value}`, "ig");
    var activatedClasses = [];

    for (let i = 0; i < ARTICLES.length; i++) {
        ARTICLES[i].style.display = "flex";
    }

    if (FILTER_BUTTON.checked) {
        FILTERS.forEach(element => {
            element.checked ? activatedClasses = [...activatedClasses, element.id] : "";
        });
    }

    for (let i = 0; i < ARTICLES.length; i++) {

        var nameSimilarity = TEXTS[i].innerHTML.match(regex);
        var classSimilarity;

        let classRexexp = new RegExp(`.*?(\\b${activatedClasses.join("\\b)(.*?\\b")}\\b).*?`, "gi");

        let match = ARTICLES[i].className.match(classRexexp);
        if (match) classSimilarity = true; else classSimilarity = false;

        if (nameSimilarity && classSimilarity) ARTICLES[i].style.display = "flex";
        else ARTICLES[i].style.display = "none";
    }

}

[...FILTERS, FILTER_BUTTON, SEARCH_BAR].forEach(interactable => {
    interactable.addEventListener("input", search);
});

FILTER_BUTTON.addEventListener("input", () => {
    FILTERS.forEach(e => { e.checked = false; });
});

// Divisor

const DIVISOR = Object.assign(document.createElement("div"), {
    classList: `articleDivisor`,
    innerHTML: `<h2>Recursos que utilizé</h2>`,
});

DIVISOR.style.gridColumn = `1 / -1`;

ARTICLE_CONTAINER.append(DIVISOR);

function ResourceWebComponent({ title = "Example", link = "", image }) {
    ARTICLE_CONTAINER.append(Object.assign(document.createElement("article"), {
        classList: `resourceArticle resource${i}`,
        innerHTML: `<div class='actions'><a href='${link}'> <h1 class='title'>${title}</h1></a></div>
                    <style>.resource${i}::before {background-image: url('${image}');}</style>`
    }));
    i++;
}

ResourceWebComponent({
    title: `Boostrap icons`,
    link: `https://icons.getbootstrap.com/`,
    image: `assets/pictures/bootstrapIcons.png`,
});

ResourceWebComponent({
    title: `Artcraft`,
    link: `https://github.com/storytold`,
    image: `assets/pictures/artcraft.png`,
});

search();