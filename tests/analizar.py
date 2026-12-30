#!/usr/bin/env python3
"""Analiza la biblioteca con Stockfish. Uso: analizar.py stockfish ms parte partes < jugadas.txt  (una partida por línea, en UCI)"""
import sys,chess,chess.engine
from concurrent.futures import ThreadPoolExecutor
SF,MS,K,N=sys.argv[1],int(sys.argv[2])/1000,int(sys.argv[3]),int(sys.argv[4])
G=[(i,l.split()) for i,l in enumerate(sys.stdin) if l.strip() and i%N==K]
def sc(x):
    v=x.white()
    if v.is_mate():return 10000 if v.mate()>0 or v==chess.engine.MateGiven else -10000
    return max(-9900,min(9900,v.score()))
def one(a):
    i,mv=a;e=chess.engine.SimpleEngine.popen_uci(SF);e.configure({'Threads':1,'Hash':128});b=chess.Board();o=[]
    for k in range(len(mv)+1):
        if b.is_checkmate():o.append(str(-10000 if b.turn else 10000))
        elif b.is_stalemate() or b.is_insufficient_material():o.append('0')
        else:
            r=e.analyse(b,chess.engine.Limit(time=MS),multipv=2,game=i);s=f"{sc(r[0]['score'])}{r[0]['pv'][0].uci()}"
            if len(r)>1:s+=f"/{sc(r[1]['score'])}"
            o.append(s)
        if k<len(mv):b.push_uci(mv[k])
    e.quit();print(f'PARTIDA {i} '+' '.join(o),flush=True)
with ThreadPoolExecutor(4) as p:list(p.map(one,G))
