#!/usr/bin/env python3
"""Mide el motor propio contra Stockfish con UCI_Elo. Uso: calibrar.py motor stockfish partidas "n s m" elo [elo...]"""
import subprocess,sys,random,math,threading,queue
import chess
MOT,SF,G,LV=sys.argv[1],sys.argv[2],int(sys.argv[3]),sys.argv[4];ELOS=list(map(int,sys.argv[5:]))
class E:
    def __init__(s,c):s.p=subprocess.Popen(c,stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True,bufsize=1)
    def w(s,x):s.p.stdin.write(x+'\n');s.p.stdin.flush()
    def go(s,mv,g):
        s.w('position startpos moves '+' '.join(mv));s.w(g)
        while 1:
            l=s.p.stdout.readline()
            if not l:raise SystemExit('motor caído '+' '.join(mv))
            if l.startswith('bestmove'):return l.split()[1]
def ini(r):
    b=chess.Board()
    for _ in range(6):
        l=list(b.legal_moves);b.push(r.choice(l))
        if b.is_game_over():return ini(r)
    return b
def run(q,out,n):
    a=E([MOT,'uci']);b=E([SF]);a.w('level '+LV)
    while 1:
        try:elo,g=q.get_nowait()
        except queue.Empty:a.p.kill();b.p.kill();return
        b.w('setoption name UCI_LimitStrength value true');b.w(f'setoption name UCI_Elo value {elo}');b.w('ucinewgame');a.w('ucinewgame')
        # apertura equilibrada: 6 medias jugadas al azar que Stockfish valore por debajo de 1 peón
        r=random.Random(elo*1000+g//2)
        while 1:
            B=ini(r);b.w('position fen '+B.fen());b.w('go depth 8');cp=0
            while 1:
                l=b.p.stdout.readline()
                if ' score cp ' in l:cp=int(l.split(' score cp ')[1].split()[0])
                elif ' score mate ' in l:cp=9999
                if l.startswith('bestmove'):break
            if abs(cp)<90:break
        while not B.is_game_over(claim_draw=True) and B.ply()<300:
            mv=[m.uci() for m in B.move_stack];B.push_uci(a.go(mv,'go') if (B.turn==chess.WHITE)==(g%2==0) else b.go(mv,'go movetime 60'))
        res=B.result(claim_draw=True);s={'1-0':1,'0-1':0}.get(res,.5);out.append((elo,s if g%2==0 else 1-s))
q=queue.Queue();out=[]
for e in ELOS:
    for g in range(G):q.put((e,g))
T=[threading.Thread(target=run,args=(q,out,i)) for i in range(4)];[t.start() for t in T];[t.join() for t in T]
for e in ELOS:
    s=[x for k,x in out if k==e];m=sum(s)/len(s);c=min(.985,max(.015,m));print(f'RESULTADO nivel [{LV}] contra {e}: {m*100:.0f}% en {len(s)} -> Elo {e-400*math.log10(1/c-1):.0f}',flush=True)
