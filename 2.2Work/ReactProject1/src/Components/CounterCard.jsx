import "./Cards.css";
import "./CounterCard.css";

function CounterCard() {
    return (
        <div className="component-card">

            <div className="card-demo counter-demo">

                <p className="counter-value">0</p>

                <div className="counter-controls">
                    <button className="primary-button">-</button>
                    <button className="primary-button">+</button>
                </div>

            </div>

            <div className="card-description">

                <h3>Counter</h3>
                <p>State is a component's memory between renders.</p>
                <p>
                    <strong>Your task:</strong> Add a reset button
                    and stop at zero.
                </p>
                <a href="#">Read the React docs</a>

            </div>

        </div>
    );
}

export default CounterCard;