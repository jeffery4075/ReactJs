import { useEffect, useState } from "react"

const UseEffectAPI = () => {

    const [state, setState] = useState([])
    console.log(state);
    

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/users");
                const data = await response.json();
                setState(data)
            } catch (error) {
                console.log(error)
            }
        }
        fetchUser()
    },[])

    return (
        <div>
            <h1>UseEffectApi</h1>
            {
                state.map(user => (
                    <div>
                        <p>{user.name}</p>
                    </div>
                ))
            }

        </div>
    )
}

export default UseEffectAPI
