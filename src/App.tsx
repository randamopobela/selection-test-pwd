import "./App.css";
import { useEffect, useState } from "react";
import { myDominoes } from "./data";
import ComponentCard from "./components/ComponentCard";
import {
    countDouble,
    flipCards,
    removeByTotal,
    removeDuplicate,
    sortAscending,
    sortDescending,
} from "./utils/dominoesUtils";

function App() {
    const [dominoes, setDominoes] = useState(myDominoes);
    const [removeByTotalValue, setRemoveTotalValue] = useState<number>(0);

    const reset = () => setDominoes(myDominoes);

    useEffect(() => {
        setDominoes(myDominoes);
    }, [0]);

    const handleRemoveTotal = () => {
        if (removeByTotalValue <= 0) return;
        setDominoes(removeByTotal(dominoes, removeByTotalValue));
    };

    return (
        <div className="min-h-screen bg-green-200 p-8">
            <h1 className="text-3xl font-bold text-center mb-6">
                Project Dominoes
            </h1>

            <div className="text-center mb-6 font-medium">
                Source: {myDominoes}
            </div>

            <div className="flex flex-wrap gap-3 justify-center mb-4">
                {dominoes.map(([a, b], index) => (
                    <ComponentCard key={index} left={a} right={b} />
                ))}
            </div>

            <div className="text-center mb-6 font-medium">
                Double number in one domino: {countDouble(dominoes).toString()}
            </div>

            <div className="flex flex-wrap justify-center gap-3 mb-6">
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

                <button
                    onClick={() => setDominoes(removeDuplicate(dominoes))}
                    className="btn bg-blue-500 text-white rounded-md p-2"
                >
                    Remove Duplicates
                </button>

                <button
                    onClick={() => setDominoes(flipCards(dominoes))}
                    className="btn bg-blue-500 text-white rounded-md p-2"
                >
                    Flip Cards
                </button>

                <button
                    onClick={reset}
                    className="btn bg-red-500 text-white rounded-md p-2"
                >
                    Reset
                </button>
            </div>

            <div className="flex flex-wrap justify-center mb-6 font-medium gap-3">
                <input
                    type="number"
                    value={removeByTotalValue}
                    onChange={(e) =>
                        setRemoveTotalValue(Number(e.target.value))
                    }
                    className="border rounded px-3 py-1 w-32"
                    placeholder="Total"
                />
                <button
                    onClick={handleRemoveTotal}
                    className="btn bg-yellow-500 text-white rounded-md p-2"
                >
                    Remove Total
                </button>
            </div>
        </div>
    );
}

export default App;
