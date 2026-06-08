import { useEffect, useState } from "react";
import { getPokemonList, getPokemonDetails, } from "../services/pokemonApi";

export function usePokemon() {
    const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadPokemon() {
            try {
                const pokemonList = await getPokemonList();

                const pokemonData = await Promise.all(pokemonList.map((pokemon) => getPokemonDetails(pokemon.url)));
                
                const formatted = pokemonData.map((pokemon) => ({
                    id: pokemon.id,
                    name: pokemon.name,
                    image: pokemon.sprites.other["official-artwork"].front_default,
                }));

                setPokemon(formatted);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }

        loadPokemon();
    }, []);
    
    return {pokemon, loading,};
}