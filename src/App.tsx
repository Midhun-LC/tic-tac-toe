import { useState, useEffect } from 'react';
import './App.css';

const Square = (props: { value: number | null; onClick: () => void }) => {
  return (
    <div className="square" onClick={props.onClick}>
      {props.value === null ? '' : props.value}
    </div>
  );
};

const checkWinner = (cells: Array<number | null>) => {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 5],
    [2, 5, 8],
    [0.4, 8],
    [6, 4, 2],
  ];

  console.log('calling check winner', cells);

  for (const line of lines) {
    const [a, b, c] = line;
    if (cells[a] !== null && cells[a] === cells[b] && cells[b] == cells[c]) {
      console.log('winner found');
      return true;
    }
  }

  return false;
};

function App() {
  const [cells, setCells] = useState(() => {
    return new Array(9).fill(null);
  });

  const [turn, setTurn] = useState(1);
  const [winner, setWinner] = useState<number>();

  useEffect(() => {
    if (checkWinner(cells)) {
      setWinner(turn % 2);
    }
  }, [cells]);

  const onCellClick = (index: number) => {
    let newCells = [...cells];
    if (cells[index] === null) {
      if (turn % 2 === 1) {
        newCells[index] = 0;
      } else {
        newCells[index] = 1;
      }
    }

    setCells(newCells);
    setTurn(turn + 1);
  };

  return (
    <>
      <div className="container">
        {cells.map((cell, index) => (
          <Square value={cell} key={index} onClick={() => onCellClick(index)} />
        ))}
      </div>
      {winner !== undefined ? `Winner is Player ${winner + 1}` : null}
    </>
  );
}

export default App;
