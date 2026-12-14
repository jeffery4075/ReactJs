import "./Cards.css";
import "./ModalCard.css";

function ModalCard() {
    return (
        <div className="component-card">

            <div className="card-demo modal-demo">

                <button className="primary-button">Open modal</button>

            </div>

            <div className="card-description">

                <h3>Modal</h3>

                <p>Conditional rendering shows UI only when needed.</p>

                <p>
                    <strong>Your task:</strong> Close the modal with
                    the Escape key.
                </p>

                <a href="#">Read the React docs</a>

            </div>

        </div>
    );
}

export default ModalCard;