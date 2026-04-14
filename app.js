const searchForm = document.getElementById('search-form');
const wordInput = document.getElementById('word-input');
const resultDisplay = document.getElementById('result-display');

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const word = wordInput.value.trim();

    if (!word) {
        printError("Please enter a word to search.");
        return;
    }

    // Intuitive loading state
    resultDisplay.classList.remove('hidden');
    
    
    fetchWordData(word);
});

async function fetchWordData(word) {
    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        
        if (!response.ok) {
            throw new Error("Word not found. Try checking your spelling!");
        }

        const data = await response.json();
        printResults(data[0]);

    } catch (error) {
        printError(error.message);
    }
}

function printResults(data) {
    resultDisplay.innerHTML = "";


    const header = document.createElement('div');
    header.className = 'result-header';
    
    const audioObj = data.phonetics.find(p => p.audio !== "");
    
    header.innerHTML = `
        <div class="title-section">
            <h2>${data.word}</h2>
            <span>${data.phonetic || ''}</span>
        </div>
    `;

    if (audioObj) {
        const playBtn = document.createElement('button');
        playBtn.innerHTML = "Listen";
        playBtn.className = "audio-btn";
        playBtn.onclick = () => new Audio(audioObj.audio).play();
        header.appendChild(playBtn);
    }

    resultDisplay.appendChild(header);

    data.meanings.forEach(meaning => {
        const section = document.createElement('section');
        section.className = 'meaning-card';
        
        section.innerHTML = `
            <h3>${meaning.partOfSpeech}</h3>
            <p><strong>Definition:</strong> ${meaning.definitions[0].definition}</p>
        `;

        if (meaning.synonyms.length > 0) {
            section.innerHTML += `<p class="synonyms"><strong>Synonyms:</strong> ${meaning.synonyms.slice(0, 3).join(', ')}</p>`;
        }

        resultDisplay.appendChild(section);
    });
}

function renderError(message) {
    resultDisplay.classList.remove('hidden');
    resultDisplay.innerHTML = `<div class="error-msg">${message}</div>`;
}