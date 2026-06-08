import "./Scoreboard.css";

function Scoreboard({score, beatScore,}) {
    return (
        <div className="scoreboard">
            <h2>Score: {score}</h2>
            <h2>Best Score: {beatScore}</h2>
        </div>
    );
}

export default Scoreboard;