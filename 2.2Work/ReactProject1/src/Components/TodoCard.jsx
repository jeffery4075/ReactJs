import "./Cards.css";
import "./TodoCard.css";

function TodoCard() {
    return (
        <div className="component-card">

            <div className="card-demo todo-demo">

                <div className="todo-controls">
                    <input type="text" placeholder="New task" />
                    <button className="primary-button">Add</button>
                </div>

                <ul className="todo-list">
                    <li>Learn props</li>
                    <li>Practise state</li>
                </ul>

            </div>

            <div className="card-description">

                <h3>Todo list</h3>

                <p>Render arrays with map and give each item a key.</p>

                <p>
                    <strong>Your task:</strong> Let people delete an item.
                </p>

                <a href="#">Read the React docs</a>

            </div>

        </div>
    );
}

export default TodoCard;