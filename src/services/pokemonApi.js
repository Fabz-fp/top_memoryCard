const BASE_URL = "https://pokeapi.co/api/v2/pokemon";

export async function getPokemonList(limit = 12) {
    const response = await fetch(
        `${BASE_URL}?limit=${limit}`
    );

    const data = await response.json();

    return data.results;
}

export async function getPokemonDetails(url) {
    const response = await fetch(url);

    return response.json();
}