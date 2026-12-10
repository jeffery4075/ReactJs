//make sure function name is app name.
//componets return html code ,so give the html code after return statement
//components always return a single element
// to give multiple elements using react fragment <> </>

//Tag should be closed always. 
//not for void elements like <img> <input> <br> <hr> <meta> <link> <source> <area> <base> <col> <embed> <param> <track> <wbr>
//void elements are self closing tags.

//For artributes use it inside {}.
//Use style ={{}} for giving style in react.
//Use camelCase for giving style in react and don't use - in style name. for multiple words use camelCase like backgroundColor, fontSize, etc.

//App.jsx is like a shippling port for all the components. 
// It is the main component which is used to render all the other components. 
// It is the root component of the application. It is the entry point of the application. 
// It is the first component which is rendered in the browser.
//  It is the parent component of all the other components. 
// It is the top level component of the application. 
// It is the main component which is used to render all the other components. It is the root component of the application. 
// It is the entry point of the application. It is the first component which is rendered in the browser. 
// It is the parent component of all the other components. It is the top level component of the application.

import Navbar from './Components/Navbar';
import Card from './Components/card';
import Footer from './Components/Footer';
import 
function App() {
    return (
        <>
            <Navbar />
            <main style={{
                display:'flex',
                justifyContent:'space-evenly',
                padding:'12px',
                flexWrap:'wrap',
                alignItems:'center'
            }}>
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
            </main>
            <Footer/>
        </>
    )
}


export default App;


