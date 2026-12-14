import "./Hero.css";

function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">

                <h1>Learn React by building components</h1>
                <p>Five small components to build, from a button to a modal.
                    Try each demo, then write your own version.
                </p>

            </div>

            <div className="hero-rightSide-box">
                <div className="rightSide-header"></div>

                <div className="rightSide-body">

                    <div className="rightSide-sidebar"></div>

                    <div className="rightSide-content">

                        <div className="rightSide-inner-top">
                            <div className="illustration-box"></div>
                            <div className="illustration-box"></div>
                        </div>

                        <div className="rightSide-inner-bottom">
                            <div className="rightSide-pill"></div>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    )
}
export default Hero;