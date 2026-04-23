import { useState } from "react"

function Child({message, setMessage}) {
    const [input, setInput] = useState("");

    const handleUpdate = () => {
        setMessage(input);
        setInput("");
    };

    return (
        <div>
            <h3>Child Component</h3>
            <p>Message from Parent: {message}</p>

            <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type new message."
            />
            <button onClick={handleUpdate}>Update Parent State</button>
        </div>
    );
}
export default Child;