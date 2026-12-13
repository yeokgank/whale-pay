"""웨일페이 이모지 생성기. 실행: python3 design/emoji/build.py
규칙: 48x48, 외곽선 없음, 같은 색 2~3단계 면, 정면 시점, 흰 기호, 오른쪽 아래 배지."""
from pathlib import Path
OUT = Path(__file__).parent
SITE = OUT.parents[1] / 'site/v2/images/emoji'  # 배포용 사본
G,GL,GD='#14BFA6','#6FDECB','#008678'
B,BL,BD='#3D8BFF','#A9CFFF','#1F5FE0'
S='#5CC4FF'; Y,YD,YB='#FFB92E','#E08F00','#A85F00'
R,RD='#F86D62','#D9483F'; V,VD='#A283F2','#7C5AD9'
N,ND,NL,K='#C3C9D4','#98A0AF','#E6EAF0','#3E454D'; W='#fff'
def r(x,y,w,h,f,q=0,x2=''): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{q}" fill="{f}"{x2}/>'
def c(x,y,q,f): return f'<circle cx="{x}" cy="{y}" r="{q}" fill="{f}"/>'
def p(d,f,x=''): return f'<path d="{d}" fill="{f}"{x}/>'
def l(d,f,w): return f'<path d="{d}" fill="none" stroke="{f}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'
def ci(x,y,q,f=W):
    a,g=x-1.25*q,q/9
    return p(f'M{a:g} {y-g:g}a{q:g} {q:g} 0 0 1 {2*q:g} 0zM{a+q/2:g} {y+g:g}a{q:g} {q:g} 0 0 0 {2*q:g} 0z',f)
