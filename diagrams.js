/* ---------- diagrams ----------
   Drawn in code so they stay sharp on a projector and work in dark mode. A card asks for one with "name:part". */
function diagram(id){
  const [n,p]=id.split(":");
  const T=(x,y,t,o="")=>`<text x="${x}" y="${y}" ${o}>${t}</text>`,
    L=(d,o="")=>`<path d="${d}" ${o}/>`, F='class="f"',H='class="h"',W='class="w"',
    C=(x,y,r,o="")=>`<circle cx="${x}" cy="${y}" r="${r}" ${o}/>`,
    E=(x,y,a,b,o="")=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" ${o}/>`,
    R=(x,y,w,h,o="",r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${o}/>`,
    M=(x,y,a,b,l=p)=>`<path d="M${a} ${b}L${x} ${y}" class="ld"/>${C(x,y,3.5,'class="dot"')}${C(a,b,14,'class="lab"')}${T(a,b+6.500,l,'class="lt" text-anchor="middle"')}`,
    arrow=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),q=(x,y,s)=>`M${x} ${y}l${(-9*Math.cos(a-.45)*s).toFixed(1)} ${(-9*Math.sin(a-.45)*s).toFixed(1)}M${x} ${y}l${(-9*Math.cos(a+.45)*s).toFixed(1)} ${(-9*Math.sin(a+.45)*s).toFixed(1)}`;return L(`M${x1} ${y1}L${x2} ${y2}${q(x2,y2,1)}${q(x1,y1,-1)}`,'class="ar"')},
    axes=(xl,yl)=>L("M46 14V160H286")+T(166,196,xl,'text-anchor="middle"')+T(-87,-4,yl,'text-anchor="middle" transform="rotate(-90)"'),
    tick=(xs,ys)=>xs.map(([x,t])=>L(`M${x} 160v5`)+T(x,177,t,'text-anchor="middle" class="s"')).join("")+ys.map(([y,t])=>L(`M46 ${y}h-5M46 ${y}H286`,'class="g"')+T(38,y+4,t,'text-anchor="end" class="s"')).join("");
  const mito=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})">${E(0,0,20,10,H)}${L("M-13 0l5-5 5 9 5-9 5 9 4-5")}</g>`;
  const S={
  animal:()=>L("M24 96C18 48 70 18 118 24C178 24 218 60 212 106C206 152 152 172 100 164C54 158 30 136 24 96Z",F)+C(112,92,27,H)+C(118,96,7,'class="d"')+mito(172,72,20)+mito(66,124,-25)+[[150,130],[159,135],[166,128],[60,76],[68,70],[76,78],[118,140],[126,146]].map(a=>C(...a,2.6,'class="d"')).join("")+
    ({A:M(108,84,262,30),B:M(212,104,266,104),C:M(116,44,240,20),D:M(180,74,264,60),E:M(159,135,262,162)})[p],
  plant:()=>R(18,18,206,154,'class="f2"',8)+R(26,26,190,138,F,5)+R(74,54,104,76,W,24)+C(49,60,15,H)+C(52,62,4,'class="d"')+[[100,40],[150,40],[196,62],[196,116],[150,148],[92,148],[48,128]].map(([x,y])=>E(x,y,14,7,H)+L(`M${x-8} ${y}h16`)).join("")+
    ({A:M(221,150,268,162),B:M(200,64,268,40),C:M(150,92,268,100)})[p],
  bact:()=>R(22,46,176,96,F,46)+L("M60 92c-8-28 22-34 34-18s18-14 34-6 4 26 20 26 10 28-10 24-18-12-32-2-40 6-46-24Z")+C(162,74,8)+C(170,114,7)+L("M198 94c12-16 20 16 32 0s18 16 28 2")+
    ({A:M(128,70,150,20),B:M(165,67,232,30),C:M(246,100,262,152)})[p],
  heart:()=>L("M60 58C60 34 96 30 134 42C172 30 210 34 210 60C222 104 188 156 138 182C84 160 48 106 60 58Z",'class="f2"')+L("M72 62C76 48 104 44 126 54V88H72Z",W)+L("M144 54C164 44 194 48 198 62V88H144Z",W)+L("M74 100H126V160C100 146 80 124 74 100Z",W)+L("M150 100H186C182 122 168 142 150 156Z",W)+T(196,188,"Seen from the front",'class="s"')+
    ({A:M(96,72,26,40),B:M(100,116,26,118),C:M(176,70,256,40),D:M(166,118,256,128)})[p],
  leaf:()=>{let s="";for(let i=0;i<6;i++)s+=R(18+i*36,18,36,18,W,3);for(let i=0;i<9;i++){s+=R(18+i*24,36,24,54,F,8);for(const y of [48,62,76])s+=E(25+i*24,y,3,5,'class="d"')+E(35+i*24,y,3,5,'class="d"')}
    s+=[[36,108],[74,104],[112,112],[152,104],[192,108],[56,130],[176,132],[216,128],[94,134]].map(([x,y])=>E(x,y,17,11,F)+C(x-6,y,2.6,'class="d"')+C(x+6,y+1,2.6,'class="d"')).join("");
    for(const x of [18,54,174,210])s+=R(x,152,x==210?24:36,16,W,3);s+=L("M90 160c4-14 26-12 28 0-4 10-24 10-28 0Z",H)+L("M130 160c4-12 24-14 30 0-6 10-26 10-30 0Z",H);
    return s+({A:M(214,27,268,24),B:M(222,64,270,68),C:M(216,128,270,118),D:M(124,160,268,172)})[p]},
  eye:()=>C(132,98,72,W)+L("M74 56C48 72 48 124 74 140",F)+L("M84 48V78M84 118V148",'class="k"')+E(100,98,12,28,H)+L("M100 70L104 34M100 126L104 162")+L("M150 32A70 70 0 0 1 150 164",'class="k2"')+L("M196 84l44-8M196 116l44 8")+L("M240 76q6 24 0 48")+
    ({A:M(55,98,20,60),B:M(84,62,44,20),C:M(100,96,34,166),D:M(186,60,226,26),E:M(228,100,270,152)})[p],
  shell:()=>{const a=p.split(".").map(Number);let s=C(150,95,9,'class="d"');a.forEach((n,i)=>{const r=32+i*24;s+=C(150,95,r);for(let k=0;k<n;k++){const pair=Math.floor(k/2),t=(n<=2?k*Math.PI:n<=4?k*Math.PI/2:pair*Math.PI/2+(k%2?.16:-.16)*(2.2-i*.4))-Math.PI/2;const x=150+r*Math.cos(t),y=95+r*Math.sin(t);s+=`<path d="M${(x-4).toFixed(1)} ${(y-4).toFixed(1)}l8 8m0-8l-8 8" class="ar"/>`}});return s},
  prof:()=>{const endo=p==="endo",a=endo?128:96,b=endo?84:138;return axes("Progress of reaction","Energy")+L(`M58 ${a}H98C124 ${a} 130 34 156 34S190 ${b} 214 ${b}H280`,'class="cv"')+T(60,a+17,"Reactants",'class="s"')+T(278,b+(endo?-8:17),"Products",'text-anchor="end" class="s"')+
    (p==="A"?L("M98 96H164",'class="ds"')+arrow(156,96,156,38)+C(136,70,13,'class="lab"')+T(136,76,"A",'class="lt" text-anchor="middle"'):p==="B"?L("M98 96H262",'class="ds"')+arrow(246,96,246,137)+C(270,112,13,'class="lab"')+T(270,118,"B",'class="lt" text-anchor="middle"'):"")},
  cell:()=>L("M62 70V170Q62 178 70 178H222Q230 178 230 170V70")+R(63,100,166,77,'class="fl"',6)+R(98,56,14,98,H)+R(180,56,14,98,H)+L("M105 56V22H126M187 56V22H166")+L("M126 9V35M133 15.500V28.500M159 9V35M166 15.500V28.500")+L("M133 22H159",'class="dsh"')+T(116,15,"+",'text-anchor="middle"')+
    ({A:M(105,76,32,48),B:M(187,76,262,48),C:M(146,140,264,146)})[p],
  chrom:()=>p==="rf"?R(80,8,90,172,W,2)+L("M80 160H170M80 24H170",'class="ds"')+C(125,58,8,'class="d"')+arrow(192,160,192,25)+T(200,98,"8.0 cm")+arrow(66,160,66,58)+T(2,112,"6.0 cm")+T(176,20,"Solvent front",'class="s"')+T(176,176,"Start line",'class="s"')
    :R(70,8,160,172,W,2)+L("M70 156H230M70 24H230",'class="ds"')+C(112,70,8,'class="d"')+C(188,48,8,'class="d"')+C(188,88,8,'class="d"')+C(188,122,8,'class="d"')+T(112,174,"X",'text-anchor="middle"')+T(188,174,"Y",'text-anchor="middle"'),
  dist:()=>C(62,128,32,W)+L("M32 138A32 32 0 0 0 92 138Z",'class="fl"')+R(53,40,18,59,W)+L("M71 54L212 112M71 68L206 124")+L("M100 54L194 92L184 116L90 78Z",F)+L("M62 14V60",'class="k"')+L("M230 134V176H270V134")+R(231,158,38,17,'class="fl"')+L("M206 124Q222 126 236 150M212 112Q238 116 244 146")+L("M48 178l14-14 14 14",'class="ar"')+T(96,184,"Heat",'class="s"')+
    ({A:M(146,86,190,40),B:M(62,24,112,20)})[p],
  /* circuit symbols follow the AQA specification sheet: change them only to match AQA */
  sym:()=>{const X=150,Y=95,wire=(a,b)=>L(`M24 ${Y}H${a}M${b} ${Y}H276`),box=(w=92,h=36)=>R(X-w/2,Y-h/2,w,h,W),ring=(r=42)=>C(X,Y,r,W),
      head=(x,y,a,n=13)=>`<path d="M${x} ${y}L${(x-n*Math.cos(a-.36)).toFixed(1)} ${(y-n*Math.sin(a-.36)).toFixed(1)}L${(x-n*Math.cos(a+.36)).toFixed(1)} ${(y-n*Math.sin(a+.36)).toFixed(1)}Z" class="dk"/>`,
      line=(x1,y1,x2,y2,n)=>L(`M${x1} ${y1}L${x2} ${y2}`)+head(x2,y2,Math.atan2(y2-y1,x2-x1),n),
      dio=ring()+L(`M24 ${Y}H276M130 ${Y-23}V${Y+23}L172 ${Y}ZM172 ${Y-23}V${Y+23}`),
      meter=l=>wire(108,192)+ring()+T(X,Y+11,l,'text-anchor="middle" class="mt"');
    return `<g class="big">`+({
      lamp:()=>wire(108,192)+ring()+L(`M${X-29.7} ${Y-29.7}L${X+29.7} ${Y+29.7}M${X+29.7} ${Y-29.7}L${X-29.7} ${Y+29.7}`),
      led:()=>dio+line(186,46,214,18,11)+line(204,60,232,32,11), diode:()=>dio,
      ldr:()=>ring()+L(`M24 ${Y}H122M178 ${Y}H276`)+box(56,18)+line(84,26,112,52,11)+line(68,42,96,68,11),
      therm:()=>wire(104,196)+box()+L("M108 136H136L188 50"), var:()=>wire(104,196)+box()+line(110,138,196,46,18),
      fuse:()=>wire(104,196)+box()+L(`M104 ${Y}H196`), res:()=>wire(104,196)+box(),
      open:()=>wire(103,197)+C(110,Y,7,W)+C(190,Y,7,W)+L("M116 99L186 138"), closed:()=>wire(103,197)+C(110,Y,7,W)+C(190,Y,7,W)+L("M117 94L188 88"),
      cell:()=>wire(142,158)+L(`M142 ${Y-34}V${Y+34}M158 ${Y-17}V${Y+17}`)+T(124,Y-16,"+",'text-anchor="middle"'),
      batt:()=>wire(102,198)+L(`M102 ${Y-34}V${Y+34}M118 ${Y-17}V${Y+17}M182 ${Y-34}V${Y+34}M198 ${Y-17}V${Y+17}`)+L(`M118 ${Y}H182`,'class="dsh"')+T(84,Y-16,"+",'text-anchor="middle"'),
      volt:()=>meter("V"), amm:()=>meter("A")
    })[p]()+"</g>"},
  plug:()=>L("M64 20H236L250 60V150Q250 172 226 172H74Q50 172 50 150V60Z",F)+R(140,30,20,34,W,3)+R(74,100,20,34,W,3)+R(206,100,20,34,W,3)+R(208,62,16,34,H,3)+L("M150 64V182",'class="k"')+L("M84 134Q90 160 140 170V186",'class="k"')+L("M216 134Q212 160 160 170V186",'class="k"')+T(232,82,"Fuse",'class="s"')+
    ({A:M(150,88,112,72),B:M(206,151,272,166),C:M(93,151,28,166)})[p],
  heat:()=>axes("Time","Temperature")+L("M52 150L88 122H142L196 58H252L276 34",'class="cv"')+(p==="A"?M(115,122,115,84):M(224,58,224,96)),
  decay:()=>axes("Time in hours","Activity in Bq")+tick([[46,0],[106,5],[166,10],[226,15],[286,20]],[[20,800],[55,600],[90,400],[125,200]])+L("M46 20C66 58 86 77 106 90S146 118 166 125S206 139 226 142.500S266 149.500 286 151.250",'class="cv"'),
  spring:()=>axes("Extension in m","Force in N")+tick([[46,0],[142,"0.02"],[238,"0.04"],[286,"0.05"]],[[36,10],[85,6],[109.600,4],[60.600,8],[134.800,2]])+L("M46 160L286 36",'class="cv"'),
  dt:()=>axes("Time in s","Distance in m")+tick([[46,0],[126,10],[206,20],[286,30]],[[40,60],[80,40],[120,20]])+L("M46 160L206 40H286",'class="cv"'),
  vt:()=>axes("Time in s","Velocity in m/s")+tick([[46,0],[94,2],[142,4],[190,6],[238,8],[286,10]],[[40,12],[80,8],[120,4]])+L("M46 160L142 40H286",'class="cv"'),
  wave:()=>L("M16 95H288",'class="ds"')+L(`M20 95${Array.from({length:53},(_,i)=>`L${20+i*5} ${(95-50*Math.sin(i*5*Math.PI/50)).toFixed(1)}`).join("")}`,'class="cv"')+(p==="A"?arrow(145,95,145,46)+C(168,62,13,'class="lab"')+T(168,68,"A",'class="lt" text-anchor="middle"'):L("M45 45V18M145 45V18",'class="ds"')+arrow(46,26,144,26)+C(95,26,13,'class="lab"')+T(95,32,"B",'class="lt" text-anchor="middle"'))
  };
  S.circ=()=>{const am=(x,y,l,t="")=>C(x,y,15,W)+T(x,y+6,l,'text-anchor="middle"')+(t?T(x,y+32,t,'text-anchor="middle" class="s"'):"");const bat=(x,y)=>L(`M${x-20} ${y-13}v26M${x-13} ${y-6.5}v13M${x+13} ${y-13}v26M${x+20} ${y-6.5}v13`)+L(`M${x-13} ${y}h26`,'class="dsh"')+T(x-28,y-5,"+",'text-anchor="middle" class="s"');
    return p==="par"?L("M130 24H40V172H260V24H170M40 100H260")+bat(150,24)+R(170,90,50,20,W)+R(170,162,50,20,W)+am(40,62,"A","").replace(">A<",">A<")+am(108,100,"A","2 A")+am(108,172,"A","")+T(62,67,"5 A",'class="s"')+T(128,160,"?",'class="q"')
      :L("M130 30H40V120H260V30H170M70 120V166H85M115 166H132V120M168 120V166H185M215 166H232V120")+bat(150,30)+T(150,62,"12 V",'text-anchor="middle" class="s"')+R(76,110,50,20,W)+R(174,110,50,20,W)+am(100,166,"V")+am(200,166,"V")+T(100,103,"8 V",'text-anchor="middle" class="s"')+T(200,103,"?",'text-anchor="middle" class="q"')};
  return `<svg class="dg" viewBox="${/^(heat|prof|decay|spring|dt|vt)$/.test(n)?"-18 2 320 202":"0 0 300 196"}" aria-hidden="true">${S[n]()}</svg>`;
}
