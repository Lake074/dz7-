/*jslint browser */

const track = document.getElementById("track");
const pager = document.getElementById("pager");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const total = track.children.length;
const phone = window.matchMedia("(max-width: 600px)");
let page = 0;

function getPerPage() {
    if (phone.matches) {
        return 1;
    }
    return 3;
}

function getPageCount() {
    return Math.ceil(total / getPerPage());
}

function show(newPage) {
    const perPage = getPerPage();
    let first;

    page = Math.max(0, Math.min(newPage, getPageCount() - 1));
    first = Math.min(page * perPage, total - perPage);
    track.style.transform = "translateX(-" + (first * 100 / perPage) + "%)";
    prev.disabled = page === 0;
    next.disabled = page === getPageCount() - 1;
    Array.from(pager.children).forEach(function (dot, index) {
        dot.classList.toggle("active", index === page);
    });
}

function addDot(ignore, index) {
    const dot = document.createElement("button");

    dot.type = "button";
    dot.setAttribute("aria-label", "Страница " + (index + 1));
    dot.addEventListener("click", function () {
        show(index);
    });
    pager.append(dot);
}

function buildPager() {
    pager.textContent = "";
    Array.from({length: getPageCount()}).forEach(addDot);
    show(0);
}

prev.addEventListener("click", function () {
    show(page - 1);
});
next.addEventListener("click", function () {
    show(page + 1);
});
phone.addEventListener("change", buildPager);
buildPager();
