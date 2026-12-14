import "./Cards.css";
import "./FormCard.css";

function FormCard() {
    return (
        <div className="component-card">

            <div className="card-demo form-demo">

                <label htmlFor="user-name">Your name</label>

                <input type="text" id="user-name" />

                <p className="form-message">
                    Type to see a greeting
                </p>

            </div>

            <div className="card-description">

                <h3>Form</h3>

                <p>A controlled input takes its value from state.</p>

                <p>
                    <strong>Your task:</strong> Show an error when
                    the name is empty.
                </p>

                <a href="#">Read the React docs</a>

            </div>

        </div>
    );
}

export default FormCard;