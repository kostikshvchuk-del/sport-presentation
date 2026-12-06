(() => {
  "use strict";

  // The World (White) vs. GothamChess (Black), Chess.com, 2025.
  // Each position records the piece placement, SAN, and move coordinates.
  const positions = [
    ["rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR"],
    ["rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR", "e4", "e2e4"],
    ["rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR", "c6", "c7c6"],
    ["rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR", "d4", "d2d4"],
    ["rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR", "d5", "d7d5"],
    ["rnbqkbnr/pp2pppp/2p5/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR", "Nc3", "b1c3"],
    ["rnbqkbnr/pp2pppp/2p5/8/3Pp3/2N5/PPP2PPP/R1BQKBNR", "dxe4", "d5e4"],
    ["rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR", "Nxe4", "c3e4"],
    ["rn1qkbnr/pp2pppp/2p5/5b2/3PN3/8/PPP2PPP/R1BQKBNR", "Bf5", "c8f5"],
    ["rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR", "Ng3", "e4g3"],
    ["rn1qkbnr/pp2pppp/2p3b1/8/3P4/6N1/PPP2PPP/R1BQKBNR", "Bg6", "f5g6"],
    ["rn1qkbnr/pp2pppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R", "Nf3", "g1f3"],
    ["r2qkbnr/pp1npppp/2p3b1/8/3P4/5NN1/PPP2PPP/R1BQKB1R", "Nd7", "b8d7"],
    ["r2qkbnr/pp1npppp/2p3b1/8/3P4/3B1NN1/PPP2PPP/R1BQK2R", "Bd3", "f1d3"],
    ["r2qkbnr/pp1n1ppp/2p1p1b1/8/3P4/3B1NN1/PPP2PPP/R1BQK2R", "e6", "e7e6"],
    ["r2qkbnr/pp1n1ppp/2p1p1b1/8/3P4/3B1NN1/PPP2PPP/R1BQ1RK1", "O-O", "e1g1"],
    ["r2qkb1r/pp1n1ppp/2p1pnb1/8/3P4/3B1NN1/PPP2PPP/R1BQ1RK1", "Ngf6", "g8f6"],
    ["r2qkb1r/pp1n1ppp/2p1pnb1/6B1/3P4/3B1NN1/PPP2PPP/R2Q1RK1", "Bg5", "c1g5"],
    ["r2qk2r/pp1n1ppp/2pbpnb1/6B1/3P4/3B1NN1/PPP2PPP/R2Q1RK1", "Bd6", "f8d6"],
    ["r2qk2r/pp1n1ppp/2pbpnb1/6B1/3P4/3B1NN1/PPP2PPP/R2QR1K1", "Re1", "f1e1"],
    ["r2q1rk1/pp1n1ppp/2pbpnb1/6B1/3P4/3B1NN1/PPP2PPP/R2QR1K1", "O-O", "e8g8"],
    ["r2q1rk1/pp1n1ppp/2pbpnB1/6B1/3P4/5NN1/PPP2PPP/R2QR1K1", "Bxg6", "d3g6"],
    ["r2q1rk1/pp1n1pp1/2pbpnp1/6B1/3P4/5NN1/PPP2PPP/R2QR1K1", "hxg6", "h7g6"],
    ["r2q1rk1/pp1n1pp1/2pbpnp1/6B1/3PN3/5N2/PPP2PPP/R2QR1K1", "Ne4", "g3e4"],
    ["r2q1rk1/pp1nbpp1/2p1pnp1/6B1/3PN3/5N2/PPP2PPP/R2QR1K1", "Be7", "d6e7"],
    ["r2q1rk1/pp1nbpp1/2p1pNp1/6B1/3P4/5N2/PPP2PPP/R2QR1K1", "Nxf6+", "e4f6"],
    ["r2q1rk1/pp1n1pp1/2p1pbp1/6B1/3P4/5N2/PPP2PPP/R2QR1K1", "Bxf6", "e7f6"],
    ["r2q1rk1/pp1n1pp1/2p1pBp1/8/3P4/5N2/PPP2PPP/R2QR1K1", "Bxf6", "g5f6"],
    ["r2q1rk1/pp1n1p2/2p1ppp1/8/3P4/5N2/PPP2PPP/R2QR1K1", "gxf6", "g7f6"],
    ["r2q1rk1/pp1n1p2/2p1ppp1/8/2PP4/5N2/PP3PPP/R2QR1K1", "c4", "c2c4"],
    ["r2q1rk1/pp3p2/1np1ppp1/8/2PP4/5N2/PP3PPP/R2QR1K1", "Nb6", "d7b6"],
    ["r2q1rk1/pp3p2/1np1ppp1/8/2PP4/1P3N2/P4PPP/R2QR1K1", "b3", "b2b3"],
    ["r2q1r2/pp3pk1/1np1ppp1/8/2PP4/1P3N2/P4PPP/R2QR1K1", "Kg7", "g8g7"],
    ["r2q1r2/pp3pk1/1np1ppp1/2P5/3P4/1P3N2/P4PPP/R2QR1K1", "c5", "c4c5"],
    ["r2q1r2/pp3pk1/2p1ppp1/2Pn4/3P4/1P3N2/P4PPP/R2QR1K1", "Nd5", "b6d5"],
    ["r2q1r2/pp3pk1/2p1ppp1/2Pn4/3P3P/1P3N2/P4PP1/R2QR1K1", "h4", "h2h4"],
    ["r2q3r/pp3pk1/2p1ppp1/2Pn4/3P3P/1P3N2/P4PP1/R2QR1K1", "Rh8", "f8h8"],
    ["r2q3r/pp3pk1/2p1ppp1/2Pn4/3P3P/1P3NP1/P4P2/R2QR1K1", "g3", "g2g3"],
    ["r6r/pp1q1pk1/2p1ppp1/2Pn4/3P3P/1P3NP1/P4P2/R2QR1K1", "Qd7", "d8d7"],
    ["r6r/pp1q1pk1/2p1ppp1/2Pn4/3P3P/1P3NP1/P2Q1P2/R3R1K1", "Qd2", "d1d2"],
    ["r7/pp1q1pk1/2p1ppp1/2Pn3r/3P3P/1P3NP1/P2Q1P2/R3R1K1", "Rh5", "h8h5"],
    ["r7/pp1q1pk1/2p1ppp1/2Pn3r/3P2PP/1P3N2/P2Q1P2/R3R1K1", "g4", "g3g4"],
    ["r7/pp1q1pk1/2p2pp1/2Pnp2r/3P2PP/1P3N2/P2Q1P2/R3R1K1", "e5", "e6e5"],
    ["r7/pp1q1pk1/2p2pp1/2Pnp2P/3P3P/1P3N2/P2Q1P2/R3R1K1", "gxh5", "g4h5"],
    ["r7/pp3pk1/2p2pp1/2Pnp2P/3P2qP/1P3N2/P2Q1P2/R3R1K1", "Qg4+", "d7g4"],
    ["r7/pp3pk1/2p2pp1/2Pnp2P/3P2qP/1P3N2/P2Q1P2/R3RK2", "Kf1", "g1f1"],
    ["r7/pp3pk1/2p2pp1/2P1p2P/3P1nqP/1P3N2/P2Q1P2/R3RK2", "Nf4", "d5f4"],
    ["r7/pp3pk1/2p2pp1/2P1p2P/3P1QqP/1P3N2/P4P2/R3RK2", "Qxf4", "d2f4"],
    ["r7/pp3pk1/2p2pp1/2P4P/3P1pqP/1P3N2/P4P2/R3RK2", "exf4", "e5f4"],
    ["r7/pp3pk1/2p2pp1/2P4P/3P1pqP/1P6/P4P1N/R3RK2", "Nh2", "f3h2"],
    ["r7/pp3pk1/2p2pp1/2P4P/3P1p1P/1P5q/P4P1N/R3RK2", "Qh3+", "g4h3"],
    ["r7/pp3pk1/2p2pp1/2P4P/3P1p1P/1P5q/P4P1N/R3R1K1", "Kg1", "f1g1"],
    ["r7/pp3pk1/2p2pp1/2P4P/3P3P/1P3p1q/P4P1N/R3R1K1", "f3", "f4f3"],
    ["r7/pp3pk1/2p2pp1/2P4P/3P3P/1P3N1q/P4P2/R3R1K1", "Nxf3", "h2f3"],
    ["r7/pp3pk1/2p2pp1/2P4P/3P3P/1P3q2/P4P2/R3R1K1", "Qxf3", "h3f3"],
    ["r7/pp3pk1/2p2pp1/2P4P/3P3P/1P2Rq2/P4P2/R5K1", "Re3", "e1e3"],
    ["r7/pp3pk1/2p2pp1/2P4P/3P2qP/1P2R3/P4P2/R5K1", "Qg4+", "f3g4"],
    ["r7/pp3pk1/2p2pp1/2P4P/3P2qP/1P4R1/P4P2/R5K1", "Rg3", "e3g3"],
    ["r7/pp3pk1/2p2pp1/2P4P/3q3P/1P4R1/P4P2/R5K1", "Qxd4", "g4d4"],
    ["r7/pp3pk1/2p2pp1/2P4P/3q3P/1P4R1/P4P2/4R1K1", "Re1", "a1e1"],
    ["r7/pp3pk1/2p2pp1/2P4P/7q/1P4R1/P4P2/4R1K1", "Qxh4", "d4h4"],
    ["r7/pp3pk1/2p2pP1/2P5/7q/1P4R1/P4P2/4R1K1", "hxg6", "h5g6"],
    ["7r/pp3pk1/2p2pP1/2P5/7q/1P4R1/P4P2/4R1K1", "Rh8", "a8h8"],
    ["7r/pp3Pk1/2p2p2/2P5/7q/1P4R1/P4P2/4R1K1", "gxf7+", "g6f7"],
    ["7r/pp3k2/2p2p2/2P5/7q/1P4R1/P4P2/4R1K1", "Kxf7", "g7f7"],
    ["7r/pp3k2/2p2p2/2P5/7q/1P4R1/P4P2/4RK2", "Kf1", "g1f1"],
    ["7r/pp3k2/2p2p2/2P5/8/1P4R1/P4P2/4RK1q", "Qh1+", "h4h1"],
    ["7r/pp3k2/2p2p2/2P5/8/1P6/P4P2/4RKRq", "Rg1", "g3g1"],
    ["7r/pp3k2/2p2p2/2P5/8/1P5q/P4P2/4RKR1", "Qh3+", "h1h3"],
    ["7r/pp3k2/2p2p2/2P5/8/1P5q/P3KP2/4R1R1", "Ke2", "f1e2"],
    ["4r3/pp3k2/2p2p2/2P5/8/1P5q/P3KP2/4R1R1", "Re8+", "h8e8"],
    ["4r3/pp3k2/2p2p2/2P5/8/1P5q/P2K1P2/4R1R1", "Kd2", "e2d2"],
    ["3r4/pp3k2/2p2p2/2P5/8/1P5q/P2K1P2/4R1R1", "Rd8+", "e8d8"],
    ["3r4/pp3k2/2p2p2/2P5/8/1P5q/P1K2P2/4R1R1", "Kc2", "d2c2"],
    ["3r4/pp3k2/2p2p2/2P2q2/8/1P6/P1K2P2/4R1R1", "Qf5+", "h3f5"],
    ["3r4/pp3k2/2p2p2/2P2q2/8/1P6/PK3P2/4R1R1", "Kb2", "c2b2"],
    ["8/pp3k2/2p2p2/2P2q2/8/1P6/PK1r1P2/4R1R1", "Rd2+", "d8d2"],
    ["8/pp3k2/2p2p2/2P2q2/8/KP6/P2r1P2/4R1R1", "Ka3", "b2a3"],
    ["8/pp3k2/2p2p2/2q5/8/KP6/P2r1P2/4R1R1", "Qxc5+", "f5c5"],
    ["8/pp3k2/2p2p2/2q5/1P6/K7/P2r1P2/4R1R1", "b4", "b3b4"],
    ["8/pp3k2/2p2p2/8/1P6/K1q5/P2r1P2/4R1R1", "Qc3+", "c5c3"],
    ["8/pp3k2/2p2p2/8/KP6/2q5/P2r1P2/4R1R1", "Ka4", "a3a4"],
    ["8/pp3k2/2p2p2/8/KP6/2q5/r4P2/4R1R1", "Rxa2#", "d2a2"],
  ];
  const pieces = {
    K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙",
    k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟",
  };
  const board = document.getElementById("gameBoard");
  const status = document.getElementById("gameStatus");
  const seek = document.getElementById("gameSeek");
  const back = document.getElementById("gameBack");
  const next = document.getElementById("gameNext");
  const last = positions.length - 1;

  const squares = Array.from({ length: 64 }, (_, index) => {
    const file = index % 8;
    const rank = 8 - Math.floor(index / 8);
    const square = document.createElement("span");
    square.className = "game-square";
    square.classList.toggle("is-dark", (file + rank) % 2 !== 0);
    square.dataset.square = "abcdefgh"[file] + rank;

    const piece = document.createElement("span");
    piece.className = "game-piece";
    square.appendChild(piece);
    if (rank === 1) square.dataset.file = "abcdefgh"[file];
    if (file === 0) square.dataset.rank = rank;

    board.appendChild(square);
    return { square, piece };
  });

  function showPosition(index) {
    const [placement, move, coordinates = ""] = positions[index];
    const layout = placement.replaceAll("/", "").replace(/[1-8]/g, (count) => " ".repeat(Number(count)));
    const from = coordinates.slice(0, 2);
    const to = coordinates.slice(2);
    const moveNumber = Math.ceil(index / 2);
    const turn = index % 2 ? "." : "...";
    const note = index === 43
      ? "The World took the rook."
      : index === last ? "Checkmate with Levy’s other rook." : "";
    const description = index === 0 ? "Starting position" : moveNumber + turn + " " + move;

    squares.forEach(({ square, piece }, squareIndex) => {
      const symbol = layout[squareIndex];
      piece.textContent = pieces[symbol] ?? "";
      piece.classList.toggle("is-white", symbol !== " " && symbol === symbol.toUpperCase());
      square.classList.toggle("is-move", square.dataset.square === from || square.dataset.square === to);
      square.classList.toggle("is-mate", index === last && symbol === "K");
    });

    status.textContent = [description, note].filter(Boolean).join(" · ");
    board.setAttribute("aria-label", index === 0 ? "Chessboard, starting position" : "Chessboard after " + description);
    seek.value = index;
    seek.setAttribute("aria-valuetext", description);
    back.disabled = index === 0;
    next.disabled = index === last;
  }

  seek.max = last;
  seek.addEventListener("input", () => showPosition(seek.valueAsNumber));
  back.addEventListener("click", () => showPosition(seek.valueAsNumber - 1));
  next.addEventListener("click", () => showPosition(seek.valueAsNumber + 1));
  document.getElementById("gameSacrifice").addEventListener("click", () => showPosition(43));
  document.getElementById("gameMate").addEventListener("click", () => showPosition(last));
  showPosition(0);
})();