def badge(f,body): return c(37,37,11,W)+c(37,37,9,f)+body
COIN=badge(Y,ci(37,37,4.6))
OK=badge(G,l('M33 37.200l2.900 2.900 5.200-5.600',W,2.6))
doc=r(8,4,29,39,NL,3.5)+r(8,4,29,8,BL,3.5)+r(8,8,29,4,BL)
E=[
('home','임대료',r(33,9,5,10,RD,1)+r(9,20,30,23,'#FFE3B8',2.5)+p('M21.800 6.300a3.400 3.400 0 0 1 4.400 0L43.500 21.500a2.300 2.300 0 0 1-1.500 4H6a2.300 2.300 0 0 1-1.500-4z',R)+r(19.5,30,9,13,YD,1.5)+c(26,37,1,W)),
('worker','인건비',p('M7 45a17 11 0 0 1 34 0z',G)+p('M20 35h8v4a4 4 0 0 1-8 0z','#F5B98E')+c(24,25,12,'#FFD3B3')+p('M10.500 21a13.500 14 0 0 1 27 0z',Y)+r(21,5.5,6,13,YD,3)+r(7,18.5,34,4.5,YD,2.25)+c(19.5,27,1.5,K)+c(28.5,27,1.5,K)+l('M21 31.500q3 2.500 6 0',RD,1.6)),
('building','관리비',r(27,17,16,26,BD,2.5)+r(6,5,24,38,B,3)+''.join(r(x,y,5,5,W,1) for x in(11,20) for y in(11,20))+''.join(r(34,y,5,4,BL,1) for y in(23,31))+r(14,31,8,12,BD,1.5)),
('box','매입대금',r(6,15,36,28,'#E3A968',3)+r(4,7,40,11,'#C6864A',2.5)+r(19.5,7,9,17,'#FFE3B8')+r(10,34,10,4,W,1)),
('edu','학원비',p('M11 21v12c0 4 5.800 7 13 7s13-3 13-7V21z',B)+p('M22.600 7.600a3.400 3.400 0 0 1 2.800 0L45 16.700a1.500 1.500 0 0 1 0 2.700L25.400 28.500a3.400 3.400 0 0 1-2.800 0L3 19.400a1.500 1.500 0 0 1 0-2.700z',BD)+l('M24 18l17 5v8',Y,2.2)+r(38.5,30,5,8,Y,1.5)),
('school','학교공과금',r(23,3,2,10,ND)+p('M25 3h9l-2.500 3 2.500 3h-9z',R)+r(4,22,40,21,'#FFE3B8',2)+r(4,20,40,4,YD,1)+p('M13 43V20.500L22.600 12a2 2 0 0 1 2.800 0L35 20.500V43z',Y)+c(24,23,4.2,W)+l('M24 21v2.200l1.500 1',K,1.2)+r(20,32,8,11,YB,1.5)+r(7,29,4,6,S,.8)+r(37,29,4,6,S,.8)),
('deposit','보증금',r(9,38,6,5,K,1.5)+r(29,38,6,5,K,1.5)+r(5,6,36,34,ND,4)+r(9,10,28,26,N,2.5)+c(21,23,7.500,W)+c(21,23,3,ND)+l('M21 15.500v3M21 27.500v3M13.500 23h3M25.500 23h3',ND,1.8)+COIN),
('interior','인테리어',r(9,38,4,6,YB,1.5)+r(35,38,4,6,YB,1.5)+r(8,10,32,24,V,7)+r(23,10,2,20,VD)+r(9,26,30,13,VD,2)+r(3,20,10,20,V,5)+r(35,20,10,20,V,5)),
('moving','이사',r(2,9,27,27,G,3)+r(2,29,27,7,GD,2)+p('M31 16h7a3 3 0 0 1 2.600 1.500l4.800 8.300a4 4 0 0 1 .600 2V33a3 3 0 0 1-3 3H31z',GL)+p('M34 19.500h3.500l4 7H34z',W)+ci(15.5,19,5)+''.join(c(x,37,5.5,K)+c(x,37,2.2,N) for x in(12,36))),
('cleaning','청소비',r(16,14,9,9,ND,1)+p('M14 21h13l4.500 8a4 4 0 0 1 .500 2v9a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4v-9a4 4 0 0 1 .500-2z',S)+p('M9 34h23v6a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4z',B)+p('M27 13h4c0 4 1 6 3.500 8.500l-2.500 2C28.500 21 27 18 27 13z',RD)+p('M12 5h18a5 5 0 0 1 5 5v5H12a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z',R)+r(35,8,3,5,RD,1)+r(14,27,9,4,W,2)+c(42,6,1.8,BL)+c(42,14.500,1.8,BL)+c(46,10.300,1.8,BL)),
('broker','중개수수료',f'<g transform="rotate(45 24 24)">{r(21,20,6,27,YD,2)}{r(26,35,6,4,YD,1)}{r(26,41,8,4,YD,1)}<path d="M24-1a12.500 12.500 0 1 0 0 25 12.500 12.500 0 0 0 0-25zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8z" fill="{Y}" fill-rule="evenodd"/></g>'),
('card','카드 결제',r(3,9,42,30,B,4.5)+r(3,15,42,6.5,BD)+r(8,28,9,6.5,Y,1.5)+ci(36,31,4.2)),
('cards','나눠 결제',r(13,5,32,23,G,4)+r(13,10,32,5,GD)+r(1.5,15.5,37,27,W,5)+r(3,17,34,24,B,4)+r(3,22,34,5,BD)+r(7.5,32,7.500,5,Y,1.2)),
('send','송금',p('M44.500 4.500L3.500 20.300a1 1 0 0 0 0 1.900L15 27z',S)+p('M44.500 4.500L15 27l1.500 14.500L24 32z',BD)+p('M44.500 4.500L20.500 29.500 34.600 40a1.400 1.400 0 0 0 2.200-.800z',B)),
('schedule','예약 송금',r(6,8,34,33,NL,4)+p('M6 18v-6a4 4 0 0 1 4-4h26a4 4 0 0 1 4 4v6z',G)+r(13,4,4,8,GD,2)+r(29,4,4,8,GD,2)+''.join(c(x,y,2,N) for x in(13.5,21,28.5) for y in(24,30.5))+COIN),
('contract','계약 등록',doc+l('M13.500 19h18M13.500 25h12',N,2.4)+l('M13.500 35q2.500-5 4.500-1t5-1',BD,2)+f'<g transform="rotate(40 36 30)">{r(33,14,7,21,Y,1.5)}{r(33,14,7,5,R,1.5)}{p("M33 34h7l-3.500 7z","#FFE3B8")}{p("M35.300 38.600h2.400l-1.200 2.400z",K)}</g>'),
('review','서류 확인',r(6,6,33,38,YD,4)+r(10,11,25,29,W,2)+r(15,3,15,8,ND,2.5)+l('M15 19h15M15 25h11M15 31h6',N,2.4)+OK),
('fast','당일 송금',p('M27.500 3.500L8.600 25.600A1.500 1.500 0 0 0 9.800 28H21l-3.400 15.300c-.300 1.600 1.600 2.500 2.600 1.300L39.500 21.400a1.500 1.500 0 0 0-1.200-2.400H27.300l2.800-14.100c.300-1.600-1.600-2.600-2.600-1.400z',Y)+p('M21 28l-3.400 15.300c-.300 1.600 1.600 2.500 2.600 1.300L39.500 21.400a1.500 1.500 0 0 0-1.200-2.400z',YD)),
('no-consent','동의 불필요',doc+l('M13.500 19h18M13.500 25h18M13.500 31h8',N,2.4)+badge(G,l('M33 33.200l3.800 3.800-3.800 3.800M38 33.200l3.800 3.800-3.800 3.800',W,2.3))),
('coin','웨일 동전',c(24,24,20,YD)+c(24,23,19,Y)+ci(24,23,10)),
('whale','웨일',f'<g transform="scale(.4)">{p("M14 72a32 32 0 0 1 64 0c0 8 3 12 9 12s9-5 9-13V54h12v18a34 34 0 0 1-34 34H48a34 34 0 0 1-34-34z",B)}{p("M15 80h30c14 0 16 14 30 14h22a34 34 0 0 1-23 12H48a34 34 0 0 1-33-26z",BL)}<path fill="{BD}" transform="translate(102 58) scale(.85)" d="M0 0C0-14-8-21-21-21-21-8-14 0 0 0zM0 0C0-14 8-21 21-21 21-8 14 0 0 0z"/>{c(34,68,4.5,W)}{p("M46 8c6 8 9.500 13 9.500 18a9.500 9.500 0 0 1-19 0c0-5 3.500-10 9.500-18z",S)}</g>'),
('secure','안전 보관',p('M22.600 4.500a4 4 0 0 1 2.800 0l14 5A3 3 0 0 1 41.500 12v12c0 9.500-7 16-16 19.600a4 4 0 0 1-3 0C13.500 40 6.500 33.500 6.500 24V12a3 3 0 0 1 2.100-2.500z',G)+p('M24 4.300q.700 0 1.400.200l14 5A3 3 0 0 1 41.500 12v12c0 9.500-7 16-16 19.600q-.700.300-1.500.300z',GD)+r(16,21,16,13,W,2.5)+l('M19.500 21v-3.500a4.500 4.500 0 0 1 9 0V21',W,2.6)+c(24,27.5,2,GD)),
('coupon','이용료 혜택',p('M7 11h34a3 3 0 0 1 3 3v5.500a4.500 4.500 0 0 0 0 9V34a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-5.500a4.500 4.500 0 0 0 0-9V14a3 3 0 0 1 3-3z',R)+p('M31 11h10a3 3 0 0 1 3 3v5.500a4.500 4.500 0 0 0 0 9V34a3 3 0 0 1-3 3H31z',RD)+l('M14 30l9-12',W,2.6)+c(14,19.5,2.8,W)+c(23,28.5,2.8,W)),
('chat','1:1 상담',p('M18 16h23a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4h-1v5.500L33.500 38H18a4 4 0 0 1-4-4V20a4 4 0 0 1 4-4z',Y)+p('M8 5h23a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5H16l-7.500 6.500V28H8a5 5 0 0 1-5-5V10a5 5 0 0 1 5-5z',G)+''.join(c(x,16.5,2.2,W) for x in(12,19.5,27))),
('receipt','이용료',p('M9 6a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3v39l-5-3.500-5 3.500-5-3.500-5 3.500-5-3.500L9 45z',NL)+p('M9 6a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3v7H9z',G)+ci(24,8,3)+l('M15 20h18M15 26h18',N,2.4)+l('M15 34h6M27 34h6',BD,2.6)),
('installment','무이자 할부',r(5,7,34,33,NL,4)+p('M5 17v-6a4 4 0 0 1 4-4h26a4 4 0 0 1 4 4v6z',V)+r(12,3,4,8,VD,2)+r(28,3,4,8,VD,2)+r(10,22,7,6,V,1.5)+r(19,22,7,6,V,1.5)+r(28,22,7,6,N,1.5)+r(10,31,7,5,N,1.5)+badge(G,'<ellipse cx="37" cy="37" rx="3" ry="4.2" fill="none" stroke="#fff" stroke-width="2.4"/>')),
('bot','챗봇',r(22.5,4,3,9,ND,1.5)+c(24,5,3,Y)+r(2,22,8,11,BD,3)+r(38,22,8,11,BD,3)+r(6,11,36,31,B,10)+r(11,17,26,18,'#EAF3FF',8)+c(18.5,25,2.300,K)+c(29.5,25,2.300,K)+l('M21.500 30q2.500 2 5 0',K,1.6)),
('no-interest','이자 없음',c(21,23,18,YD)+c(21,22,17,Y)+l('M15 29l12-14',W,2.8)+c(15.5,17,3,W)+c(26.5,27,3,W)+badge(G,l('M37 32.500v8.500M33.200 37.500l3.800 3.800 3.800-3.800',W,2.4))),
('bank','받는 분 계좌',p('M22.500 4.800a3.200 3.200 0 0 1 3 0L43 14a2 2 0 0 1 1 1.800V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2.200A2 2 0 0 1 5 14z',B)+c(24,13,2.600,W)+r(8,20,32,17,BD)+''.join(r(x,22,5,15,BL,1) for x in(10.5,21.5,32.5))+r(4,37,40,7,B,2)),
('repeat','자동 반복',l('M8 22a16.500 16.500 0 0 1 28-9',G,4.5)+p('M40.500 6.500v12h-12z',G)+l('M40 26a16.500 16.500 0 0 1-28 9',B,4.5)+p('M7.500 41.500v-12h12z',B)+c(24,24,8.500,Y)+ci(24,24,4.2)),
('tools','공사',l('M36 12h5a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H26a2 2 0 0 0-2 2v5',ND,3)+r(5,5,32,14,R,3.5)+r(5,13,32,6,RD,3)+r(20,28,8,17,Y,3)+r(20,28,8,5,YD,2)),
('lock','전송 암호화',l('M15 22v-6a9 9 0 0 1 18 0v6',ND,4.5)+r(7,20,34,24,Y,5)+p('M7 34h34v5a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5z',YD)+c(24,29,3.200,W)+r(22.600,30,2.800,7,W,1.4)),
('id-none','주민번호 미수집',r(3,9,40,28,NL,4)+p('M3 16v-3a4 4 0 0 1 4-4h32a4 4 0 0 1 4 4v3z',B)+c(13,23,3.600,ND)+p('M6.500 33a6.500 5.500 0 0 1 13 0z',ND)+l('M24 23h13M24 29h6',N,2.4)+badge(R,l('M33.800 33.800l6.400 6.400M40.200 33.800l-6.400 6.400',W,2.4))),
]
OLD=dict(home='home',worker='worker',building='building',box='box',edu='edu',card='card',send='send',schedule='calendar')
def main():
    SITE.mkdir(parents=True, exist_ok=True)
    for k,n,b in E:
        for d in (OUT, SITE): (d/f'{k}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" role="img" aria-label="{n}">{b}</svg>\n')
    im=lambda k,w:f'<img src="{k}.svg" width="{w}" alt="">'
    grid=lambda a:''.join(f'<li>{im(k,64)}<b>{n}</b></li>' for k,n,_ in a)
    names={k:n for k,n,_ in E}
    cmp=''.join(f'<li>{im(k,44)}{im(k,24)}{im(k,16)}<b>{names[k]}</b></li>' for k in OLD)
    use=''.join(f'<div class="row"><span>{im(k,26)}</span><p><b>{names[k]}</b>{t}</p><strong>{a}</strong></div>' for k,t,a in(('home','OO상가 임대인','1,650,000원'),('worker','직원 2명','2,100,000원'),('box','OO유통','480,000원')))
    (OUT/'index.html').write_text(f'''<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>웨일페이 이모지</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css">
<style>*{{box-sizing:border-box;margin:0;padding:0}}body{{padding:24px;background:#F6F7F9;color:#191B1F;font-family:Pretendard,sans-serif;display:grid;gap:16px;max-width:1440px;margin:auto}}section{{background:#fff;border-radius:20px;padding:24px}}h2{{font-size:18px;margin-bottom:16px}}ul{{list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:20px 8px}}li{{display:grid;justify-items:center;gap:10px;font-size:13px}}li b{{font-weight:500;color:#606874}}.two{{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px}}.row{{display:flex;align-items:center;gap:14px;padding:9px 0}}.row span{{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#F0F2F5}}.row p{{flex:1;font-size:13px;color:#717886}}.row p b{{display:block;font-size:16px;color:#272A30}}.small li{{display:flex;align-items:center;justify-content:center}}</style>
<section><h2>비용 11가지</h2><ul>{grid(E[:11])}</ul></section><section><h2>서비스 {len(E)-11}가지</h2><ul>{grid(E[11:])}</ul></section>
<div class="two"><section><h2>목록에 넣었을 때</h2>{use}</section><section><h2>작은 크기 (44 · 24 · 16px)</h2><ul class="small" style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr))">{cmp}</ul></section></div></html>''')
main()
