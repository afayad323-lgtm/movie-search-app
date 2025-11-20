let input = document.getElementById('movie');
let btn = document.getElementById('btn');
let result = document.getElementById('movies-container');
input.addEventListener('keypress',(e)=>{
    if(e.key === 'Enter'){
        getMovie();
    }
})

btn.addEventListener('click',getMovie);

async function getMovie(){
    let movie = input.value.trim();
    if (movie === ''){
        result.innerHTML = 'Enter Your Movie Name';
        return;
    }
    result.innerHTML = 'Loading....';

    try{
        let response = await fetch(`https://www.omdbapi.com/?s=${movie}&apikey=a4a55786`);
        let data = await response.json();
        if(!data.Search){
            result.innerHTML = 'Movie Not Found';
            return;
        }
        result.innerHTML = '';
        data.Search.forEach(movie => {
            let movieCard = document.createElement('div');
            movieCard.classList.add('movie-card');
            movieCard.innerHTML =    `<a href="details.html?id= ${movie.imdbID}">
            <img src="${movie.Poster !== 'N/A' ? movie.Poster : 'placeholder.jpg'}" alt="${movie.Title}">
            <h3>${movie.Title}</h3>
            <p>${movie.Year}</p>
        </a>`
            result.appendChild(movieCard);
        });
        



    }catch(error){
        result.innerHTML = 'Something Went Wrong';
    }

    input.value = '';
}

