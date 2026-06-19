
const apiURL = "http://www.omdbapi.com/";
const key = "23b46557"

optionTemplate = (list) => {
    let option = document.createElement("a");
    option.setAttribute("class", "dropdown-item");
    let image = list.Poster === "N/A" ? "" : list.Poster;
    option.innerHTML = `
                <img src="${image}" /> ${list.Title} (${list.Year})
            `;
    return option;
} 

let leftInfo;
let rightInfo;
const fetchMoreDetails = async (searchTerm, root, side) => {
    let response = await axios.get(apiURL, {
        params: {
            apikey: key,
            i: searchTerm
        }
    })
    let details = response.data;
    let dropdown = root.querySelector(".dropdown");
    let summary = root.querySelector(".summary");
    let input = root.querySelector("#search-movie");
    dropdown.classList.remove("is-active");
    document.querySelector(".tutorial").style.display = "none";
    summary.innerHTML = itemDetail(details);



    if (side === "left") {
        leftInfo = root;
    } else {
        rightInfo = root;
    }

    if (leftInfo && rightInfo) {
        let allSummary = document.querySelectorAll(".summary .notification");
        allSummary.forEach((one) => {
            if(Array.from(one.classList).includes("is-warning"))
                one.classList.remove("is-warning");
                one.classList.add("is-primary");
        })
        runComparison(leftInfo, rightInfo);
    }

    input.addEventListener("click", (e) => {
        input.focus();
        input.select();
    })
};


const runComparison = (left, right) => {

    const itemLeft = left.querySelectorAll(".summary .notification");
    const itemRight = right.querySelectorAll(".summary .notification");

    itemLeft.forEach((oneItemLeft, i) => {
        const oneItemRight = itemRight[i];

        const currValLeft = parseFloat(oneItemLeft.dataset.value);
        const currValRight = parseFloat(oneItemRight.dataset.value);

        if (currValLeft > currValRight) {
            oneItemLeft.classList.remove("is-primary");
            oneItemLeft.classList.add("is-warning");
        } else {
            oneItemRight.classList.remove("is-primary");
            oneItemRight.classList.add("is-warning");
        }
    })
}

createAutoComplete({ 
    optionTemplate: optionTemplate, 
    root: document.querySelector("#left-wrapper"),
    side: "left"
});

createAutoComplete({
    optionTemplate: optionTemplate,
    root: document.querySelector("#right-wrapper"),
    side: "right"
});


const itemDetail = (item) => {
    item.BoxOffice = item.BoxOffice === undefined ? "N/A" : item.BoxOffice ;
    let awards = item.Awards.split(" ").reduce((prev, wordNum) => {
        let num = parseInt(wordNum);
        if(isNaN(num)) {
            return prev;
        } else {
            return prev + num;
        }
    }, 0);
    let money = item.BoxOffice === "N/A" ? 0 : parseInt(item.BoxOffice.replace(/\$/g, "").replace(/,/g, ""));
    let metascore = item.Metascore === "N/A" ? 0 : parseInt(item.Metascore);
    let rating = item.imdbRating === "N/A" ? 0 : parseFloat(item.imdbRating);
    let votes = item.imdbVotes === "N/A" ? 0 : parseInt(item.imdbVotes.replace(/,/g, ""));


    return `
        <article class="media">
            <figure class="media-left">
                <p>
                    <img src="${item.Poster}" />
                </p>
            </figure>
            <div class="media-content">
                <div class="content">
                    <h1>${item.Title}</h1>
                    <h4>${item.Genre}</h4>
                    <h4>${item.Country}</h4>
                    <h4>${item.Year}</h4>
                    <p>${item.Plot}</p>
                </div>
            </div>
        </article>
        <article data-value=${awards} class="notification is-primary">
            <p class="title">${item.Awards}</p>
            <p class="subtitle">Awards</p>
        </article>
        <article data-value=${money} class="notification is-primary">
            <p class="title">${item.BoxOffice}</p>
            <p class="subtitle">Box Office</p>
        </article>
        <article data-value=${metascore} class="notification is-primary">
            <p class="title">${item.Metascore}</p>
            <p class="subtitle">Metascore</p>
        </article>
        <article data-value=${rating} class="notification is-primary">
            <p class="title">${item.imdbRating}</p>
            <p class="subtitle">IMDB Rating</p>
        </article>
        <article data-value=${votes} class="notification is-primary">
            <p class="title">${item.imdbVotes}</p>
            <p class="subtitle">IMDB Votes</p>
        </article>
    `;
}