import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-top">

                <div className="footer-brand">

                    <h2>React Practice</h2>
                    <p>Build one component at a time.</p>

                </div>

                <div className="footer-links">

                    <div className="footer-link-group">

                        <h3>Learn</h3>
                        <a href="#">Quick start</a>
                        <a href="#">Thinking in React</a>

                    </div>

                    <div className="footer-link-group">

                        <h3>Reference</h3>
                        <a href="#">Hooks</a>
                        <a href="#">API reference</a>

                    </div>

                </div>

            </div>

            <div className="footer-bottom">

                <p>2026 React Practice</p>

            </div>

        </footer>
    );
}

export default Footer;