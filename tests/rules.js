// Reglas (perft) y legalidad de las 37 partidas
const Core=require('../src/core.js'),LIB=require('../src/games.js'),c=Core();let bad=0;
for(const [f,d,n] of [[c.START,4,197281],['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1',3,97862],['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1',5,674624],['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1',4,422333]]){c.load(f);const r=c.perft(d);if(r!==n){bad++;console.log('perft',f,r,n)}}
for(const g of LIB){c.load(c.START);for(const s of g.m.split(' ')){const m=c.parse(s);if(!m||c.san(m)!==s){bad++;console.log('partida',g.w,g.b,s);break}c.make(m)}}
console.log(bad?'FALLOS: '+bad:'OK: reglas y '+LIB.length+' partidas');process.exit(bad?1:0);
