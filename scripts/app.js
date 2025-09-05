function loadData() {
    const url = "https://openapi.programming-hero.com/api/levels/all";

    fetch(url)
        .then((response) => response.json())
        .then((data) => displayData(data.data));
}

// load lessons data
function lessonData(level) {
    loadStatus(true)
    const url = `https://openapi.programming-hero.com/api/level/${level}`;

    fetch(url)
        .then((response) => response.json())
        .then((data) => {
            displayLesson(data.data);
            activeBtn(`lesson-btn-${level}`);
        });
}

// active Button Function
function activeBtn(btn) {
    const oneButton = document.getElementById(btn);
    document.querySelectorAll(".btn-active-class").forEach((element) => {
        element.classList.remove("active-btn");
    });
    oneButton.classList.add("active-btn");
}

function loadWord(id) {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;

    fetch(url)
        .then((response) => response.json())
        .then((data) => displayWordDetails(data.data));
}

// show/Display lessons
function displayLesson(words) {
    const container = document.getElementById("lesson-cards");
    container.innerHTML = "";
    if (words.length === 0) {
        container.innerHTML = `
            <div id="lesson-fault-msg" class="text-center space-y-7 hind-siliguri py-5 col-span-full ">
                <img class="mx-auto" src="./assets/alert-error.png" >
                <p class="text-[16px] text-gray-400">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h2 class="text-4xl font-bold">নেক্সট Lesson এ যান</h2>
            </div>
        `;
        loadStatus(false);
        return;
    }

    for (const word of words) {
        const div = document.createElement("div");

        div.innerHTML = `
            <div class="card bg-white  md:my-0 my-5 md:py-15 flex flex-col justify-center items-center py-15 px-15 md:px-0">
                <h4 class="text-xl font-bold mb-3">${
                    word.word ? word.word : "শব্দ পাওয়া যাইনি"
                }</h4>
                <p>Meaning /Pronounciation</p>
                <h4 class="hind-siliguri font-semibold my-3">"${
                    word.meaning ? word.meaning : "অর্থ পাওয়া যাইনি"
                } / ${
            word.pronunciation
                ? word.pronunciation
                : "Pronunciation পাওয়া যাইনি"
        }"</h4>
                <div class="flex justify-between gap-5 md:gap-0 w-[80%] px-10 mt-5">
                    <button onclick="loadWord(${
                        word.id
                    })" class="btn hover:bg-blue-300 bg-blue-100 p-2 rounded cursor-pointer"><i class="fa-solid fa-circle-info"></i>
                    </button>
                    <button class="btn hover:bg-blue-300 bg-blue-100 p-2 rounded cursor-pointer"><i class="fa-solid fa-volume-high"></i>
                    </button>
                </div>
            </div>
        `;

        container.appendChild(div);
    }
    loadStatus(false);
}

// show/Display level
function displayData(lessons) {
    const container = document.getElementById("lessons-container");
    container.innerHTML = "";

    lessons.forEach((lesson) => {
        const div = document.createElement("div");

        div.innerHTML = `
            <button id="lesson-btn-${lesson.level_no}" onclick="lessonData(${lesson.level_no})" href="#learn" class="btn btn-outline btn-primary flex items-center gap-2 btn-active-class">
                <i class="fa-solid fa-book-open"></i>
                Learn - ${lesson.level_no}
            </button>
        `;
        container.appendChild(div);
    });
}

// create element for word array
function createElement(arr){
    const htmlElements = arr.map((element) => `<p class="border-1 border-gray-300 bg-blue-100 px-2 py-1 rounded-sm">${element}</p>`);
    return htmlElements.join(" ");
}

//Display Word Detail's
function displayWordDetails(data){
    const modalContainer = document.getElementById("modal-container");
    
    modalContainer.innerHTML = `
        <div>
            <h2 class="hind-siliguri font-bold text-2xl">${data.word} (<i class="fa-solid fa-microphone-lines"></i>: ${data.meaning})</h2>
        </div>
        <div>
            <h3 class="font-semibold text-xl">Meaning</h3>
            <p class="hind-siliguri">${data.meaning}</p>
        </div>
        <div>
            <h3 class="font-semibold text-xl">Example</h3>
            <p class="">${data.sentence}.</p>
        </div>
        <div>
            <h3 class="hind-siliguri font-semibold text-xl">সমার্থক শব্দ গুলো</h3>
            <div class="flex gap-3 mt-2">
                ${createElement(data.synonyms)}
            </div>
        </div>
    `;
    document.getElementById("word_modal").showModal();
} 


function loadStatus(isLoading){
    const spinner = document.getElementById("spinner-section");
    const lessonCards = document.getElementById("lesson-cards");

    if(isLoading){
        spinner.classList.remove("hidden");   
        lessonCards.classList.add("hidden"); 
    } else {
        spinner.classList.add("hidden");     
        lessonCards.classList.remove("hidden"); 
    }
}



loadData();
