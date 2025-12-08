"use strict"

/**
 * .featured0: Adds Bronze medal
 * .featured1: Adds Silver medal
 * .featured2: Adds Golden medal
 * .new: Adds text "new"
*/

const ARTICLE_CONTAINER = document.querySelector("main");
let i = 0;

function ArticleWebComponent({ classes = ["other"], title = "Example", link1 = "", link2 = "", image, description = "<h1>This proyect has no description</h1>" }) {
    ARTICLE_CONTAINER.append(Object.assign(document.createElement("article"), {
        classList: `article${i} proyectArticle ` + classes.join(" "),
        innerHTML: `<div class='actions'>
                        <a href='${link1}'> <h1 class='title'>${title}</h1></a>
                        <a href=${link2} class='github'><img src='assets/icons/SocialMedia/github.svg'></a>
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

// Separator

const DIVISOR = Object.assign(document.createElement("div"), {
    classList: `articleDivisor`,
    innerHTML: `<p>Resources I used</p>`,
});

DIVISOR.style.gridColumn = `1 / -1`;

ARTICLE_CONTAINER.append(DIVISOR);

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