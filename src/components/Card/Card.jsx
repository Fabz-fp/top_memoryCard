import "./Card.css";

function Card({pokemon, handleClick,}) {
    return (
        <button className="card" onClick={() => handleClick(pokemon.id)}>
            <img src={pokemon.image} alt={pokemon.name} />
            <h3>{pokemon.name}</h3>
        </button>
    );
}

export default Card;