const createAutoComplete = ({ optionTemplate, root, side }) => {

    const input = root.querySelector("#search-movie");
    const allList = root.querySelector(".movie-list");
    const dropdown = root.querySelector(".dropdown");


    const fetchData = async (searchTerm) => {
        let response = await axios.get(apiURL, {
            params: {
                apikey: key,
                s: searchTerm
            }
        });
        let search = response.data.Search;
        if (response.data.Error) {
            search = [];
        }
        if (!search.length) {
            dropdown.classList.remove("is-active");
        } else {
            dropdown.classList.add("is-active");
        }
        search.forEach((list) => {
            optionTemplate(list);
            let option = optionTemplate(list);
            allList.appendChild(option);
            option.addEventListener("click", (e) => {
                input.value = list.Title;
                fetchMoreDetails(list.imdbID, root, side);
            });
        })
    }

    const clearList = () => {
        while (allList.hasChildNodes()) {
            allList.removeChild(allList.firstChild);
        }
    }

    let timerId;

    input.addEventListener("input", (e) => {
        clearList();
        if (timerId) {
            clearTimeout(timerId);
            dropdown.classList.remove("is-active");
        }
        timerId = setTimeout(() => {
            fetchData(e.target.value);
        }, 500);
    });


    document.addEventListener("click", (event) => {
        if (!root.contains(event.target)) {
            dropdown.classList.remove("is-active");
        }
    });

}