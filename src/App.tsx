import "./App.css";
import { useEffect, useState } from "react";
import { myDominoes } from "./data";
import ComponentCard from "./components/ComponentCard";
import {
    countDouble,
    flipCards,
    sortAscending,
    sortDescending,
} from "./utils/dominoesUtils";

function App() {
    const [dominoes, setDominoes] = useState(myDominoes);

    const reset = () => setDominoes(myDominoes);

    useEffect(() => {
        setDominoes(myDominoes);
    }, [0]);

    return (
        <div className="min-h-screen bg-green-200 p-8">
            <h1 className="text-3xl font-bold text-center mb-6">
                Project Dominoes
            </h1>

            <div className="flex flex-wrap gap-3 justify-center mb-4">
                {dominoes.map(([a, b], index) => (
                    <ComponentCard key={index} left={a} right={b} />
                ))}
            </div>

            <div className="text-center mb-6 font-medium">
                Double number in one dominoe: {countDouble(dominoes).toString()}
            </div>

            <div className="flex flex-wrap justify-center gap-3">
                <button
                    onClick={() => setDominoes(sortAscending(dominoes))}
                    className="btn bg-blue-500 text-white rounded-md p-2"
                >
                    Sort Asc
                </button>
                <button
                    onClick={() => setDominoes(sortDescending(dominoes))}
                    className="btn bg-blue-500 text-white rounded-md p-2"
                >
                    Sort Desc
                </button>
                {/* <button onClick={() => setDominoes(removeDuplicates(myDominoes))} className="btn">
                    Remove Duplicates
                </button> */}
                <button
                    onClick={() => setDominoes(flipCards(dominoes))}
                    className="btn bg-blue-500 text-white rounded-md p-2"
                >
                    Flip Cards
                </button>
                {/* <button onClick={() => removeByTotal(4)} className="btn">
                    Remove Total = 4
                </button> */}
                <button
                    onClick={reset}
                    className="btn bg-red-500 text-white rounded-md p-2"
                >
                    Reset
                </button>
            </div>
        </div>
    );
}

export default App;
