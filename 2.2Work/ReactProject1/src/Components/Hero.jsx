import "./Hero.css";


function Hero() {
    return (
        <section className="hero">

            <div className="hero-content">

                <h1>Learn React by building components</h1>
                <p>Five small components to build, from a button to a modal.
                    Try each demo,then write your own version.
                </p>

            </div>

            <div className="hero-leftSide-box">

                <div className="leftSide-header"></div>
                <div className="leftSide-body">

                    <div className="leftSide-sidebar"></div>
                    <div className="leftSide-content">

                        <div className="leftSide-inner-top">
                            <div className="illustration-box"></div>
                            <div className="illustration-box"></div>
                        </div>

                        <div className="leftSide-inner-bottom">
                            <div className="leftSide-pill"></div>
                        </div>

                    </div>
                </div>

            </div>

        </section>
    )
}

export default Hero;