import { useState } from 'react';
import { useTheme } from './ThemeContext';
import './App.css';

const useTTT = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const winning_pattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const decideWinner= (currentBoard)=> {
    for (let i = 0; i < winning_pattern.length; i++) {
      const [a, b, c] = winning_pattern[i];
      if (currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
        return currentBoard[a];
      }
    }
    return null;
  }

  const handleClick = (index) => {
    if (winner || board[index]) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);

    const gameWinner = decideWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
    } else {
      setIsXNext(!isXNext);
    }
  };

  const statusmsg = () => {
    if (winner) return `Player ${winner} wins!`;
    if (!board.includes(null)) return `It's a draw!`;
    return `Player ${isXNext ? 'X' : 'O'}'s turn`;
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
  };

  return { board, handleClick, statusmsg, resetGame };
};

function App() {
  const { board, handleClick, statusmsg, resetGame } = useTTT();
  const { theme, toggleTheme } = useTheme();

  const bgColor = theme === 'light' ? 'bg-gray-100' : 'bg-gray-800';
  const cardBg = theme === 'light' ? 'bg-white' : 'bg-gray-700';
  const textColor = theme === 'light' ? 'text-gray-800' : 'text-white';

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-4 ${bgColor}`}>
      <h1 className={`text-3xl font-bold mb-6 ${textColor}`}>Tic Tac Toe</h1>

      <div className={`${cardBg} p-4 rounded-lg shadow-md w-full max-w-xs`}>
        <div className="flex justify-between items-center mb-4">
          <span className={`font-semibold ${textColor}`}>{statusmsg()}</span>
          <div className="flex gap-2">
            <button
              onClick={resetGame}
              className="px-3 py-1 border border-black rounded hover:bg-gray-300"
            >
              RESET
            </button>
            <button
              onClick={toggleTheme}
              className="px-3 py-1 border border-black rounded hover:bg-gray-300"
            >
              THEME
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {board.map((b, index) => (
            <button
              key={index}
              onClick={() => handleClick(index)}
              disabled={b != null}
              className={`
                aspect-square border-2 border-black rounded-md
                flex items-center justify-center text-3xl font-bold
                ${b === 'X' ? 'text-blue-500' : b === 'O' ? 'text-orange-500' : textColor}
                disabled:cursor-not-allowed
              `}
            >
              {b}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
