let params = new URLSearchParams(window.location.search);
let movieID = params.get('id');

let container = document.getElementById('movie-details');

async function getDetails() {
    container.innerHTML = 'loading...';

    try{
        let res = await fetch(`https://www.omdbapi.com/?i=${movieID}&apikey=a4a55786`);
        let data = await res.json();

        container.innerHTML = `<div class="movie-card">
        <img src="${data.Poster}" alt="${data.Title}"/> 
        <div class="info">
        <h1>${data.Title}</h1>
        <p><strong>Year:</strong> ${data.Year}</p>
        <p><strong>Genre:</strong> ${data.Genre}</p>
        <p><strong>Rating:</strong> ⭐${data.imdbRating}</p>
        <p><strong>Plot:</strong> ${data.Plot}</p>
        <p><strong>Actors:</strong> ${data.Actors}</p>
        </div>
        </div>`
    }catch(error){
        container.innerHTML = 'Error loading movie details';
    }
}

getDetails();
