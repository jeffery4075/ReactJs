import "./ButtonCard.css";
import "./Cards.css";
function ButtonCard() {
    return (
        <div className="component-card">

            <div className="card-demo button-demo">
                <button className="primary-button">Save</button>
                <button className="outline-button">Cancel</button>
            </div>

            <div className="card-description">

                <h3>Button</h3>

                <p>Props let a parent component pass values to a child.</p>

                <p>
                    <strong>Your task:</strong> Add a variant prop with
                    primary and outline styles.
                </p>

                <a href="#">Read the React docs</a>

            </div>

        </div>
    );
}

export default ButtonCard;