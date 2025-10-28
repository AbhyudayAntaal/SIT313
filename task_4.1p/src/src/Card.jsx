import './card.css';

function Card(props) {
    return (
        <div className="card-container">
            <img src={props.image} alt={props.name} />
            <h3>{props.name}</h3>
            <p>{props.position}</p>
        </div>
    );
}

export default Card;