import React, { useState, useEffect, useCallback, useRef } from "react";

const PIECES = [
  { shape: [[1, 1, 1, 1]] },
  { shape: [[1, 1], [1, 1]] },
  { shape: [[0, 1, 0], [1, 1, 1]] },
  { shape: [[1, 0], [1, 0], [1, 1]] },
  { shape: [[0, 1, 1], [1, 1, 0]] },
  { shape: [[1, 1, 0], [0, 1, 1]] },
  { shape: [[0, 1], [0, 1], [1, 1]] },
];

const GRID_W = 8;
const GRID_H = 12;
const FALL_SPEED = 45;

function makeGrid() {
  return Array(GRID_H).fill(null).map(() =>
    Array(GRID_W).fill(null).map(() => ({ filled: false }))
  );
}

function rotateShape(shape) {
  const rows = shape.length;
  const cols = shape[0].length;
  const rotated = Array(cols).fill(null).map(() => Array(rows).fill(0));
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < cols; j++)
      rotated[j][rows - 1 - i] = shape[i][j];
  return rotated;
}

export default function Loader() {
  const [grid, setGrid] = useState(makeGrid);
  const [piece, setPiece] = useState(null);
  const [clearing, setClearing] = useState(false);
  const frameRef = useRef();
  const lastRef = useRef(0);

  const newPiece = useCallback(() => {
    const pd = PIECES[Math.floor(Math.random() * PIECES.length)];
    let shape = pd.shape;
    const rots = Math.floor(Math.random() * 4);
    for (let i = 0; i < rots; i++) shape = rotateShape(shape);
    const maxX = GRID_W - shape[0].length;
    return { shape, x: Math.floor(Math.random() * (maxX + 1)), y: -shape.length };
  }, []);

  const canPlace = useCallback((p, nx, ny, g) => {
    for (let r = 0; r < p.shape.length; r++)
      for (let c = 0; c < p.shape[r].length; c++)
        if (p.shape[r][c]) {
          const gx = nx + c, gy = ny + r;
          if (gx < 0 || gx >= GRID_W || gy >= GRID_H) return false;
          if (gy >= 0 && g[gy][gx].filled) return false;
        }
    return true;
  }, []);

  const placePiece = useCallback((p, g) => {
    const ng = g.map(row => row.map(cell => ({ ...cell })));
    for (let r = 0; r < p.shape.length; r++)
      for (let c = 0; c < p.shape[r].length; c++)
        if (p.shape[r][c]) {
          const gx = p.x + c, gy = p.y + r;
          if (gy >= 0 && gy < GRID_H && gx >= 0 && gx < GRID_W)
            ng[gy][gx] = { filled: true };
        }
    return ng;
  }, []);

  useEffect(() => {
    const loop = (ts) => {
      if (ts - lastRef.current >= FALL_SPEED) {
        lastRef.current = ts;
        if (!clearing) {
          setGrid(prevGrid => {
            setPiece(prevPiece => {
              if (!prevPiece) return newPiece();
              const ny = prevPiece.y + 1;
              if (canPlace(prevPiece, prevPiece.x, ny, prevGrid)) {
                return { ...prevPiece, y: ny };
              }
              // place it
              let ng = placePiece(prevPiece, prevGrid);
              // check full lines
              const full = ng.reduce((acc, row, i) => {
                if (row.every(c => c.filled)) acc.push(i);
                return acc;
              }, []);
              if (full.length > 0) {
                setClearing(true);
                setTimeout(() => {
                  setGrid(cur => {
                    const filtered = cur.filter((_, i) => !full.includes(i));
                    const empty = Array(full.length).fill(null).map(() =>
                      Array(GRID_W).fill(null).map(() => ({ filled: false }))
                    );
                    return [...empty, ...filtered];
                  });
                  setClearing(false);
                }, 250);
              }
              // reset if too full
              const topFull = ng.slice(0, 3).some(row =>
                row.filter(c => c.filled).length > GRID_W * 0.6
              );
              if (topFull) {
                setTimeout(() => {
                  setGrid(makeGrid());
                }, 400);
              }
              return newPiece();
            });
            return prevGrid;
          });
        }
      }
      frameRef.current = requestAnimationFrame(loop);
    };
    frameRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameRef.current);
  }, [canPlace, newPiece, placePiece, clearing]);

  // Build display grid with falling piece
  const display = grid.map(row => row.map(c => ({ ...c })));
  if (piece) {
    for (let r = 0; r < piece.shape.length; r++)
      for (let c = 0; c < piece.shape[r].length; c++)
        if (piece.shape[r][c]) {
          const gx = piece.x + c, gy = piece.y + r;
          if (gy >= 0 && gy < GRID_H && gx >= 0 && gx < GRID_W)
            display[gy][gx] = { filled: true, falling: true };
        }
  }

  return (
    <div className="loader-wrap">
      <div className="tetris-grid">
        {display.map((row, ri) => (
          <div key={ri} className="tetris-row">
            {row.map((cell, ci) => (
              <div
                key={ci}
                className={`tetris-cell ${cell.filled ? (cell.falling ? "cell-falling" : "cell-filled") : "cell-empty"}`}
              />
            ))}
          </div>
        ))}
      </div>
      <p className="loader-text">Fetching postal data…</p>
    </div>
  );
}
