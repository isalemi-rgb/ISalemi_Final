//ghost is strong against ghost, but not to dark
//dark is strong against ghost, but not to fairy
//fairy is strong against dark, null

function renderPokedex() {
    fetch("./data/pokedex.json")
        .then(response => response.json())
        .then(data => {
            const poke = document.getElementById("pokedexDIV");
            const res = document.getElementById("resetBTN");
            const area = document.getElementById("battleDIV");
            //this will connect the div to a variable
        for (let itm of data.pokedex) {
            const pokeNew = document.createElement("div");
            //this creates a new element for each item of the list
            pokeNew.innerHTML = itm.name;
            pokeNew.className = "pokeStyle";
            pokeNew.style.backgroundImage = itm.img;
            //this attaches the new elements with each respective name
            poke.appendChild(pokeNew);
            //this attaches the list to the div(I can see it now!)
        }
    })
}

renderPokedex();//I can see it!