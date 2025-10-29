import type { TDominoes } from "../types/dominoesType";

// type TDomino = [number, number];
export const countDouble = (dominoes: TDominoes) =>
    dominoes.filter(([a, b]) => a === b).length;

export const sortAscending = (dominoes: TDominoes) =>
    [...dominoes].sort((a, b) => a[0] + a[1] - (b[0] + b[1]));

export const sortDescending = (dominoes: TDominoes) =>
    [...dominoes].sort((a, b) => b[0] + b[1] - (a[0] + a[1]));

// export const removeDuplicate = (dominoes: TDominoes): TDominoes => {
//     const doubleCard: TDominoes[] = [];
//     dominoes.forEach(([a, b]) => {
//         if (
//             !doubleCard.some(
//                 ([x, y]) => (x === a && y === b) || (x === b && y === a)
//             )
//         ) {
//             doubleCard.push([a, b]);
//         }
//     });
//     return doubleCard;
// };

export const flipCards = (dominoes: TDominoes) =>
    dominoes.map(([a, b]) => [b, a]);

// export const removeByTotal = (
//     dominoes: TDominoes[],
//     total: number
// ): TDominoes[] => dominoes.filter(([a, b]) => a + b !== total);
