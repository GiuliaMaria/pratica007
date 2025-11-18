import React, { useState } from 'react'

function calculateWinner(squares) {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ]
  for (let [a,b,c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]
    }
  }
  return null
}

function Square({value, onClick, highlight}){
  return (
    <button className={`square ${highlight ? 'highlight' : ''}`} onClick={onClick}>
      {value}
    </button>
  )
}

export default function App(){
  const [history, setHistory] = useState([Array(9).fill(null)])
  const [step, setStep] = useState(0)
  const [xIsNext, setXIsNext] = useState(true)

  const squares = history[step]
  const winner = calculateWinner(squares)
  const isDraw = !winner && squares.every(Boolean)

  function handleClick(i){
    if (winner || squares[i]) return
    const nextSquares = squares.slice()
    nextSquares[i] = xIsNext ? 'X' : 'O'
    const newHistory = history.slice(0, step + 1).concat([nextSquares])
    setHistory(newHistory)
    setStep(newHistory.length - 1)
    setXIsNext(!xIsNext)
  }

  function jumpTo(move){
    setStep(move)
    setXIsNext((move % 2) === 0)
  }

  function restart(){
    setHistory([Array(9).fill(null)])
    setStep(0)
    setXIsNext(true)
  }

  const moves = history.map((squaresSnapshot, move) => {
    const desc = move ? `Voltar para a jogada #${move}` : 'Voltar ao início'
    return (
      <li key={move}>
        <button className={`small-btn ${move === step ? 'current' : ''}`} onClick={() => jumpTo(move)}>{desc}</button>
      </li>
    )
  })

  let winningSquares = []
  if (winner) {
    const lines = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ]
    for (let line of lines){
      const [a,b,c] = line
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        winningSquares = line
        break
      }
    }
  }

  const status = winner ? `Vencedor: ${winner}` : isDraw ? 'Empate!' : `Próximo jogador: ${xIsNext ? 'X' : 'O'}`

  return (
    <div className="game">
      <div className="game-board">
        <h1>Jogo da Velha</h1>
        <div className="board">
          {squares.map((val, i) => (
            <Square key={i} value={val} onClick={() => handleClick(i)} highlight={winningSquares.includes(i)} />
          ))}
        </div>
        <div className="controls">
          <div className="status">{status}</div>
          <div className="btn-row">
            <button onClick={restart} className="primary">Reiniciar</button>
            <button onClick={() => { setHistory([Array(9).fill(null)]); setStep(0); setXIsNext(true); }} className="secondary">Limpar histórico</button>
          </div>
        </div>
      </div>

      <div className="game-info">
        <h2>Histórico de jogadas</h2>
        <ol>{moves}</ol>
      </div>
    </div>
  )
}
