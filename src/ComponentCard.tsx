import React from "react";

interface DominoCardProps {
    left: number;
    right: number;
}

const DominoCard: React.FC<DominoCardProps> = ({ left, right }) => {
    return (
        <div className="w-16 h-28 flex flex-col justify-center items-center rounded-xl border bg-white shadow-sm">
            <div className="text-2xl font-bold border-b-2 w-full text-center pb-1">
                {left}
            </div>
            <div className="text-2xl font-bold pt-1">{right}</div>
        </div>
    );
};

export default DominoCard;
