(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();const Qt=4e3,$e=161,Jn=Qt/($e-1),Fn=[{x:2180,y:3980},{x:2140,y:3500},{x:2110,y:3e3},{x:2070,y:2450},{x:2080,y:1950},{x:2220,y:1450},{x:2380,y:950},{x:2500,y:450},{x:2580,y:0}],Tr=[{x:1180,y:3450},{x:1460,y:3060},{x:1740,y:2740},{x:2070,y:2450}],br=[{x:3060,y:2560},{x:2740,y:2300},{x:2420,y:2100},{x:2080,y:1950}],dh=[{id:"main-stream",nameThai:"คลองบาเจาะ (ลำน้ำสายหลัก)",isMain:!0,points:Fn},{id:"west-trib",nameThai:"ห้วยน้ำใส (ลำน้ำสาขาตะวันตก)",isMain:!1,points:Tr},{id:"east-trib",nameThai:"ห้วยผาหินปูน (ลำน้ำสาขาตะวันออก)",isMain:!1,points:br}],uh=[{id:"nw-ridge",nameThai:"สันเขาสันกาลาคีรี (ตะวันตกเฉียงเหนือ)",points:[{x:420,y:3720},{x:860,y:3320},{x:1080,y:2780},{x:920,y:2200},{x:1160,y:1620}]},{id:"ne-ridge",nameThai:"สันเขาผาหินปูนถ้ำคีรี (ตะวันออกเฉียงเหนือ)",points:[{x:3650,y:3650},{x:3250,y:3220},{x:3020,y:2820}]}],vs=[{id:"village-start",nameThai:"หมู่บ้านคลองบาเจาะ (จุดเริ่มต้นอพยพ)",shortLabel:"หมู่บ้านคลองบาเจาะ",x:2150,y:1120,category:"village",descriptionThai:"ชุมชนริมลุ่มน้ำคลองบาเจาะ พื้นที่ต่ำเสี่ยงน้ำป่าไหลหลากในฤดูฝน"},{id:"shelter-goal",nameThai:"จุดปลอดภัยเนินโรงเรียนบนสันเขา",shortLabel:"จุดปลอดภัย (เป้าหมาย)",x:920,y:2200,category:"shelter",descriptionThai:"ลานอเนกประสงค์บนเนินสูง ระดับความสูง ~220 ม. พ้นแนวน้ำหลาก"},{id:"peak-sankalakhiri",nameThai:"ยอดเขาบาเจาะ-สันกาลาคีรี",shortLabel:"ยอดเขาบาเจาะ",x:840,y:3320,category:"peak",descriptionThai:"ยอดเขาหินแกรนิตสูงที่สุดในพื้นที่ ความสูงประมาณ 445 ม. เหนือระดับน้ำทะเล"},{id:"peak-karst",nameThai:"ผาหินปูนถ้ำคีรี",shortLabel:"ผาหินปูนถ้ำคีรี",x:3260,y:3220,category:"peak",descriptionThai:"ภูเขาหินปูนยุคเพอร์เมียน ลักษณะผาชันและภูมิประเทศแบบคาร์สต์"},{id:"confluence",nameThai:"จุดบรรจบลำน้ำ (คลองบาเจาะ–ห้วยน้ำใส)",shortLabel:"จุดบรรจบลำน้ำ",x:2070,y:2450,category:"stream",descriptionThai:"บริเวณหุบเขาแคบรูปตัว V ที่ลำน้ำสาขาไหลมาบรรจบคลองสายหลัก"}];function Oi(s,t,e){let i=1/0,n=0;const r=[];for(let l=0;l<e.length-1;l++){const c=e[l+1].x-e[l].x,d=e[l+1].y-e[l].y,h=Math.hypot(c,d);r.push(h),n+=h}let o=0,a=0;for(let l=0;l<e.length-1;l++){const c=e[l].x,d=e[l].y,h=e[l+1].x,f=e[l+1].y,p=h-c,g=f-d,v=p*p+g*g;let m=v>0?((s-c)*p+(t-d)*g)/v:0;m=Math.max(0,Math.min(1,m));const u=c+m*p,S=d+m*g,T=(s-u)*(s-u)+(t-S)*(t-S);T<i&&(i=T,a=o+m*r[l]),o+=r[l]}return{dist:Math.sqrt(i),tNorm:n>0?a/n:0}}function oi(s,t,e,i,n,r,o,a=0){const l=s-e,c=t-i,d=Math.cos(a),h=Math.sin(a),f=l*d+c*h,p=-l*h+c*d;return o*Math.exp(-.5*(f*f/(n*n)+p*p/(r*r)))}function fh(s,t,e){const i=Math.max(e-Math.abs(s-t),0)/e;return Math.min(s,t)-i*i*e*.25}function ae(s,t){const e=Math.max(0,Math.min(Qt,s)),i=Math.max(0,Math.min(Qt,t));let n=76+i/Qt*104;n+=oi(e,i,840,3320,560,520,255,-.35),n+=oi(e,i,420,3680,400,350,72,.2),n+=oi(e,i,1520,1740,130,250,148,-.72),n+=oi(e,i,880,2200,420,420,40,.15),n+=oi(e,i,1100,1480,440,320,32,-.35),n+=oi(e,i,520,1820,460,480,40,.1);const r=Math.hypot((e-3260)/390,(i-3220)/370);n+=155/(1+Math.pow(r,2.8)),n+=oi(e,i,3260,3220,175,170,32,0),n+=oi(e,i,3320,1420,540,480,102,.45),n+=oi(e,i,2950,2120,340,300,52,-.2),n+=oi(e,i,1680,820,500,440,14,0),n+=3.5*Math.sin(e*.0042+.4)*Math.cos(i*.0038-.3)+1.8*Math.sin((e+i)*.0065);const o=Oi(e,i,Fn),a=45+107*Math.pow(1-o.tNorm,1.15),l=.28-.19*o.tNorm,c=.0018*(1-.55*o.tNorm),d=a+l*(Math.sqrt(o.dist*o.dist+256)-16)+c*o.dist*o.dist,h=Oi(2070,2450,Fn).tNorm,f=45+107*Math.pow(1-h,1.15),p=Oi(2080,1950,Fn).tNorm,g=45+107*Math.pow(1-p,1.15),v=Oi(e,i,Tr),m=f+(248-f)*Math.pow(1-v.tNorm,1.65),u=.32-.06*v.tNorm,S=m+u*(Math.sqrt(v.dist*v.dist+196)-14)+.0026*v.dist*v.dist,T=Oi(e,i,br),M=g+(192-g)*Math.pow(1-T.tNorm,1.65),P=.3-.06*T.tNorm,R=M+P*(Math.sqrt(T.dist*T.dist+196)-14)+.0026*T.dist*T.dist,A=Math.min(d,S,R),E=fh(n,A,16);return Math.max(42,E)}function Pe(s,t){const e=Math.max(0,Math.min(Qt,s)),i=Math.max(0,Math.min(Qt,t)),n=12,r=ae(e,i),o=ae(Math.max(0,e-n),i),a=ae(Math.min(Qt,e+n),i),l=ae(e,Math.max(0,i-n)),c=ae(e,Math.min(Qt,i+n)),d=Math.min(Qt,e+n)-Math.max(0,e-n),h=Math.min(Qt,i+n)-Math.max(0,i-n),f=(a-o)/(d||1),p=(c-l)/(h||1),g=Math.hypot(f,p),v=Math.atan(g)*180/Math.PI,m=g*100,S=(Math.atan2(-f,-p)*180/Math.PI+360)%360,T=(a-2*r+o)/(n*n),M=(c-2*r+l)/(n*n),P=T+M,R=Oi(e,i,Fn).dist,A=Oi(e,i,Tr).dist,E=Oi(e,i,br).dist,_=Math.min(A,E);let y,w;return r>325&&P<-25e-5?(y="peak",w="ยอดเขา / สันเขาสูง"):R<175&&r<85&&v<7?(y="floodplain",w="ที่ราบลุ่มน้ำท่วมถึง"):R<130||_<95||P>55e-5?(y="valley",w="หุบเขา / ร่องน้ำ (แนวเส้นรูปตัว V)"):P<-38e-5&&r>155?(y="ridge",w="สันเขา / แนวสันปันน้ำ"):v>=20?(y="steep_slope",w="ลาดเขาชัน (เส้นชั้นความสูงถี่)"):(y="gentle_slope",w="ลาดเขาเอียงน้อย / เนินเชิงเขา"),{x:e,y:i,elevation:r,slopeDeg:v,slopePct:m,aspectDeg:S,gradientX:f,gradientY:p,landform:y,landformThai:w,distToMainStream:R,distToTributary:_}}let Es=null;function ph(){if(Es)return Es;const s=new Float32Array($e*$e),t=new Float32Array($e*$e);let e=1/0,i=-1/0;for(let n=0;n<$e;n++){const r=n*Jn;for(let o=0;o<$e;o++){const a=o*Jn,l=n*$e+o,c=ae(a,r);s[l]=c,c<e&&(e=c),c>i&&(i=c)}}for(let n=0;n<$e;n++){const r=n*Jn;for(let o=0;o<$e;o++){const a=o*Jn,l=n*$e+o;t[l]=Pe(a,r).slopeDeg}}return Es={worldSize:Qt,gridSize:$e,cellSize:Jn,minElevation:e,maxElevation:i,elevations:s,slopesDeg:t,streams:dh,ridges:uh,landmarks:vs},Es}function Na(s,t,e=120){const i=Math.hypot(t.x-s.x,t.y-s.y);if(i<1)return[];const n=[];for(let r=0;r<=e;r++){const o=r/e,a=s.x+(t.x-s.x)*o,l=s.y+(t.y-s.y)*o,c=Pe(a,l);n.push({distM:o*i,x:a,y:l,elevation:c.elevation,slopeDeg:c.slopeDeg,slopePct:c.slopePct})}return n}function tc(s,t=220,e=28){const i=[{x:s.x,y:s.y}];let n=s.x,r=s.y;for(let o=0;o<t;o++){const a=Pe(n,r),l=Math.hypot(a.gradientX,a.gradientY);if(l<.002)break;const c=n-a.gradientX/l*e,d=r-a.gradientY/l*e;if(c<=5||c>=Qt-5||d<=5||d>=Qt-5){i.push({x:Math.max(0,Math.min(Qt,c)),y:Math.max(0,Math.min(Qt,d))});break}if(ae(c,d)>=a.elevation-.02){if(ae(n,Math.max(0,r-e))<a.elevation){r=Math.max(0,r-e),i.push({x:n,y:r});continue}break}n=c,r=d,i.push({x:n,y:r})}return i}function Ii(s){const t=vs.find(g=>g.id==="village-start"),e=vs.find(g=>g.id==="shelter-goal");if(s.length<2)return{points:s,totalDistM:0,elevationGainM:0,elevationLossM:0,maxSlopeDeg:0,avgSlopeDeg:0,steepSegmentPct:0,reachesShelter:!1,startsNearVillage:s.length===1&&Math.hypot(s[0].x-t.x,s[0].y-t.y)<=280,samples:[]};const i=[];let n=0,r=0,o=0,a=0,l=0,c=0;for(let g=0;g<s.length-1;g++){const v=s[g],m=s[g+1],u=Math.hypot(m.x-v.x,m.y-v.y),S=Math.max(4,Math.ceil(u/30));for(let T=0;T<S;T++){const M=T/S,P=(T+1)/S,R=v.x+(m.x-v.x)*M,A=v.y+(m.y-v.y)*M,E=v.x+(m.x-v.x)*P,_=v.y+(m.y-v.y)*P,y=Math.hypot(E-R,_-A),w=ae(R,A),L=ae(E,_),D=L-w;D>0?r+=D:o+=-D;const O=Math.atan(Math.abs(D)/(y||1))*180/Math.PI,V=Pe((R+E)*.5,(A+_)*.5).slopeDeg,H=Math.max(O,V*.88);H>a&&(a=H),H>22&&(l+=y),c+=H*y,g===0&&T===0&&i.push({distM:0,x:R,y:A,elevation:w,slopeDeg:H,slopePct:Math.tan(H*Math.PI/180)*100}),n+=y,i.push({distM:n,x:E,y:_,elevation:L,slopeDeg:H,slopePct:Math.tan(H*Math.PI/180)*100})}}const d=s[0],h=s[s.length-1],f=Math.hypot(d.x-t.x,d.y-t.y)<=280,p=Math.hypot(h.x-e.x,h.y-e.y)<=280;return{points:s,totalDistM:n,elevationGainM:r,elevationLossM:o,maxSlopeDeg:a,avgSlopeDeg:n>0?c/n:0,steepSegmentPct:n>0?l/n*100:0,reachesShelter:p,startsNearVillage:f,samples:i}}const Ln=[{id:"Qa",dmrCode:"Qa",nameThai:"ตะกอนน้ำพา (Alluvium)",nameEng:"Quaternary Alluvium",groupThai:"ตะกอนยุคควอเทอร์นารี (Q — โทนสีเหลืองอ่อน สสวท. หน้า 79)",ageThai:"ยุคควอเทอร์นารี (~2.6 ล้านปี–ปัจจุบัน)",ageMa:"0–2.6 Ma",category:"ตะกอนร่วน",color:"#F7E98E",strokeColor:"#9E8B24",pattern:"alluvium",lithologyThai:"กรวด ทราย ทรายแป้ง และดินเหนียวไม่เชื่อมประสาน สะสมตัวตามร่องน้ำและที่ราบลุ่มน้ำท่วมถึง วางตัวปิดทับชั้นหินเดิมแบบไม่ต่อเนื่อง",engineeringPropsThai:"ตะกอนร่วนอัดตัวหลวม กำลังรับน้ำหนักปานกลางถึงต่ำ ระดับน้ำใต้ดินตื้น ซึมน้ำได้ดี หนาประมาณ 10–20 ม.",weatheringNoteThai:"เป็นตะกอนร่วนที่พัดพามาทับถมใหม่ตามลำน้ำ ไม่ใช่ดินผุพังอยู่กับที่ มีโอกาสเกิดตลิ่งทรุดและน้ำป่าไหลหลากในร่องน้ำต่ำ",landUseNoteThai:"เหมาะสำหรับเกษตรกรรมและสวนผลไม้ แต่บริเวณที่ลุ่มต่ำริมลำน้ำเสี่ยงน้ำท่วมฉับพลัน ควรตั้งชุมชนบนเนินตะพักที่พ้นระดับน้ำหลาก",baseRiskScore:1.2,stratOrder:5},{id:"Trgr",dmrCode:"Trgr",nameThai:"หินแกรนิตยุคไทรแอสซิก (Granite)",nameEng:"Triassic Granite (Sankalakhiri Belt)",groupThai:"หินอัคนีแทรกซอนแนวเทือกเขาสันกาลาคีรี (Tr — โทนสีม่วง สสวท. หน้า 79)",ageThai:"ยุคไทรแอสซิก (~210–230 ล้านปี)",ageMa:"210–230 Ma",category:"หินอัคนีแทรกซอน",color:"#A982CA",strokeColor:"#5B397A",pattern:"granite",lithologyThai:"หินแกรนิตเนื้อหยาบถึงเนื้อดอก (แร่ควอตซ์ เฟลด์สปาร์ ไบโอไทต์) ใช้โทนสีม่วงยุคไทรแอสซิกตามมาตรฐาน สสวท. หน้า 79 พร้อมสัญลักษณ์ + แสดงหินแกรนิตแทรกซอนตัดผ่านชั้นหินเดิม (กฎการตัดผ่าน)",engineeringPropsThai:"หินสดแข็งแรงมาก แต่เมื่อผุพังทางเคมีในเขตฝนตกชุกภาคใต้จะกลายเป็นชั้นดินทรายผุ (Regolith) หนา 2.5–6 ม. ที่อุ้มน้ำและเลื่อนไถลได้ง่าย",weatheringNoteThai:"แร่เฟลด์สปาร์ผุพังเป็นดินเหนียวปนทรายร่วน เมื่อฝนตกหนัก (>100 มม./วัน) แรงดันน้ำในช่องว่างดินจะทำให้เกิดดินโคลนถล่มอย่างรวดเร็วบนลาดชัน >22°",landUseNoteThai:"เขตป่าต้นน้ำและพื้นที่เสี่ยงภัยดินถล่มระดับสูงมากตามเกณฑ์กรมทรัพยากรธรณี ห้ามตั้งชุมชนหรือตัดถนนตัดลาดเขาชัน",baseRiskScore:4.8,stratOrder:4},{id:"P",dmrCode:"P",nameThai:"หินปูนกลุ่มหินราชบุรี (Limestone)",nameEng:"Permian Limestone (Ratburi Group)",groupThai:"กลุ่มหินราชบุรี (P — โทนสีส้ม สสวท. หน้า 79)",ageThai:"ยุคเพอร์เมียน (~252–299 ล้านปี)",ageMa:"252–299 Ma",category:"หินตะกอน",color:"#F29C4B",strokeColor:"#A65514",pattern:"limestone",lithologyThai:"หินปูนสีเทาถึงเทาเข้มเนื้อแน่น ชั้นหนาถึงเนื้อสมานแน่น วางตัวอยู่บนสุดของลำดับชั้นหินพาลีโอโซอิกในแนวรอยคดโค้งประทุนหงาย แสดงภูมิประเทศแบบคาร์สต์ (ผาชัน ถ้ำ และหลุมยุบ)",engineeringPropsThai:"เนื้อหินแข็งแต่มีรอยแตกตั้งฉากและโพรงละลายใต้ดิน เสี่ยงภัยหินร่วง (Rockfall) บริเวณเชิงผาชัน และหลุมยุบ (Sinkhole)",weatheringNoteThai:"ถูกน้ำฝนละลายทางเคมีเกิดโพรงและรอยแตกกว้าง ชั้นดินปกคลุมบาง (0.3–1.2 ม.) ก้อนหินตามหน้าผาหลุดร่วงได้ง่ายเมื่อมีฝนหนักหรือแรงสั่นสะเทือน",landUseNoteThai:"แหล่งทรัพยากรหินปูนและวัสดุก่อสร้างเด่นใน จ.ยะลา (รวมถึงศักยภาพแหล่งเรียนรู้ธรณีวิทยาคาร์สต์) — ไม่เหมาะตั้งชุมชนชิดเชิงผาเพราะเสี่ยงหินร่วงและหลุมยุบ แต่สามารถจัดการเป็นเขตทรัพยากรหินได้หากกำหนดแนวกันชนปลอดภัย",baseRiskScore:3.4,stratOrder:3},{id:"CP",dmrCode:"CP",nameThai:"หินโคลน หินดินดาน และหินทราย",nameEng:"Carboniferous–Permian Clastic Sedimentary (Kaeng Krachan Group)",groupThai:"กลุ่มหินแก่งกระจาน (C/CP — โทนสีเทาอมฟ้า สสวท. หน้า 79)",ageThai:"ยุคคาร์บอนิเฟอรัส–เพอร์เมียน (~299–359 ล้านปี)",ageMa:"299–359 Ma",category:"หินตะกอน",color:"#8FA9BE",strokeColor:"#486278",pattern:"clastic",lithologyThai:"หินโคลนปนกรวด หินดินดาน หินทรายแป้ง และหินทรายเนื้อละเอียด วางตัวสลับชั้นและถูกแรงบีบอัดเกิดรอยคดโค้งสลับระหว่างประทุนคว่ำกับประทุนหงาย",engineeringPropsThai:"ชั้นหินเปราะและแตกหักง่ายตามระนาบชั้นหิน โดยเฉพาะเมื่อพาดผ่านแนวรอยเลื่อนจะเกิดโซนหินบดแตก (Fault Breccia) ที่กำลังรับแรงเฉือนต่ำมาก",weatheringNoteThai:"ผุพังได้ง่ายเป็นดินเหนียวปนทรายแป้งหนา 1.5–4 ม. ระบายน้ำได้ช้า มีความเสี่ยงดินไหลและฐานรากทรุดตัวสูงในเขตแนวรอยเลื่อนและลาดชัน",landUseNoteThai:"เหมาะสำหรับเกษตรกรรมไม้ยืนต้นบนลาดเอียงน้อย แต่ไม่เหมาะตั้งชุมชนบนลาดชันหรือพื้นที่พาดผ่านแนวรอยเลื่อน",baseRiskScore:3.5,stratOrder:2},{id:"SD",dmrCode:"SD",nameThai:"หินฟิลไลต์และหินควอร์ตไซต์",nameEng:"Silurian–Devonian Metamorphic Basement",groupThai:"กลุ่มหินแปรยุคไซลูเรียน–ดีโวเนียน (S/D — โทนสีชมพูอมเทา สสวท. หน้า 79)",ageThai:"ยุคไซลูเรียน–ดีโวเนียน (~359–444 ล้านปี)",ageMa:"359–444 Ma",category:"หินแปร",color:"#CFA5B0",strokeColor:"#7C515E",pattern:"metamorphic",lithologyThai:"หินฟิลไลต์สลับหินควอร์ตไซต์และหินชนวน เป็นชั้นหินฐานอายุเก่าแก่ที่สุดในพื้นที่ วางตัวอยู่ใต้กลุ่มหินแก่งกระจาน (กฎการลำดับชั้นหิน) และโผล่ตามแกนรอยคดโค้งประทุนคว่ำ",engineeringPropsThai:"หินฐานรองรับเนื้อแน่น มีความมั่นคงของฐานรากดีและแรงต้านทานการเลื่อนไถลสูงในบริเวณเนินตะพักลาดเอียงน้อย",weatheringNoteThai:"ผุพังระดับปานกลาง เกิดชั้นดินหนาปานกลาง (0.8–2.0 ม.) มีเสถียรภาพดีเมื่ออยู่บนพื้นที่ความชันต่ำ (<10°) และห่างจากแนวรอยเลื่อน",landUseNoteThai:"บริเวณเนินตะพักลาดเอียงน้อยทางตะวันตกเฉียงใต้ (พ้นแนวน้ำท่วมและไกลแนวรอยเลื่อน) มีความเหมาะสมสูงที่สุดสำหรับตั้งชุมชนและอาคารสาธารณะ",baseRiskScore:1.9,stratOrder:1}],ec={Qa:Ln[0],Trgr:Ln[1],P:Ln[2],CP:Ln[3],SD:Ln[4]},kn=2650,On=2400,mh=60,gh=150,ic=70,nc=58,dr=160,ur=-1e3,fr=1350,Fa=350,Er=mh*Math.PI/180,ir=Math.sin(Er),nr=Math.cos(Er),pr=Math.cos(Er),mr=-Math.sin(Er),la=Math.tan(ic*Math.PI/180);function sc(){return ae(kn,On)}const rc=55,ca=Math.sin(rc*Math.PI/180),ha=Math.cos(rc*Math.PI/180),vh=ha,_h=-ca,oc=2e3,ac=2e3,da=Math.tan(7.5*Math.PI/180),ua=95,yh=2400,Gn=2*Math.PI/yh,lc=Math.asin(-da/(Gn*ua)),cc=-360,fa=cc-lc/Gn,Mh=Math.PI-lc,xh=fa+Mh/Gn,Sh=185,Th=470;function hc(s,t){return(s-oc)*ca+(t-ac)*ha}function bh(s){return-da*s+ua*Math.cos(Gn*(s-fa))}function Eh(s){return-da-Gn*ua*Math.sin(Gn*(s-fa))}function wh(s,t){const e=Eh(hc(s,t)),i=Math.max(1,Math.round(Math.atan(Math.abs(e))*180/Math.PI)),n=e<=0?55:235;return{strikeDeg:(n-90+360)%360,dipDeg:i,dipDirectionDeg:n}}function sr(s,t,e){let i=1/0;for(let n=0;n<e.length-1;n++){const r=e[n].x,o=e[n].y,a=e[n+1].x-r,l=e[n+1].y-o,c=a*a+l*l;let d=c>0?((s-r)*a+(t-o)*l)/c:0;d<0?d=0:d>1&&(d=1);const h=r+d*a,f=o+d*l,p=(s-h)*(s-h)+(t-f)*(t-f);p<i&&(i=p)}return Math.sqrt(i)}function vo(s,t,e){const i=sc();return(s-kn)*pr+(t-On)*mr-(i-e)/la}function dc(s,t){return(s-kn)*ir+(t-On)*nr}function Ah(s,t,e){if(vo(s,t,e)<0)return 0;const n=dc(s,t);let r=1;return n<ur?r=Math.max(0,1+(n-ur)/Fa):n>fr&&(r=Math.max(0,1-(n-fr)/Fa)),nc*r}function Rh(s,t){const e=Math.max(0,s-720)/1060,i=Math.max(0,3360-t)/1020,n=e*e+i*i;return 1020*Math.exp(-1.15*n)-220-85*n}function Ch(s,t,e,i,n){const r=Math.max(0,Math.min(1,(1500-t)/1200)),o=240+r*145,a=94+(1-r)*42;let l=0;if(i<o&&e<a){const c=1-Math.pow(i/o,2),d=Math.min(1,(a-e)/26);l=Math.max(l,20*c*d)}if(n<90&&e<105){const c=1-Math.pow(n/90,2),d=Math.min(1,(105-e)/24);l=Math.max(l,10*c*d)}return l}function Ph(){const s=sc(),t=[],e=125;for(let i=ur;i<=fr;i+=e){let n=0,r=kn+i*ir,o=On+i*nr;for(let a=0;a<3;a++){r=kn+i*ir+n*pr,o=On+i*nr+n*mr;const l=Math.max(0,Math.min(Qt,r)),c=Math.max(0,Math.min(Qt,o)),d=ae(l,c);n=(s-d)/la}r=kn+i*ir+n*pr,o=On+i*nr+n*mr,r>=40&&r<=Qt-40&&o>=40&&o<=Qt-40&&t.push({x:Math.round(r*10)/10,y:Math.round(o*10)/10})}return t}function ka(s,t,e,i=180){const n=oc+s*ca,r=ac+s*ha,o=[];for(let a=t;a<=e;a+=i){const l=n+a*vh,c=r+a*_h;l>=120&&l<=Qt-120&&c>=120&&c<=Qt-120&&o.push({x:Math.round(l*10)/10,y:Math.round(c*10)/10})}return o}const pa=[{id:"fault-bacho-marui",nameThai:"แนวรอยเลื่อนย่อยบาเจาะ–คลองมะรุ่ย (จำลอง)",faultTypeThai:"รอยเลื่อนปกติ (Normal Fault) เอียงเท 70° ไปทางทิศตะวันออกเฉียงใต้ (SE)",points:Ph(),dipDirectionDeg:gh,dipAngleDeg:ic,verticalThrowM:nc,descriptionThai:"แนวรอยเลื่อนปกติพาดผ่านแนวตะวันออกเฉียงเหนือ–ตะวันตกเฉียงใต้ ทำให้มวลหินฝั่งตะวันออกเฉียงใต้ (Hanging Wall) เลื่อนตัวลงประมาณ 58 เมตร เกิดแนวหินแตกบดที่เสี่ยงดินถล่มและฐานรากไม่มั่นคง"}],Dh=[{id:"fold-anticline-sw",nameThai:"แนวแกนรอยคดโค้งประทุนคว่ำเนินบาเจาะ",foldType:"anticline",foldTypeThai:"รอยคดโค้งประทุนคว่ำ (Anticline) — ชั้นหินโค้งโก่งขึ้น ปีกเอียงเทออกจากแนวแกน",points:ka(cc,-540,1260,180),descriptionThai:"โครงสร้างรอยคดโค้งประทุนคว่ำแนวตะวันตกเฉียงเหนือ–ตะวันออกเฉียงใต้ ทำให้ชั้นหินแปรอายุมากที่สุด (SD) โค้งโก่งโผล่บริเวณแกนกลาง และปีกทั้งสองฝั่งเอียงเทออกจากแนวแกน"},{id:"fold-syncline-ne",nameThai:"แนวแกนรอยคดโค้งประทุนหงายถ้ำคีรี",foldType:"syncline",foldTypeThai:"รอยคดโค้งประทุนหงาย (Syncline) — ชั้นหินโค้งหงายลง ปีกเอียงเทเข้าหาแนวแกน",points:ka(xh,-900,1080,180),descriptionThai:"โครงสร้างรอยคดโค้งประทุนหงายแนวตะวันตกเฉียงเหนือ–ตะวันออกเฉียงใต้ รองรับหินปูนกลุ่มหินราชบุรี (P) ยุคเพอร์เมียนบริเวณแกนกลาง โดยปีกชั้นหินทั้งสองฝั่งเอียงเทเข้าหาแนวแกน"}];function en(s,t,e,i,n,r){const o=Ch(s,t,i,n,r);if(o>.5&&e>=i-o)return"Qa";if(e<=Rh(s,t))return"Trgr";const a=hc(s,t),l=bh(a),c=Ah(s,t,e),d=Sh+l-c,h=Th+l-c;return e>=h?"P":e>=d?"CP":"SD"}function uc(s,t,e){const i=Math.max(0,Math.min(Qt,s)),n=Math.max(0,Math.min(Qt,t)),r=ae(i,n),o=sr(i,n,Fn),a=Math.min(sr(i,n,Tr),sr(i,n,br));return en(i,n,e,r,o,a)}function fc(s,t){const e=Math.max(0,Math.min(Qt,s)),i=Math.max(0,Math.min(Qt,t));return uc(e,i,ae(e,i))}function wi(s,t,e){const i=wh(t,e),n=fc(t,e);return{id:s,x:t,y:e,strikeDeg:i.strikeDeg,dipDeg:i.dipDeg,dipDirectionDeg:i.dipDirectionDeg,rockUnit:n}}const Lh=[wi("sd-1",1360,1340),wi("sd-2",980,1820),wi("sd-3",1860,1980),wi("sd-4",2740,1780),wi("sd-5",3320,1420),wi("sd-6",2460,3040),wi("sd-7",3340,3260),wi("sd-8",3680,2420)];function pc(s,t){let e=1/0;for(const i of pa){const n=sr(s,t,i.points);n<e&&(e=n)}return e}function mc(s,t,e){let i=0;switch(s){case"Trgr":i=5.6-Math.min(2.6,t*.075);break;case"CP":i=3.4-Math.min(1.4,t*.045);break;case"SD":i=1.6-Math.min(.7,t*.025);break;case"P":i=.9-Math.min(.55,t*.02);break;case"Qa":i=0;break}return e&&s!=="Qa"&&(i+=1.2),Math.max(0,Math.round(i*10)/10)}function Ih(s,t,e,i,n,r,o){let a=0;t<=8?a=t/8*10:t<=15?a=10+(t-8)/7*11:t<=22?a=21+(t-15)/7*12:a=Math.min(44,33+(t-22)/14*11);let l=0;const c=[];if(s.id==="Trgr")l=14+Math.min(34,t/22*28)+(o>=3?6:2),c.push(`หินแกรนิต (Trgr) ผุพังเป็นดินทรายร่วนหนา ~${o.toFixed(1)} ม. อุ้มน้ำแล้วเลื่อนไถลง่าย`);else if(s.id==="CP")l=16+Math.min(20,t/24*18),c.push(`กลุ่มหินแก่งกระจาน (CP) หินโคลน/หินดินดานผุพังและแตกหักง่าย (ดินผุ ~${o.toFixed(1)} ม.)`);else if(s.id==="P"){const m=t>=16&&e>=210;l=11+(m?23:Math.min(14,t*.7)),m?c.push("หินปูนกลุ่มหินราชบุรี (P) หน้าผาชันและภูมิประเทศคาร์สต์ เสี่ยงหินร่วง (Rockfall) และหลุมยุบ (Sinkhole)"):c.push("หินปูนกลุ่มหินราชบุรี (P) มีโอกาสเกิดโพรงละลายคาร์สต์และหลุมยุบใต้ดิน แต่เป็นแหล่งทรัพยากรหินปูนสำคัญ")}else s.id==="SD"?(l=7+Math.min(18,t/26*16),t<10?c.push("หินแปรฟิลไลต์–ควอร์ตไซต์ (SD) เป็นหินฐานเนื้อแน่นและลาดเอียงต่ำ เสถียรภาพฐานรากดี"):c.push(`หินแปร (SD) บนลาดเอียง ${t.toFixed(1)}° มีความเสี่ยงดินไถลตามแนวชั้นแปรสภาพ`)):(l=6+Math.min(10,t*.8),i<200&&e<98?c.push("ตะกอนน้ำพา (Qa) ในที่ราบลุ่มริมคลอง — เสี่ยงดินถล่มต่ำ แต่เสี่ยงน้ำป่าไหลหลากและตลิ่งพังสูง"):c.push("ตะกอนน้ำพา (Qa) พื้นที่ราบลาดเอียงน้อย ความเสี่ยงดินถล่มต่ำ"));t>=22?c.push(`ความลาดชันสูง (${t.toFixed(1)}° > 22°) เส้นชั้นความสูงชิดถี่ แรงโน้มถ่วงดึงมวลดินลงลาดสูง`):t>=14?c.push(`ความลาดชันปานกลางถึงค่อนข้างชัน (${t.toFixed(1)}°) ควรเฝ้าระวังการกัดเซาะ`):c.push(`ความลาดชันต่ำ (${t.toFixed(1)}° < 10°) พื้นที่ค่อนข้างราบเรียบ`);let d=0;r?(d=32+(1-n/dr)*10,c.push(`อยู่ภายในโซนแนวรอยเลื่อน (ห่าง ${Math.round(n)} ม.) ชั้นหินบดแตกและรับแรงเฉือนต่ำ`)):n<320?(d=(1-(n-dr)/160)*12,c.push(`อยู่ใกล้แนวรอยเลื่อน (${Math.round(n)} ม.) ควรตรวจสอบรอยแตกรองรับฐานราก`)):c.push(`ห่างจากแนวรอยเลื่อน (${Math.round(n)} ม.) ปลอดภัยจากโซนหินบดแตก`);const h=Math.round(Math.max(5,Math.min(98,a+l+d)));let f,p,g,v;return h>=76?(f="very_high",p="สูงมาก",g="#dc2626",v="ห้ามตั้งชุมชนหรือก่อสร้างถาวร! พื้นที่มีความเสี่ยงดินโคลนถล่มระดับสูงมากตามเกณฑ์กรมทรัพยากรธรณี ควรอนุรักษ์เป็นป่าต้นน้ำและติดตั้งระบบเตือนภัย"):h>=55?(f="high",p="สูง",g="#ea580c",v=s.id==="P"?"ไม่เหมาะตั้งชุมชนชิดเชิงผา! เสี่ยงหินร่วงและหลุมยุบคาร์สต์ แต่มีศักยภาพเป็นแหล่งทรัพยากรหินปูน/วัสดุก่อสร้างเด่นใน จ.ยะลา หรือแหล่งเรียนรู้ธรณีวิทยาเมื่อกำหนดแนวกันชนปลอดภัย":r?"ไม่เหมาะตั้งชุมชน! อยู่ในเขตหินแตกหักของแนวรอยเลื่อนและชั้นหินเปราะ เสี่ยงดินถล่มและฐานรากทรุดตัว":"หลีกเลี่ยงการตั้งชุมชนและการเปิดหน้าดิน หากจำเป็นต้องใช้พื้นที่ต้องมีมาตรการวิศวกรรมป้องกันลาดพัง"):h>=32?(f="moderate",p="ปานกลาง",g="#d97706",v="ใช้ประโยชน์ด้านเกษตรกรรมได้ แต่หากก่อสร้างอาคารควรสำรวจชั้นดิน/ฐานรากและวางระบบระบายน้ำป้องกันการกัดเซาะ"):(f="low",p="ต่ำ",g="#16a34a",v=s.id==="Qa"&&i<200&&e<98?"ความเสี่ยงดินถล่มต่ำ แต่เนื่องจากอยู่ใกล้ร่องน้ำคลองบาเจาะและระดับต่ำ ควรระวังน้ำป่าไหลหลาก (เหมาะทำเกษตรมากกว่าตั้งชุมชน)":"เหมาะสมที่สุดสำหรับตั้งชุมชนและอาคารสาธารณะ! ความลาดชันต่ำ หินฐานมั่นคง ห่างจากแนวรอยเลื่อน และพ้นแนวน้ำป่าไหลหลาก"),{level:f,labelThai:p,score:h,color:g,factorsThai:c,recommendationThai:v}}function Uh(s,t){const e=Math.max(0,Math.min(Qt,s)),i=Math.max(0,Math.min(Qt,t)),n=Pe(e,i),r=en(e,i,n.elevation,n.elevation,n.distToMainStream,n.distToTributary),o=ec[r],a=pc(e,i),l=a<dr,c=mc(r,n.slopeDeg,l),d=Ih(o,n.slopeDeg,n.elevation,n.distToMainStream,a,l,c);return{rockUnit:o,distToFaultM:a,inFaultZone:l,regolithDepthM:c,landslide:d}}function Nh(s,t,e=120){const i=Math.hypot(t.x-s.x,t.y-s.y),n=-120;if(i<1)return{start:s,end:t,totalDistM:0,minZ:n,maxZ:500,columns:[],faultIntersections:[]};const r=[];let o=100;const a=5;for(let p=0;p<=e;p++){const g=p/e,v=Math.max(0,Math.min(Qt,s.x+(t.x-s.x)*g)),m=Math.max(0,Math.min(Qt,s.y+(t.y-s.y)*g)),u=Pe(v,m),S=u.elevation;S>o&&(o=S);const M=pc(v,m)<dr,P=en(v,m,S,S,u.distToMainStream,u.distToTributary),R=[];let A=n,E=en(v,m,n,S,u.distToMainStream,u.distToTributary);for(let _=n+a;_<S;_+=a){const y=en(v,m,_,S,u.distToMainStream,u.distToTributary);if(y!==E){let w=_-a,L=_;for(let O=0;O<5;O++){const V=.5*(w+L);en(v,m,V,S,u.distToMainStream,u.distToTributary)===E?w=V:L=V}const D=.5*(w+L);R.push({zBottom:A,zTop:D,rockUnit:E}),A=D,E=y}}if(P!==E){let _=Math.max(A,S-a),y=S;for(let L=0;L<5;L++){const D=.5*(_+y);en(v,m,D,S,u.distToMainStream,u.distToTributary)===E?_=D:y=D}const w=.5*(_+y);w>A+.2&&R.push({zBottom:A,zTop:w,rockUnit:E}),R.push({zBottom:w,zTop:S,rockUnit:P})}else R.push({zBottom:A,zTop:S,rockUnit:E});if((P==="Trgr"||P==="CP")&&R.length>0){const _=mc(P,u.slopeDeg,M),y=R[R.length-1],w=Math.min(_,(y.zTop-y.zBottom)*.45);if(w>=1.2){const L=y.zTop-w;y.zTop=L,R.push({zBottom:L,zTop:S,rockUnit:P,isRegolith:!0})}}r.push({distM:g*i,x:v,y:m,surfaceElev:S,slopeDeg:u.slopeDeg,surfaceRock:P,inFaultZone:M,layers:R})}const l=[],c=(t.x-s.x)/i,d=(t.y-s.y)/i,h=c*pr+d*mr;for(let p=0;p<r.length-1;p++){const g=r[p],v=r[p+1],m=vo(g.x,g.y,g.surfaceElev),u=vo(v.x,v.y,v.surfaceElev);if(m<=0&&u>=0||m>=0&&u<=0){const S=Math.abs(m)+Math.abs(u),T=S>1e-6?Math.abs(m)/S:.5,M=g.x+(v.x-g.x)*T,P=g.y+(v.y-g.y)*T,R=dc(M,P);if(R>=ur-80&&R<=fr+80){const A=g.distM+(v.distM-g.distM)*T,E=ae(M,P),y=Math.atan(h*la)*180/Math.PI;l.push({distM:A,surfaceZ:E,bottomZ:n,dipApparentDeg:y,faultNameThai:pa[0].nameThai});break}}}const f=Math.max(460,Math.ceil((o+45)/50)*50);return{start:s,end:t,totalDistM:i,minZ:n,maxZ:f,columns:r,faultIntersections:l}}const Ui={getRockCatalog(){return Ln},getRockUnitById(s){return ec[s]},getRockUnitAt:uc,getSurfaceRockUnit:fc,getGeologyAtPoint:Uh,getFaultLines(){return pa},getFoldAxes(){return Dh},getStrikeDipSymbols(){return Lh},sampleSubsurfaceCrossSection:Nh},zi=[{id:"valley-cross",labelThai:"ตัดขวางยอดเขาบาเจาะ – คลองบาเจาะ – ผาหินปูน",transect:{start:{x:650,y:3180},end:{x:3420,y:2980}}},{id:"fault-cross",labelThai:"ตัดขวางเนินตะพัก SW – รอยคดโค้ง/รอยเลื่อน – ผาหินปูน NE",transect:{start:{x:1450,y:820},end:{x:3320,y:3180}}}],gc={explore:{id:"explore",badgeThai:"โหมดสำรวจอิสระ • สสวท. บทที่ 6 (มาตราส่วนจำลอง 1:50,000)",titleThai:"สำรวจลุ่มน้ำคลองบาเจาะ 2 มิติ ↔ 3 มิติ และชั้นหินธรณีวิทยา",durationThai:"ปูพื้นฐานก่อนทำภารกิจ",nrcComponentThai:"ปูพื้นฐาน (NRC, 2006): เชื่อมโยงมโนทัศน์เชิงพื้นที่และเครื่องมือแทนข้อมูล 2D/3D",defaultTransect:zi[0].transect},mission1:{id:"mission1",badgeThai:"แผนที่ 1 (2 คาบ) • หัวข้อ 6.2 + 6.4 ภูมิประเทศ",titleThai:"วางแผนเส้นทางอพยพปลอดภัยในพื้นที่คลองบาเจาะ จ.ยะลา",durationThai:"2 คาบเรียน",nrcComponentThai:"มิติที่ 1 (NRC, 2006): การแปลความหมายและเชื่อมโยงมิติ (2D → 3D)",defaultTransect:{start:{x:2150,y:1120},end:{x:920,y:2200}}},mission2:{id:"mission2",badgeThai:"แผนที่ 2 (2 คาบ) • หัวข้อ 6.2 + 6.3",titleThai:"เลือกจุดสร้างฝายชะลอน้ำและสำรวจธรณีวิทยาพื้นที่ต้นน้ำ",durationThai:"2 คาบเรียน",nrcComponentThai:"มิติที่ 2 (NRC, 2006): การวิเคราะห์ความสัมพันธ์เชิงพื้นที่",defaultTransect:{start:{x:1120,y:2450},end:{x:3020,y:2450}}},mission3:{id:"mission3",badgeThai:"แผนที่ 3 (2 คาบ) • หัวข้อ 6.4 บูรณาการ",titleThai:"ประเมินพื้นที่ตั้งชุมชน จุดเสี่ยงดินถล่ม และแหล่งทรัพยากรหิน จ.ยะลา",durationThai:"2 คาบเรียน",nrcComponentThai:"มิติที่ 3 (NRC, 2006): การให้เหตุผลเชิงพื้นที่เพื่อแก้ปัญหา",defaultTransect:{start:{x:1150,y:3100},end:{x:3320,y:2700}}}},ls={direct:{id:"direct",labelThai:"เส้นทาง A (แนวตรงข้ามสันเขา)",points:[{x:2150,y:1120},{x:1780,y:1500},{x:1440,y:1880},{x:920,y:2200}]},moderate:{id:"moderate",labelThai:"เส้นทาง C (แนวตัดเฉียงตอนกลาง)",points:[{x:2150,y:1120},{x:1780,y:1e3},{x:1360,y:1350},{x:1170,y:1820},{x:920,y:2200}]},gentle:{id:"gentle",labelThai:"เส้นทาง B (แนวอ้อมทางตะวันตกเฉียงใต้)",points:[{x:2150,y:1120},{x:1840,y:860},{x:1380,y:980},{x:1020,y:1320},{x:760,y:1720},{x:760,y:2040},{x:920,y:2200}]}},li=[{id:"W1",shortLabel:"W1 จุดบรรจบลำน้ำ",x:2070,y:2450,markerColor:"#0f766e"},{id:"W2",shortLabel:"W2 ยอดเขาบาเจาะ",x:840,y:3320,markerColor:"#b91c1c"},{id:"W3",shortLabel:"W3 ตอนล่างหมู่บ้าน",x:2500,y:450,markerColor:"#d97706"},{id:"W4",shortLabel:"W4 ห้วยน้ำใสตอนบน",x:1650,y:2840,markerColor:"#2563eb"}],In=[{id:"Z1",shortLabel:"Z1 ลาดเขา NW",x:1250,y:3050,markerColor:"#7e22ce"},{id:"Z2",shortLabel:"Z2 ตอนกลางฝั่ง E",x:2650,y:2400,markerColor:"#486278"},{id:"Z3",shortLabel:"Z3 เชิงเขา NE",x:3100,y:2950,markerColor:"#c25914"},{id:"Z4",shortLabel:"Z4 เนินตะพัก SW",x:1750,y:800,markerColor:"#15803d"}];function He(s,t=null){return s==="mission1"?[{id:"village-start",label:"จุดเริ่ม: หมู่บ้านคลองบาเจาะ",x:2150,y:1120,color:"#b45309",badge:"เริ่ม"},{id:"shelter-goal",label:"เป้าหมาย: จุดปลอดภัยเนินโรงเรียน",x:920,y:2200,color:"#15803d",badge:"เป้าหมาย"}]:s==="mission2"?li.map(e=>({id:e.id,label:e.shortLabel,x:e.x,y:e.y,color:e.markerColor,selected:t===e.id,badge:e.id})):s==="mission3"?In.map(e=>({id:e.id,label:e.shortLabel,x:e.x,y:e.y,color:e.markerColor,selected:t===e.id,badge:e.id})):[]}function Fh(s,t){const e=document.createElement("canvas"),i=24;e.width=i,e.height=i;const n=e.getContext("2d");if(!n)return t.color;switch(n.fillStyle=t.color,n.fillRect(0,0,i,i),n.strokeStyle=t.strokeColor,n.fillStyle=t.strokeColor,n.lineCap="round",t.pattern){case"granite":{n.globalAlpha=.42,n.lineWidth=1.3;const r=[[6,6],[18,10],[10,19],[20,21]];for(const[o,a]of r)n.beginPath(),n.moveTo(o-3,a),n.lineTo(o+3,a),n.moveTo(o,a-3),n.lineTo(o,a+3),n.stroke();break}case"limestone":{n.globalAlpha=.4,n.lineWidth=1.05,n.beginPath(),n.moveTo(0,8),n.lineTo(i,8),n.moveTo(0,16),n.lineTo(i,16),n.moveTo(0,24),n.lineTo(i,24),n.moveTo(8,0),n.lineTo(8,8),n.moveTo(20,8),n.lineTo(20,16),n.moveTo(12,16),n.lineTo(12,24),n.stroke();break}case"clastic":{n.globalAlpha=.42,n.lineWidth=1.15,n.beginPath(),n.moveTo(2,6),n.lineTo(10,6),n.moveTo(14,14),n.lineTo(22,14),n.moveTo(4,21),n.lineTo(13,21),n.stroke(),n.beginPath(),n.arc(17,6,1.1,0,Math.PI*2),n.arc(7,14,1.1,0,Math.PI*2),n.arc(19,21,1.1,0,Math.PI*2),n.fill();break}case"metamorphic":{n.globalAlpha=.38,n.lineWidth=1.2;for(const r of[6,14,22])n.beginPath(),n.moveTo(0,r),n.quadraticCurveTo(6,r-2.6,12,r),n.quadraticCurveTo(18,r+2.6,24,r),n.stroke();break}case"alluvium":{n.globalAlpha=.45;const r=[[4,5,1.4],[14,4,1],[21,9,1.5],[8,13,1.1],[17,16,1.5],[5,21,1.3],[19,22,1]];for(const[o,a,l]of r)n.beginPath(),n.arc(o,a,l,0,Math.PI*2),n.fill();break}}return s.createPattern(e,"repeat")??t.color}function kh(s){const t=document.createElement("canvas");t.width=10,t.height=10;const e=t.getContext("2d");return e?(e.fillStyle="rgba(180, 83, 9, 0.38)",e.fillRect(0,0,10,10),e.strokeStyle="#78350f",e.lineWidth=1.3,e.beginPath(),e.moveTo(0,10),e.lineTo(10,0),e.moveTo(-5,5),e.lineTo(5,-5),e.moveTo(5,15),e.lineTo(15,5),e.stroke(),s.createPattern(t,"repeat")??"#92400e"):"#92400e"}class Oh{container;geology;onHoverDist;wrapper;headerBar;canvasWrap;canvas;tooltip;ctx;resizeObserver;section=null;highlightDistM=null;pointerDistM=null;pointerZ=null;patterns={};regolithPattern=null;lastPlotRect={left:52,top:20,right:300,bottom:160,width:248,height:140};width=600;height=220;resizeRafId=null;destroyed=!1;constructor(t,e,i){this.container=t,this.geology=e??Ui,this.onHoverDist=i,this.wrapper=document.createElement("div"),this.wrapper.className="geo-xsec-root",this.headerBar=document.createElement("div"),this.headerBar.className="geo-xsec-header",this.canvasWrap=document.createElement("div"),this.canvasWrap.className="geo-xsec-canvas-wrap",this.canvas=document.createElement("canvas"),this.canvas.className="geo-xsec-canvas",this.canvas.setAttribute("aria-label","ภาพตัดขวางโครงสร้างชั้นหินใต้ดิน A ถึง A แดช"),this.tooltip=document.createElement("div"),this.tooltip.className="geo-xsec-tooltip",this.canvasWrap.appendChild(this.canvas),this.canvasWrap.appendChild(this.tooltip),this.wrapper.appendChild(this.headerBar),this.wrapper.appendChild(this.canvasWrap),this.container.innerHTML="",this.container.appendChild(this.wrapper),this.ctx=this.canvas.getContext("2d"),this.initPatterns(),this.canvas.addEventListener("pointerdown",this.handlePointerMove),this.canvas.addEventListener("pointermove",this.handlePointerMove),this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("pointercancel",this.handlePointerLeave),this.resizeObserver=new ResizeObserver(()=>{this.resizeRafId===null&&(this.resizeRafId=requestAnimationFrame(()=>{this.resizeRafId=null,this.resize()}))}),this.resizeObserver.observe(this.canvasWrap),this.resize()}initPatterns(){if(this.ctx){for(const t of this.geology.getRockCatalog())this.patterns[t.id]=Fh(this.ctx,t);this.regolithPattern=kh(this.ctx)}}update(t,e){this.section=t,e!==void 0&&(this.highlightDistM=e),this.updateHeaderBar(),this.render()}resize(){if(this.destroyed)return;const t=this.canvasWrap.getBoundingClientRect(),e=Math.floor(t.width),i=Math.floor(t.height);if(e<20||i<20)return;if(e===this.width&&i===this.height&&this.canvas.width>0){this.render();return}this.width=e,this.height=i;const n=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(e*n),this.canvas.height=Math.round(i*n),this.ctx&&this.ctx.setTransform(n,0,0,n,0,0),this.render()}destroy(){this.destroyed=!0,this.resizeRafId!==null&&(cancelAnimationFrame(this.resizeRafId),this.resizeRafId=null),this.resizeObserver.disconnect(),this.canvas.removeEventListener("pointerdown",this.handlePointerMove),this.canvas.removeEventListener("pointermove",this.handlePointerMove),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("pointercancel",this.handlePointerLeave),this.container.innerHTML=""}updateHeaderBar(){if(!this.section||this.section.columns.length<2){this.headerBar.innerHTML=`<strong class="geo-xsec-title">ภาพตัดขวางโครงสร้างชั้นหินใต้ดิน (A → A')</strong><span class="geo-xsec-subtitle">ลากเส้นตัดขวาง A → B บนแผนที่เพื่อดูโครงสร้างชั้นหินใต้ดิน</span>`;return}const t=new Set;let e=!1;for(const a of this.section.columns)for(const l of a.layers)t.add(l.rockUnit),l.isRegolith&&(e=!0);const n=[...this.geology.getRockCatalog()].filter(a=>t.has(a.id)).sort((a,l)=>l.stratOrder-a.stratOrder).map(a=>`<span class="geo-xsec-chip"><i class="geo-xsec-chip-swatch" style="background:${a.color};border-color:${a.strokeColor};"></i><strong>${a.dmrCode}</strong></span>`).join(""),r=e?'<span class="geo-xsec-chip"><i class="geo-xsec-chip-swatch geo-xsec-chip-swatch--regolith"></i>ดินผุ (Regolith)</span>':"",o=this.section.faultIntersections.length>0?'<span class="geo-xsec-fault-chip">— รอยเลื่อน (↑/↓)</span>':"";this.headerBar.innerHTML=`
      <div class="geo-xsec-header-group">
        <strong class="geo-xsec-title">ภาพตัดขวางชั้นหินใต้ดิน A → A'</strong>
        <span class="geo-xsec-dist-pill">${Math.round(this.section.totalDistM).toLocaleString()} ม.</span>
        <span class="geo-xsec-subtitle">ชั้นหินคดโค้ง (SD → CP → P) | ตัดผ่าน: Trgr &amp; รอยเลื่อน (สี สสวท. หน้า 79)</span>
      </div>
      <div class="geo-xsec-header-group">
        ${n}
        ${r}
        ${o}
      </div>
    `}getPlotRect(){const t=this.height<150,e=t?48:54,i=Math.max(e+60,this.width-18),n=t?15:18,r=t?22:26,o=Math.max(n+42,this.height-r);return{left:e,top:n,right:i,bottom:o,width:i-e,height:o-n}}distToX(t,e,i){return i.left+t/(e||1)*i.width}elevToY(t,e,i,n){const r=(t-e)/(i-e||1);return n.bottom-r*n.height}handlePointerMove=t=>{if(!this.section||this.section.columns.length<2)return;const e=this.canvas.getBoundingClientRect(),i=t.clientX-e.left,n=t.clientY-e.top,r=this.lastPlotRect;if(i<r.left||i>r.right||n<r.top||n>r.bottom){this.handlePointerLeave();return}const o=(i-r.left)/r.width,a=Math.max(0,Math.min(this.section.totalDistM,o*this.section.totalDistM)),l=(r.bottom-n)/r.height,c=this.section.minZ+l*(this.section.maxZ-this.section.minZ);this.pointerDistM=a,this.pointerZ=c,this.onHoverDist?.(a),this.updateTooltip(i,n,a,c),this.render()};handlePointerLeave=()=>{this.pointerDistM=null,this.pointerZ=null,this.tooltip.style.display="none",this.onHoverDist?.(null),this.render()};findNearestColumn(t){if(!this.section||this.section.columns.length===0)return null;const e=this.section.columns,i=t/(this.section.totalDistM||1),n=Math.max(0,Math.min(e.length-1,Math.round(i*(e.length-1))));return e[n]}updateTooltip(t,e,i,n){const r=this.findNearestColumn(i);if(!r||!this.section){this.tooltip.style.display="none";return}const o=n<=r.surfaceElev;let a=r.surfaceRock,l=!1;if(o){for(const u of r.layers)if(n>=u.zBottom-.5&&n<=u.zTop+.5){a=u.rockUnit,l=!!u.isRegolith;break}}const c=this.geology.getRockUnitById(a),d=Math.max(0,r.surfaceElev-n),h=o?l?`<div style="color:#fcd34d;font-weight:700;">ชั้นดินผุพัง (Weathered Regolith) บน ${c.dmrCode}</div>`:`<div style="color:#cbd5e1;">ระดับที่ชี้: <strong>${Math.round(n)} ม.</strong> (ลึก ${Math.round(d)} ม. ใต้ผิวดิน)</div>`:`<div style="color:#93c5fd;">เหนือผิวดิน (ผิวดินอยู่ที่ ${r.surfaceElev.toFixed(1)} ม.)</div>`,f=r.inFaultZone?'<div style="margin-top:3px;color:#fca5a5;font-weight:700;">⚠ โซนแนวรอยเลื่อน (หินแตกบด)</div>':"";this.tooltip.innerHTML=`
      <div style="display:flex;align-items:center;gap:6px;margin-bottom:3px;">
        <span style="padding:1px 6px;border-radius:4px;background:${c.color};color:#0f172a;font-weight:700;font-size:0.72rem;">${c.dmrCode}</span>
        <strong>${c.nameThai}</strong>
      </div>
      <div style="color:#cbd5e1;font-size:0.7rem;margin-bottom:3px;">${c.ageThai}</div>
      <div>ระยะจาก A: <strong>${Math.round(i)} ม.</strong> • ผิวดิน <strong>${r.surfaceElev.toFixed(1)} ม.</strong> (ชัน ${r.slopeDeg.toFixed(1)}°)</div>
      ${h}
      ${f}
    `,this.tooltip.style.display="block";const p=this.tooltip.offsetWidth||220,g=this.tooltip.offsetHeight||86,v=t+14+p>this.width?Math.max(6,t-p-14):t+14,m=Math.max(6,Math.min(this.height-g-6,e-g*.5));this.tooltip.style.left=`${v}px`,this.tooltip.style.top=`${m}px`}render(){const t=this.ctx;if(!t)return;const e=this.width,i=this.height;t.clearRect(0,0,e,i);const n=this.getPlotRect();if(this.lastPlotRect=n,t.fillStyle="#ffffff",t.fillRect(0,0,e,i),!this.section||this.section.columns.length<2){t.fillStyle="#64748b",t.font='600 13px "Sarabun", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("ลากเส้นตัดขวาง A → B บนแผนที่ 2D เพื่อแสดงภาพตัดขวางชั้นหินใต้ดิน",e/2,i/2);return}const r=this.section,o=r.columns,a=r.minZ,l=r.maxZ,c=r.totalDistM,d=t.createLinearGradient(0,n.top,0,n.bottom);d.addColorStop(0,"#eef6f3"),d.addColorStop(.65,"#F5F7F5"),d.addColorStop(1,"#eef2ef"),t.fillStyle=d,t.fillRect(n.left,n.top,n.width,n.height),t.save(),t.font='600 10.5px "Sarabun", sans-serif',t.textAlign="right",t.textBaseline="middle";const h=n.height<85?200:l-a>650?150:100,f=Math.ceil(a/h)*h;for(let E=f;E<=l;E+=h){const _=this.elevToY(E,a,l,n);t.strokeStyle=E===0?"#0284c7":"#DCE9E3",t.lineWidth=E===0?1.1:.8,t.setLineDash(E===0?[5,4]:[]),t.beginPath(),t.moveTo(n.left,_),t.lineTo(n.right,_),t.stroke(),t.setLineDash([]),t.fillStyle=E===0?"#0369a1":"#3B4F4F",t.fillText(`${E} ม.`,n.left-6,_)}t.restore(),t.save(),t.beginPath(),t.rect(n.left,n.top,n.width,n.height),t.clip();const p={},g=5,v=(l-a)/(n.height||1);for(let E=0;E<o.length-1;E++){const _=o[E],y=o[E+1],w=this.distToX(_.distM,c,n),L=this.distToX(y.distM,c,n)+.7;for(const D of _.layers){const O=y.layers.find(At=>At.rockUnit===D.rockUnit&&!!At.isRegolith==!!D.isRegolith);let V=D.zTop,H=D.zBottom,X=O?O.zTop:D.zTop,B=O?O.zBottom:D.zBottom;if(D.isRegolith){const At=g*v;H=Math.min(H,V-At),B=Math.min(B,X-At)}const J=this.elevToY(V,a,l,n),nt=this.elevToY(H,a,l,n),ft=this.elevToY(X,a,l,n),xt=this.elevToY(B,a,l,n);if(t.beginPath(),t.moveTo(w,J),t.lineTo(L,ft),t.lineTo(L,xt),t.lineTo(w,nt),t.closePath(),D.isRegolith?t.fillStyle=this.regolithPattern??"#b45309":t.fillStyle=this.patterns[D.rockUnit]??this.geology.getRockUnitById(D.rockUnit).color,t.fill(),!D.isRegolith&&E>4&&E<o.length-6){const At=Math.abs(nt-J),Y=1-Math.abs(E/o.length-.5)*.2,tt=At*Y,st=p[D.rockUnit];(!st||tt>st.score)&&(p[D.rockUnit]={score:tt,cx:(w+L)*.5,cy:(J+nt)*.5,yTop:Math.min(J,nt),yBot:Math.max(J,nt)})}}}t.strokeStyle="rgba(15, 23, 42, 0.52)",t.lineWidth=1.1;for(let E=0;E<o.length-1;E++){const _=o[E],y=o[E+1],w=this.distToX(_.distM,c,n),L=this.distToX(y.distM,c,n);for(const D of _.layers){if(D.isRegolith||D.zBottom<=a+.5)continue;const O=y.layers.find(V=>V.rockUnit===D.rockUnit&&!V.isRegolith);!O||O.zBottom<=a+.5||Math.abs(O.zBottom-D.zBottom)>28||(t.beginPath(),t.moveTo(w,this.elevToY(D.zBottom,a,l,n)),t.lineTo(L,this.elevToY(O.zBottom,a,l,n)),t.stroke())}}const m=[];if(a<0&&l>0){const E=this.elevToY(0,a,l,n);t.save(),t.strokeStyle="rgba(3, 105, 161, 0.6)",t.lineWidth=1,t.setLineDash([5,4]),t.beginPath(),t.moveTo(n.left,E),t.lineTo(n.right,E),t.stroke(),t.setLineDash([]);const _="0 ม. รทก.";t.font='700 9.5px "Sarabun", sans-serif';const y=t.measureText(_).width+8,w=14,L=n.right-y-4,D=Math.max(n.top+2,E-w-2);t.fillStyle="rgba(240, 249, 255, 0.88)",t.strokeStyle="rgba(3, 105, 161, 0.45)",t.lineWidth=.8,t.beginPath(),t.roundRect(L,D,y,w,3),t.fill(),t.stroke(),t.fillStyle="#0369a1",t.textAlign="center",t.textBaseline="middle",t.fillText(_,L+y/2,D+w/2+.5),m.push({x1:L-4,y1:D-3,x2:L+y+4,y2:D+w+3}),t.restore()}for(const E of r.faultIntersections){const _=E.dipApparentDeg*Math.PI/180,y=Math.tan(_),w=Math.abs(y)>.05?E.distM+(E.surfaceZ-E.bottomZ)/y:E.distM,L=this.distToX(E.distM,c,n),D=this.elevToY(E.surfaceZ,a,l,n),O=this.distToX(w,c,n),V=this.elevToY(E.bottomZ,a,l,n);t.save(),t.strokeStyle="rgba(220, 38, 38, 0.2)",t.lineWidth=12,t.beginPath(),t.moveTo(L,D),t.lineTo(O,V),t.stroke(),t.strokeStyle="rgba(255, 255, 255, 0.92)",t.lineWidth=4.6,t.beginPath(),t.moveTo(L,D),t.lineTo(O,V),t.stroke(),t.strokeStyle="#b91c1c",t.lineWidth=2.4,t.beginPath(),t.moveTo(L,D),t.lineTo(O,V),t.stroke();const H=O-L,X=V-D,B=Math.hypot(H,X)||1,J=H/B,nt=X/B,ft=E.dipApparentDeg>=0,xt=ft?nt:-nt,At=ft?-J:J,Y=(L+O)*.5,tt=(D+V)*.5,st=10,rt=13;this.drawMotionArrow(t,Y+xt*st-J*rt,tt+At*st-nt*rt,Y+xt*st+J*rt,tt+At*st+nt*rt,"#991b1b"),this.drawMotionArrow(t,Y-xt*st+J*rt,tt-At*st+nt*rt,Y-xt*st-J*rt,tt-At*st-nt*rt,"#991b1b");const bt=`รอยเลื่อน (${Math.round(Math.abs(E.dipApparentDeg))}°)`;t.font='700 10.5px "Sarabun", sans-serif';const wt=t.measureText(bt).width+10,Lt=Math.max(n.left+4,Math.min(n.right-wt-4,L-wt/2)),te=Math.max(n.top+3,D-22);t.fillStyle="rgba(153, 27, 27, 0.92)",t.beginPath(),t.roundRect(Lt,te,wt,17,4),t.fill(),t.fillStyle="#ffffff",t.textAlign="center",t.textBaseline="middle",t.fillText(bt,Lt+wt/2,te+8.8),m.push({x1:Lt-3,y1:te-3,x2:Lt+wt+3,y2:te+20}),t.restore()}t.beginPath();for(let E=0;E<o.length;E++){const _=this.distToX(o[E].distM,c,n),y=this.elevToY(o[E].surfaceElev,a,l,n);E===0?t.moveTo(_,y):t.lineTo(_,y)}t.strokeStyle="#0f172a",t.lineWidth=2.3,t.lineJoin="round",t.stroke();const u=(E,_,y,w)=>m.some(L=>!(y<L.x1||E>L.x2||w<L.y1||_>L.y2));t.save(),t.font='700 10.5px "Prompt", "Sarabun", sans-serif',t.textAlign="center",t.textBaseline="middle";const S=17;for(const[E,_]of Object.entries(p)){if(!_||_.score<12)continue;const y=this.geology.getRockUnitById(E),w=y.dmrCode,L=Math.max(26,t.measureText(w).width+10),D=n.left+L/2+4,O=n.right-L/2-4,V=Math.max(n.top+S/2+3,_.yTop+S/2+2),H=Math.min(n.bottom-S/2-3,_.yBot-S/2-2);let X=Math.max(D,Math.min(O,_.cx)),B=Math.max(n.top+S/2+3,Math.min(n.bottom-S/2-3,_.cy));if(u(X-L/2,B-S/2,X+L/2,B+S/2)){const J=[[X,Math.max(V,B-20)],[X,Math.min(H,B+20)],[Math.max(D,X-48),B],[Math.min(O,X+48),B],[Math.max(D,X-48),Math.max(V,B-18)],[Math.max(D,X-48),Math.min(H,B+18)]];for(const[nt,ft]of J)if(!u(nt-L/2,ft-S/2,nt+L/2,ft+S/2)){X=nt,B=ft;break}}m.push({x1:X-L/2-3,y1:B-S/2-3,x2:X+L/2+3,y2:B+S/2+3}),t.fillStyle="rgba(255, 255, 255, 0.88)",t.strokeStyle=y.strokeColor,t.lineWidth=1.2,t.beginPath(),t.roundRect(X-L/2,B-S/2,L,S,4),t.fill(),t.stroke(),t.fillStyle="#0f172a",t.fillText(w,X,B+.5)}t.restore();const T=this.pointerDistM??this.highlightDistM;if(T!==null&&T>=0&&T<=c){const E=this.distToX(T,c,n),_=this.findNearestColumn(T);if(t.save(),t.strokeStyle="#2E7770",t.lineWidth=1.6,t.setLineDash([4,3]),t.beginPath(),t.moveTo(E,n.top),t.lineTo(E,n.bottom),t.stroke(),t.setLineDash([]),_){const y=this.elevToY(_.surfaceElev,a,l,n);t.fillStyle="#2E7770",t.strokeStyle="#ffffff",t.lineWidth=2,t.beginPath(),t.arc(E,y,4.5,0,Math.PI*2),t.fill(),t.stroke()}if(this.pointerZ!==null){const y=this.elevToY(this.pointerZ,a,l,n);t.fillStyle="#ffffff",t.strokeStyle="#2E7770",t.lineWidth=2,t.beginPath(),t.arc(E,y,3.5,0,Math.PI*2),t.fill(),t.stroke()}t.restore()}t.restore(),t.strokeStyle="#B6C7C0",t.lineWidth=1.2,t.strokeRect(n.left,n.top,n.width,n.height),t.save();const M=this.height<150;t.font=`600 ${M?9.5:10.5}px "Sarabun", sans-serif`,t.fillStyle="#3B4F4F",t.textBaseline="top";const P=Math.max(3,Math.floor(n.width/76)),R=c/P,A=R>800?1e3:R>450?500:R>220?250:R>120?200:100;for(let E=0;E<=c;E+=A){const _=this.distToX(E,c,n);t.strokeStyle="#B6C7C0",t.beginPath(),t.moveTo(_,n.bottom),t.lineTo(_,n.bottom+3.5),t.stroke();const y=`${Math.round(E).toLocaleString()} ม.`;_<n.left+22?t.textAlign="left":_>n.right-22?t.textAlign="right":t.textAlign="center",t.fillText(y,_,n.bottom+4.5)}t.font=`700 ${M?11:12}px "Prompt", "Sarabun", sans-serif`,t.fillStyle="#2E7770",t.textAlign="left",t.textBaseline="bottom",t.fillText("A",n.left+4,n.top-1.5),t.textAlign="right",t.fillText("A'",n.right-4,n.top-1.5),t.save(),t.translate(11,n.top+n.height/2),t.rotate(-Math.PI/2),t.font=`600 ${M?9:10}px "Sarabun", sans-serif`,t.fillStyle="#566A6A",t.textAlign="center",t.textBaseline="middle",t.fillText(M?"สูง (ม.)":"ระดับความสูง (ม. รทก.)",0,0),t.restore(),t.restore()}drawMotionArrow(t,e,i,n,r,o){const a=Math.atan2(r-i,n-e),l=6;t.save(),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=4,t.lineCap="round",t.beginPath(),t.moveTo(e,i),t.lineTo(n,r),t.stroke(),t.strokeStyle=o,t.lineWidth=2,t.beginPath(),t.moveTo(e,i),t.lineTo(n,r),t.moveTo(n,r),t.lineTo(n-l*Math.cos(a-.5),r-l*Math.sin(a-.5)),t.moveTo(n,r),t.lineTo(n-l*Math.cos(a+.5),r-l*Math.sin(a+.5)),t.stroke(),t.restore()}}const Lr=["Qa","Trgr","P","CP","SD"];function Oa(s){const t=s.replace("#",""),e=parseInt(t,16);return[e>>16&255,e>>8&255,e&255]}function Ie(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ba(s,t=34){const e=t;let i="";switch(s.pattern){case"granite":i=`
        <path d="M7 9h6M10 6v6 M21 10h6M24 7v6 M14 23h6M17 20v6 M4 25h5M6.5 22.5v5" stroke="${s.strokeColor}" stroke-width="1.3" stroke-linecap="round" opacity="0.72"/>
      `;break;case"limestone":i=`
        <path d="M0 11h34 M0 22h34 M11 0v11 M25 0v11 M6 11v11 M19 11v11 M13 22v12 M27 22v12" stroke="${s.strokeColor}" stroke-width="1.1" opacity="0.65"/>
      `;break;case"clastic":i=`
        <path d="M3 8h9 M18 8h11 M7 17h12 M24 17h7 M3 26h10 M19 26h11" stroke="${s.strokeColor}" stroke-width="1.3" stroke-linecap="round" opacity="0.72"/>
        <circle cx="15" cy="12" r="1.1" fill="${s.strokeColor}" opacity="0.7"/>
        <circle cx="28" cy="12" r="1.1" fill="${s.strokeColor}" opacity="0.7"/>
        <circle cx="15" cy="22" r="1.1" fill="${s.strokeColor}" opacity="0.7"/>
      `;break;case"metamorphic":i=`
        <path d="M0 9 Q8 5 17 9 T34 9 M0 18 Q8 14 17 18 T34 18 M0 27 Q8 23 17 27 T34 27" fill="none" stroke="${s.strokeColor}" stroke-width="1.3" opacity="0.7"/>
      `;break;case"alluvium":i=`
        <circle cx="7" cy="8" r="1.5" fill="${s.strokeColor}" opacity="0.72"/>
        <circle cx="18" cy="7" r="1.1" fill="${s.strokeColor}" opacity="0.72"/>
        <circle cx="28" cy="11" r="1.6" fill="${s.strokeColor}" opacity="0.72"/>
        <circle cx="12" cy="18" r="1.2" fill="${s.strokeColor}" opacity="0.72"/>
        <circle cx="23" cy="20" r="1.7" fill="${s.strokeColor}" opacity="0.72"/>
        <circle cx="7" cy="27" r="1.4" fill="${s.strokeColor}" opacity="0.72"/>
        <circle cx="28" cy="27" r="1.2" fill="${s.strokeColor}" opacity="0.72"/>
      `;break}return`<svg class="geo-rock-swatch" width="${e}" height="${e}" viewBox="0 0 34 34" aria-hidden="true" style="border:1.5px solid ${s.strokeColor};">
    <rect width="34" height="34" fill="${s.color}"/>
    ${i}
  </svg>`}const Bh=[{id:"Trgr",x:760,y:3340},{id:"P",x:3260,y:3220},{id:"CP",x:3220,y:1480},{id:"SD",x:1050,y:1120},{id:"Qa",x:2290,y:1120}];class zh{geology;cachedWorldSize=0;geologyCanvas=null;riskCanvas=null;constructor(t){this.geology=t??Ui}ensureCaches(t){this.geologyCanvas&&this.riskCanvas&&this.cachedWorldSize===t||(this.cachedWorldSize=t,this.geologyCanvas=this.buildGeologyCanvas(t),this.riskCanvas=this.buildRiskCanvas(t))}buildGeologyCanvas(t){const n=new Uint8Array(4e4);this.geology.getRockCatalog();const r=new Map,o=[],a=[];Lr.forEach((v,m)=>{r.set(v,m);const u=this.geology.getRockUnitById(v);o.push(Oa(u.color)),a.push(Oa(u.strokeColor))});for(let v=0;v<200;v++){const m=(1-(v+.5)/200)*t;for(let u=0;u<200;u++){const S=(u+.5)/200*t,T=this.geology.getSurfaceRockUnit(S,m);n[v*200+u]=r.get(T)??0}}const l=document.createElement("canvas");l.width=200,l.height=200;const c=l.getContext("2d");if(c){const v=c.createImageData(200,200),m=v.data;for(let u=0;u<200;u++)for(let S=0;S<200;S++){const T=u*200+S,M=n[T],[P,R,A]=o[M],E=S+1<200&&n[T+1]!==M||u+1<200&&n[T+200]!==M,_=T*4;if(E){const[y,w,L]=a[M];m[_]=Math.round(P*.38+y*.62),m[_+1]=Math.round(R*.38+w*.62),m[_+2]=Math.round(A*.38+L*.62)}else m[_]=P,m[_+1]=R,m[_+2]=A;m[_+3]=255}c.putImageData(v,0,0)}const d=document.createElement("canvas");d.width=512,d.height=512;const h=d.getContext("2d");if(!h)return d;h.imageSmoothingEnabled=!0,h.drawImage(l,0,0,512,512);const f=Lr.map(v=>this.geology.getRockUnitById(v).strokeColor),p=Lr.map(v=>this.geology.getRockUnitById(v).pattern),g=18;h.lineCap="round";for(let v=g/2;v<512;v+=g){const m=Math.floor(v/g),u=Math.min(199,Math.floor(v/512*200));for(let S=g/2;S<512;S+=g){const T=Math.min(199,Math.floor(S/512*200)),M=n[u*200+T],P=p[M],R=f[M],A=(m%2===0?0:g*.45)-g*.2,E=S+A,_=v;h.strokeStyle=R,h.fillStyle=R,P==="granite"?(h.globalAlpha=.36,h.lineWidth=1.25,h.beginPath(),h.moveTo(E-3.2,_),h.lineTo(E+3.2,_),h.moveTo(E,_-3.2),h.lineTo(E,_+3.2),h.stroke()):P==="limestone"?(h.globalAlpha=.34,h.lineWidth=1.05,h.beginPath(),h.moveTo(S-g*.5,v),h.lineTo(S+g*.5,v),h.moveTo(E,v-g*.5),h.lineTo(E,v),h.stroke()):P==="clastic"?(h.globalAlpha=.34,h.lineWidth=1.15,h.beginPath(),h.moveTo(E-4.5,_-1.5),h.lineTo(E+4.5,_-1.5),h.stroke(),h.beginPath(),h.arc(E+1,_+3.2,1.1,0,Math.PI*2),h.fill()):P==="metamorphic"?(h.globalAlpha=.32,h.lineWidth=1.15,h.beginPath(),h.moveTo(E-6,_),h.quadraticCurveTo(E-3,_-2.6,E,_),h.quadraticCurveTo(E+3,_+2.6,E+6,_),h.stroke()):P==="alluvium"&&(h.globalAlpha=.38,h.beginPath(),h.arc(E-2.5,_-1.5,1.25,0,Math.PI*2),h.arc(E+3.2,_+2.2,1,0,Math.PI*2),h.fill())}}return h.globalAlpha=1,d}buildRiskCanvas(t){const n=document.createElement("canvas");n.width=101,n.height=101;const r=n.getContext("2d");if(!r)return n;const o=r.createImageData(101,101),a=o.data;for(let d=0;d<101;d++){const h=(1-d/100)*t;for(let f=0;f<101;f++){const p=f/100*t,g=this.geology.getGeologyAtPoint(p,h),v=(d*101+f)*4;switch(g.landslide.level){case"very_high":a[v]=220,a[v+1]=38,a[v+2]=38,a[v+3]=205;break;case"high":a[v]=234,a[v+1]=88,a[v+2]=12,a[v+3]=180;break;case"moderate":a[v]=245,a[v+1]=158,a[v+2]=11,a[v+3]=135;break;case"low":default:a[v]=34,a[v+1]=197,a[v+2]=94,a[v+3]=88;break}}}r.putImageData(o,0,0);const l=document.createElement("canvas");l.width=512,l.height=512;const c=l.getContext("2d");return c&&(c.imageSmoothingEnabled=!0,c.drawImage(n,0,0,512,512)),l}paintGeologyLayer(t,e,i,n,r,o){if(!(!r.showGeology&&!r.showLandslideRisk)){if(this.ensureCaches(n),t.save(),r.showGeology&&this.geologyCanvas){const a=Math.max(0,Math.min(1,r.geologyOpacity));if(t.globalAlpha=a,t.drawImage(this.geologyCanvas,0,0,e,i),a>=.2){t.globalAlpha=Math.min(.92,a+.18);const l=Math.max(11,Math.min(14,Math.round(e/46)));t.font=`700 ${l}px "Prompt", "Sarabun", sans-serif`,t.textAlign="center",t.textBaseline="middle";for(const c of Bh){const d=this.geology.getRockUnitById(c.id),h=c.x/n*e,f=(1-c.y/n)*i;t.lineWidth=3.5,t.strokeStyle="rgba(255, 255, 255, 0.9)",t.strokeText(d.dmrCode,h,f),t.fillStyle=d.strokeColor,t.fillText(d.dmrCode,h,f)}}}r.showLandslideRisk&&this.riskCanvas&&(t.globalAlpha=r.showGeology?.64:.82,t.drawImage(this.riskCanvas,0,0,e,i)),t.restore()}}paintStructuralSymbols(t,e,i,n,r,o){if(!r.showFaults&&!r.showStrikeDip)return;const a=e/n;if(t.save(),r.showFaults){const l=this.geology.getFaultLines();for(const d of l){if(d.points.length<2)continue;const h=d.points.map(w=>o(w));t.save(),t.beginPath(),t.moveTo(h[0].cx,h[0].cy);for(let w=1;w<h.length;w++)t.lineTo(h[w].cx,h[w].cy);t.strokeStyle="rgba(220, 38, 38, 0.14)",t.lineWidth=Math.max(12,320*a),t.lineCap="round",t.lineJoin="round",t.stroke(),t.restore(),t.beginPath(),t.moveTo(h[0].cx,h[0].cy);for(let w=1;w<h.length;w++)t.lineTo(h[w].cx,h[w].cy);t.strokeStyle="rgba(255, 255, 255, 0.92)",t.lineWidth=5.2,t.lineCap="round",t.lineJoin="round",t.stroke(),t.beginPath(),t.moveTo(h[0].cx,h[0].cy);for(let w=1;w<h.length;w++)t.lineTo(h[w].cx,h[w].cy);t.strokeStyle="#991b1b",t.lineWidth=2.6,t.setLineDash([12,4,4,4]),t.stroke(),t.setLineDash([]);const f=d.dipDirectionDeg*Math.PI/180,p=Math.sin(f),g=-Math.cos(f),v=Math.max(7,Math.min(11,e/65));t.strokeStyle="#991b1b",t.fillStyle="#991b1b",t.lineWidth=2.2;for(let w=1;w<h.length-1;w+=2){const L=h[w],D=L.cx+p*v,O=L.cy+g*v;t.beginPath(),t.moveTo(L.cx,L.cy),t.lineTo(D,O),t.stroke(),t.beginPath(),t.arc(D,O,2.2,0,Math.PI*2),t.fill()}const m=Math.floor(h.length*.44),u=h[m],S=h[Math.min(h.length-1,m+1)],T=Math.atan2(S.cy-u.cy,S.cx-u.cx);t.save();const M=Math.max(10,Math.min(12,Math.round(e/56)));t.font=`700 ${M}px "Sarabun", sans-serif`,t.textAlign="center",t.textBaseline="middle";const P=17,R=u.cx-p*P,A=u.cy-g*P,E=u.cx+p*P,_=u.cy+g*P;t.lineWidth=3,t.strokeStyle="rgba(255,255,255,0.92)",t.strokeText("U",R,A),t.strokeText("D",E,_),t.fillStyle="#7f1d1d",t.fillText("U",R,A),t.fillText("D",E,_);const y=h[Math.floor(h.length*.72)];t.translate(y.cx-p*14,y.cy-g*14),t.rotate(T),t.font=`700 ${M}px "Sarabun", sans-serif`,t.strokeStyle="rgba(255,255,255,0.95)",t.lineWidth=3.5,t.strokeText("แนวรอยเลื่อน (Fault)",0,0),t.fillStyle="#991b1b",t.fillText("แนวรอยเลื่อน (Fault)",0,0),t.restore()}const c=this.geology.getFoldAxes();for(const d of c){if(d.points.length<2)continue;const h=d.points.map(A=>o(A)),f=d.foldType==="anticline",p=f?"#4338ca":"#0369a1",g=Math.max(9,Math.min(13,e/55)),v=Math.max(4.5,g*.45);t.save(),t.beginPath(),t.moveTo(h[0].cx,h[0].cy);for(let A=1;A<h.length;A++)t.lineTo(h[A].cx,h[A].cy);t.strokeStyle="rgba(255, 255, 255, 0.9)",t.lineWidth=4.6,t.lineCap="round",t.lineJoin="round",t.stroke(),t.beginPath(),t.moveTo(h[0].cx,h[0].cy);for(let A=1;A<h.length;A++)t.lineTo(h[A].cx,h[A].cy);t.strokeStyle=p,t.lineWidth=2.1,t.setLineDash(f?[]:[10,4]),t.stroke(),t.setLineDash([]);const m=[.28,.72];for(const A of m){const E=Math.max(1,Math.min(h.length-2,Math.floor(h.length*A))),_=h[E],y=h[E-1],w=h[E+1],L=w.cx-y.cx,D=w.cy-y.cy,O=Math.hypot(L,D)||1,V=-D/O,H=L/O;for(const X of[-1,1]){const B=_.cx+X*V*g,J=_.cy+X*H*g,nt=_.cx+X*V*2.2,ft=_.cy+X*H*2.2,xt=f?B:nt,At=f?J:ft,Y=f?X*V:-X*V,tt=f?X*H:-X*H,st=Math.atan2(tt,Y);t.strokeStyle="rgba(255, 255, 255, 0.92)",t.lineWidth=3.8,t.beginPath(),t.moveTo(nt,ft),t.lineTo(B,J),t.moveTo(xt,At),t.lineTo(xt-v*Math.cos(st-.55),At-v*Math.sin(st-.55)),t.moveTo(xt,At),t.lineTo(xt-v*Math.cos(st+.55),At-v*Math.sin(st+.55)),t.stroke(),t.strokeStyle=p,t.lineWidth=1.9,t.beginPath(),t.moveTo(nt,ft),t.lineTo(B,J),t.moveTo(xt,At),t.lineTo(xt-v*Math.cos(st-.55),At-v*Math.sin(st-.55)),t.moveTo(xt,At),t.lineTo(xt-v*Math.cos(st+.55),At-v*Math.sin(st+.55)),t.stroke()}}const u=Math.floor(h.length*.5),S=h[u],T=h[Math.min(h.length-1,u+1)];let M=Math.atan2(T.cy-S.cy,T.cx-S.cx);M>Math.PI/2&&(M-=Math.PI),M<-Math.PI/2&&(M+=Math.PI);const P=Math.max(9.5,Math.min(11.5,Math.round(e/58))),R=f?"ประทุนคว่ำ (Anticline)":"ประทุนหงาย (Syncline)";t.save(),t.translate(S.cx,S.cy),t.rotate(M),t.font=`700 ${P}px "Sarabun", sans-serif`,t.textAlign="center",t.textBaseline="bottom",t.strokeStyle="rgba(255, 255, 255, 0.94)",t.lineWidth=3.4,t.strokeText(R,0,-5),t.fillStyle=p,t.fillText(R,0,-5),t.restore(),t.restore()}}if(r.showStrikeDip){const l=this.geology.getStrikeDipSymbols(),c=Math.max(8,Math.min(12,e/60)),d=c*.65,h=Math.max(9.5,Math.min(11.5,e/62));for(const f of l){const p=o({x:f.x,y:f.y}),g=f.strikeDeg*Math.PI/180,v=f.dipDirectionDeg*Math.PI/180,m=Math.sin(g)*c,u=-Math.cos(g)*c,S=Math.sin(v)*d,T=-Math.cos(v)*d;t.strokeStyle="rgba(255, 255, 255, 0.92)",t.lineWidth=4,t.lineCap="round",t.beginPath(),t.moveTo(p.cx-m,p.cy-u),t.lineTo(p.cx+m,p.cy+u),t.moveTo(p.cx,p.cy),t.lineTo(p.cx+S,p.cy+T),t.stroke(),t.strokeStyle="#0f172a",t.lineWidth=1.9,t.beginPath(),t.moveTo(p.cx-m,p.cy-u),t.lineTo(p.cx+m,p.cy+u),t.moveTo(p.cx,p.cy),t.lineTo(p.cx+S,p.cy+T),t.stroke();const M=p.cx+Math.sin(v)*(d+9),P=p.cy-Math.cos(v)*(d+9);t.font=`700 ${h}px "Sarabun", sans-serif`,t.textAlign="center",t.textBaseline="middle",t.lineWidth=3,t.strokeStyle="rgba(255, 255, 255, 0.92)",t.strokeText(`${f.dipDeg}°`,M,P),t.fillStyle="#0f172a",t.fillText(`${f.dipDeg}°`,M,P)}}t.restore()}paintGeologyOnTextureCanvas(t,e,i,n,r){this.paintGeologyLayer(t,e,i,r.worldSize,n,r),this.paintStructuralSymbols(t,e,i,r.worldSize,n,o=>({cx:o.x/r.worldSize*e,cy:(1-o.y/r.worldSize)*i}))}renderLegendHTML(t){return`
      <div class="geo-legend">
        <div class="geo-provenance-strip" aria-label="แหล่งที่มาและประเภทข้อมูล">
          <span class="ui-badge ui-badge--sim">แบบจำลองเพื่อการศึกษา (คลองบาเจาะ จ.ยะลา)</span>
          <span class="ui-badge ui-badge--ref">อ้างอิงโทนสี/รหัส สสวท. หน้า 79 • ทธ.</span>
        </div>
        <div class="geo-legend-head">
          <h4 class="geo-legend-title">ลำดับชั้นหิน (อายุน้อย → อายุมาก)</h4>
          <span class="geo-legend-source">มาตราส่วนจำลอง 1:50,000</span>
        </div>
        <div class="geo-rock-list">
          ${[...this.geology.getRockCatalog()].sort((n,r)=>r.stratOrder-n.stratOrder).map(n=>`
          <div class="geo-rock-card${t===n.id?" is-selected":""}" data-rock-id="${n.id}">
            ${Ba(n,34)}
            <div class="geo-rock-meta">
              <div class="geo-rock-title-row">
                <span class="geo-code-chip" style="background:${n.color};border-color:${n.strokeColor};">${Ie(n.dmrCode)}</span>
                <strong class="geo-rock-name">${Ie(n.nameThai)}</strong>
              </div>
              <div class="geo-rock-age">
                ${Ie(n.ageThai)} • <span>${Ie(n.category)}</span>
              </div>
              <div class="geo-rock-note">
                ${Ie(n.landUseNoteThai)}
              </div>
            </div>
          </div>
        `).join("")}
        </div>
        <div class="geo-struct-box">
          <div class="geo-struct-heading">สัญลักษณ์โครงสร้างธรณีวิทยา (รอยเลื่อน • รอยคดโค้ง • การวางตัวชั้นหิน)</div>
          <div class="geo-struct-items">
            <span class="geo-struct-item">
              <svg width="34" height="14" viewBox="0 0 34 14" aria-hidden="true">
                <line x1="2" y1="6" x2="32" y2="6" stroke="#991b1b" stroke-width="2.2" stroke-dasharray="7 2 2 2"/>
                <line x1="12" y1="6" x2="12" y2="12" stroke="#991b1b" stroke-width="1.8"/>
                <circle cx="12" cy="12" r="1.8" fill="#991b1b"/>
                <line x1="24" y1="6" x2="24" y2="12" stroke="#991b1b" stroke-width="1.8"/>
                <circle cx="24" cy="12" r="1.8" fill="#991b1b"/>
              </svg>
              รอยเลื่อนปกติ (จุดชี้ฝั่งทรุดตัว D)
            </span>
            <span class="geo-struct-item">
              <svg width="30" height="18" viewBox="0 0 30 18" aria-hidden="true">
                <line x1="15" y1="2" x2="15" y2="16" stroke="#4338ca" stroke-width="2"/>
                <path d="M13 9H4M7 6L4 9L7 12 M17 9H26M23 6L26 9L23 12" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              รอยคดโค้งประทุนคว่ำ (Anticline ←|→)
            </span>
            <span class="geo-struct-item">
              <svg width="30" height="18" viewBox="0 0 30 18" aria-hidden="true">
                <line x1="15" y1="2" x2="15" y2="16" stroke="#0369a1" stroke-width="2" stroke-dasharray="4 2"/>
                <path d="M3 9H12M9 6L12 9L9 12 M27 9H18M21 6L18 9L21 12" fill="none" stroke="#0369a1" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              รอยคดโค้งประทุนหงาย (Syncline →|←)
            </span>
            <span class="geo-struct-item">
              <svg width="26" height="16" viewBox="0 0 26 16" aria-hidden="true">
                <line x1="5" y1="13" x2="17" y2="3" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
                <line x1="11" y1="8" x2="16" y2="12" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
                <text x="18" y="14" font-size="8" font-weight="700" fill="#0f172a">17°</text>
              </svg>
              แนววางตัวและมุมเอียงเทชั้นหิน (Strike &amp; Dip)
            </span>
          </div>
          <div class="geo-struct-heading">ระดับความเสี่ยงภัยดินถล่ม (Landslide Risk • แบบจำลองเกณฑ์ ทธ.)</div>
          <div class="geo-risk-scale">
            <span class="geo-risk-pill geo-risk-pill--low">ต่ำ</span>
            <span class="geo-risk-pill geo-risk-pill--moderate">ปานกลาง</span>
            <span class="geo-risk-pill geo-risk-pill--high">สูง</span>
            <span class="geo-risk-pill geo-risk-pill--very_high">สูงมาก</span>
          </div>
        </div>
      </div>
    `}renderPointInspectorHTML(t,e){const i=Pe(t,e),n=this.geology.getGeologyAtPoint(t,e),r=n.rockUnit,o=n.landslide,a=i.slopeDeg>22?"geo-stat-value--danger":i.slopeDeg>=15?"geo-stat-value--warn":"geo-stat-value--safe",l={low:"var(--status-safe-ink)",moderate:"var(--status-warn-ink)",high:"#9a3412",very_high:"var(--status-danger-ink)"},c=n.inFaultZone?`<span class="geo-fault-badge">⚠ อยู่ในแนวรอยเลื่อน (${Math.round(n.distToFaultM)} ม.)</span>`:`<span>ห่างแนวรอยเลื่อน <strong>${Math.round(n.distToFaultM)} ม.</strong></span>`,d=o.factorsThai.map(h=>`<li>${Ie(h)}</li>`).join("");return`
      <div class="geo-inspector">
        <!-- Topographic Summary -->
        <div class="geo-inspector-card">
          <div class="geo-inspector-head">
            <strong class="geo-inspector-title">ข้อมูลภูมิประเทศ ณ จุดสำรวจ</strong>
            <span class="geo-inspector-coords">E ${Math.round(i.x)} ม., N ${Math.round(i.y)} ม.</span>
          </div>
          <div class="geo-stat-grid">
            <div class="geo-stat-cell">
              <div class="geo-stat-label">ความสูง</div>
              <div class="geo-stat-value">${i.elevation.toFixed(1)} ม.</div>
            </div>
            <div class="geo-stat-cell">
              <div class="geo-stat-label">ความลาดชัน</div>
              <div class="geo-stat-value ${a}">${i.slopeDeg.toFixed(1)}°</div>
            </div>
            <div class="geo-stat-cell">
              <div class="geo-stat-label">ร้อยละชัน</div>
              <div class="geo-stat-value">${i.slopePct.toFixed(0)}%</div>
            </div>
          </div>
          <div class="geo-inspector-sub">
            ภูมิประเทศ: <strong>${Ie(i.landformThai)}</strong> • ห่างคลองหลัก ${Math.round(i.distToMainStream)} ม.
          </div>
        </div>

        <!-- DMR Geological Unit Card -->
        <div class="geo-inspector-card geo-inspector-card--rock" style="border-color:${r.strokeColor};">
          <div style="display:flex;gap:10px;align-items:flex-start;">
            ${Ba(r,40)}
            <div class="geo-rock-meta">
              <div class="geo-rock-title-row">
                <span class="geo-code-chip" style="background:${r.color};border-color:${r.strokeColor};">${Ie(r.dmrCode)}</span>
                <strong class="geo-rock-name">${Ie(r.nameThai)}</strong>
              </div>
              <div class="geo-rock-age">
                ${Ie(r.groupThai)} • ${Ie(r.ageThai)}
              </div>
            </div>
          </div>
          <div class="geo-inspector-details">
            <div><strong>ลักษณะเนื้อหิน:</strong> ${Ie(r.lithologyThai)}</div>
            <div class="geo-inspector-inline-meta">
              <span>ชั้นดินผุพัง (Regolith): <strong>${n.regolithDepthM>0?`~${n.regolithDepthM.toFixed(1)} ม.`:"ตะกอนร่วนสะสมตัว"}</strong></span>
              <span>•</span>
              ${c}
            </div>
          </div>
        </div>

        <!-- Landslide Risk & Land-Use Recommendation -->
        <div class="geo-risk-panel geo-risk-panel--${o.level}">
          <div class="geo-risk-panel-head">
            <strong class="geo-risk-panel-title" style="color:${l[o.level]};">ความเสี่ยงภัยดินถล่ม (เกณฑ์ ทธ.)</strong>
            <span class="geo-risk-score-pill" style="background:${o.color};">
              ระดับ${Ie(o.labelThai)} (${o.score}/100)
            </span>
          </div>
          <div class="geo-risk-bar-track">
            <div class="geo-risk-bar-fill" style="width:${o.score}%;background:${o.color};"></div>
          </div>
          <ul class="geo-risk-factors">
            ${d}
          </ul>
          <div class="geo-risk-rec" style="border-left-color:${o.color};">
            <strong>ข้อเสนอแนะการใช้ประโยชน์พื้นที่:</strong> ${Ie(o.recommendationThai)}
          </div>
        </div>
      </div>
    `}}class Hh{bridge;constructor(t){this.bridge=t}getState(){return this.bridge.getState()}selectLesson(t,e=!0){this.bridge.setMission(t,!e)}setChartTab(t,e=!0){this.bridge.setChartTab(t,e)}enterPresentationMode(){this.bridge.enterPresentationMode()}isPresentationMode(){return this.bridge.isPresentationMode()}applyDemoAction(t){const e=this.bridge.getState();switch(t){case"demo-explore-valley":this.bridge.setRoute([]),this.bridge.patchState({activeTool:"transect",showGeology:!1,showLandslideRisk:!1,showContourLabels:!0}),this.bridge.setTransect(zi[0].transect),this.bridge.setChartTab("profile",!0);break;case"demo-explore-fault":this.bridge.setRoute([]),this.bridge.patchState({activeTool:"transect",showGeology:!0,geologyOpacity:.68,showFaults:!0,showStrikeDip:!0}),this.bridge.setTransect(zi[1].transect),this.bridge.setChartTab("subsurface",!0);break;case"demo-explore-water":this.bridge.patchState({activeTool:"water_drop",showHydrology:!0,showContourLabels:!0}),this.bridge.clearWaterDrops(),this.bridge.addWaterDrop({x:1680,y:2950}),this.bridge.addWaterDrop({x:2320,y:3020});break;case"demo-m1-route-a":this.bridge.setMissionMarkers(He("mission1")),this.bridge.patchState({activeMission:"mission1",showContourLabels:!0}),this.bridge.setRoute(ls.direct.points,!0),this.bridge.setChartTab("profile",!0);break;case"demo-m1-route-c":this.bridge.setMissionMarkers(He("mission1")),this.bridge.patchState({activeMission:"mission1",showContourLabels:!0}),this.bridge.setRoute(ls.moderate.points,!0),this.bridge.setChartTab("profile",!0);break;case"demo-m1-route-b":this.bridge.setMissionMarkers(He("mission1")),this.bridge.patchState({activeMission:"mission1",showContourLabels:!0}),this.bridge.setRoute(ls.gentle.points,!0),this.bridge.setChartTab("profile",!0);break;case"demo-m1-toggle-interval":this.bridge.patchState({contourInterval:e.contourInterval===20?10:20,showContourLabels:!0});break;case"demo-m2-water-vrule":this.bridge.setMissionMarkers(He("mission2","W1")),this.bridge.patchState({activeMission:"mission2",activeTool:"water_drop",showHydrology:!0,showContourLabels:!0}),this.bridge.clearWaterDrops(),this.bridge.addWaterDrop({x:1450,y:3150}),this.bridge.addWaterDrop({x:2420,y:2950}),this.bridge.focusPoint({x:li[0].x,y:li[0].y});break;case"demo-m2-toggle-hydro":this.bridge.patchState({showHydrology:!e.showHydrology});break;case"demo-m2-toggle-geo":{const i=!e.showGeology;this.bridge.patchState({showGeology:i,geologyOpacity:i?.68:e.geologyOpacity,showFaults:!0,showStrikeDip:i});break}case"demo-m2-focus-w2":this.bridge.setMissionMarkers(He("mission2","W2")),this.bridge.patchState({activeMission:"mission2",activeTool:"water_drop",showContourLabels:!0}),this.bridge.clearWaterDrops(),this.bridge.addWaterDrop({x:890,y:3260}),this.bridge.addWaterDrop({x:780,y:3260}),this.bridge.focusPoint({x:li[1].x,y:li[1].y});break;case"demo-m3-geo-overlay":this.bridge.setMissionMarkers(He("mission3")),this.bridge.patchState({activeMission:"mission3",showGeology:!0,geologyOpacity:.68,showFaults:!0,showStrikeDip:!0}),this.bridge.setTransect(gc.mission3.defaultTransect),this.bridge.setChartTab("subsurface",!0);break;case"demo-m3-toggle-risk":this.bridge.patchState({showLandslideRisk:!e.showLandslideRisk});break;case"demo-m3-transect-fault":this.bridge.setTransect({start:{x:1150,y:3100},end:{x:3320,y:2700}}),this.bridge.setChartTab("subsurface",!0);break;case"demo-m3-transect-fold":this.bridge.setTransect({start:{x:1550,y:720},end:{x:3250,y:3080}}),this.bridge.setChartTab("subsurface",!0);break}}}const Gh=["N","NE","E","SE","S","SW","W","NW"];function cs(s,t){const e=t.x-s.x,i=t.y-s.y,n=Math.hypot(e,i),r=ae(s.x,s.y),o=ae(t.x,t.y),a=o-r,l=Math.hypot(n,a),c=n>.001?(Math.atan2(e,i)*180/Math.PI+360)%360:0,d=Gh[Math.round(c/45)%8],h=n>.1?Math.abs(a)/n*100:0,f=n>.1?Math.atan(Math.abs(a)/n)*180/Math.PI:0;return{start:{x:s.x,y:s.y},end:{x:t.x,y:t.y},horizontalDistM:n,slopeDistM:l,bearingDeg:c,bearingCardinal:d,elevStartM:r,elevEndM:o,deltaElevM:a,slopeDeg:f,slopePct:h}}function hs(s){return s<15?"#16a34a":s<=22?"#f59e0b":"#dc2626"}function Wh(s){const t=[[42,198,228,182],[85,220,236,182],[140,239,233,180],[205,235,209,160],[280,219,174,130],[360,197,148,114],[455,186,159,144]];if(s<=t[0][0])return[t[0][1],t[0][2],t[0][3]];for(let i=0;i<t.length-1;i++){const n=t[i],r=t[i+1];if(s<=r[0]){const o=(s-n[0])/(r[0]-n[0]);return[Math.round(n[1]+(r[1]-n[1])*o),Math.round(n[2]+(r[2]-n[2])*o),Math.round(n[3]+(r[3]-n[3])*o)]}}const e=t[t.length-1];return[e[1],e[2],e[3]]}function vc(s,t=1){const{gridSize:e,cellSize:i,elevations:n}=s,r=document.createElement("canvas");r.width=e,r.height=e;const o=r.getContext("2d");if(!o)return r;const a=o.createImageData(e,e),l=a.data,c=-.5,d=.5,h=.7071;for(let f=0;f<e;f++){const p=e-1-f;for(let g=0;g<e;g++){const v=f*e+g,m=n[v],[u,S,T]=Wh(m);let M=1;if(t>0){const R=Math.max(0,g-1),A=Math.min(e-1,g+1),E=Math.max(0,f-1),_=Math.min(e-1,f+1),y=(n[f*e+A]-n[f*e+R])/((A-R)*i||1),w=(n[_*e+g]-n[E*e+g])/((_-E)*i||1),L=1.85;let D=-y*L,O=-w*L,V=1;const H=Math.hypot(D,O,V)||1;D/=H,O/=H,V/=H,M=1+(.78+.36*Math.max(0,D*c+O*d+V*h)-1)*t}const P=(p*e+g)*4;l[P]=Math.max(0,Math.min(255,Math.round(u*M))),l[P+1]=Math.max(0,Math.min(255,Math.round(S*M))),l[P+2]=Math.max(0,Math.min(255,Math.round(T*M))),l[P+3]=255}}return o.putImageData(a,0,0),r}function _c(s,t){const{gridSize:e,cellSize:i,elevations:n,minElevation:r,maxElevation:o}=s,a=Math.ceil(r/t)*t,l=Math.floor(o/t)*t,c=[],d=(h,f,p,g,v)=>{const m=g-p;if(Math.abs(m)<1e-6)return(h+f)*.5;const u=Math.max(0,Math.min(1,(v-p)/m));return h+(f-h)*u};for(let h=a;h<=l;h+=t){const f=[];for(let v=0;v<e-1;v++){const m=v*i,u=(v+1)*i,S=v*e,T=(v+1)*e;for(let M=0;M<e-1;M++){const P=n[S+M],R=n[S+M+1],A=n[T+M+1],E=n[T+M];let _=0;if(P>=h&&(_|=1),R>=h&&(_|=2),A>=h&&(_|=4),E>=h&&(_|=8),_===0||_===15)continue;const y=M*i,w=(M+1)*i,L=O=>{switch(O){case 0:return[d(y,w,P,R,h),m];case 1:return[w,d(m,u,R,A,h)];case 2:return[d(y,w,E,A,h),u];default:return[y,d(m,u,P,E,h)]}},D=(O,V)=>{const[H,X]=L(O),[B,J]=L(V);Math.hypot(B-H,J-X)>.25&&f.push({x1:H,y1:X,x2:B,y2:J})};switch(_){case 1:case 14:D(3,0);break;case 2:case 13:D(0,1);break;case 3:case 12:D(3,1);break;case 4:case 11:D(1,2);break;case 5:{.25*(P+R+A+E)>=h?(D(3,2),D(0,1)):(D(3,0),D(1,2));break}case 6:case 9:D(0,2);break;case 7:case 8:D(3,2);break;case 10:{.25*(P+R+A+E)>=h?(D(3,0),D(1,2)):(D(3,2),D(0,1));break}}}}const p=h%50===0,g=p?Vh(f):[];c.push({elevation:h,isIndex:p,segments:f,polylines:g})}return c}function Vh(s){if(s.length===0)return[];const t=(o,a)=>`${Math.round(o*2)},${Math.round(a*2)}`,e=new Map;for(let o=0;o<s.length;o++){const a=s[o],l=t(a.x1,a.y1),c=t(a.x2,a.y2);let d=e.get(l);d||(d=[],e.set(l,d)),d.push(o);let h=e.get(c);h||(h=[],e.set(c,h)),h.push(o)}const i=new Uint8Array(s.length),n=[],r=o=>{const a=e.get(o);if(!a)return-1;for(let l=0;l<a.length;l++)if(!i[a[l]])return a[l];return-1};for(let o=0;o<s.length;o++){if(i[o])continue;i[o]=1;const a=s[o],l=[{x:a.x1,y:a.y1},{x:a.x2,y:a.y2}];for(;;){const c=l[l.length-1],d=t(c.x,c.y),h=r(d);if(h<0)break;i[h]=1;const f=s[h];t(f.x1,f.y1)===d?l.push({x:f.x2,y:f.y2}):l.push({x:f.x1,y:f.y1})}for(;;){const c=l[0],d=t(c.x,c.y),h=r(d);if(h<0)break;i[h]=1;const f=s[h];t(f.x1,f.y1)===d?l.unshift({x:f.x2,y:f.y2}):l.unshift({x:f.x1,y:f.y1})}n.push(l)}return n}class ds{container;grid;callbacks;state;geoRenderer=null;canvas;ctx;resizeObserver;baseReliefCanvas;contourCache=new Map;cssW=600;cssH=600;mapX=40;mapY=16;mapSize=520;static MIN_ZOOM=1;static MAX_ZOOM=4;zoom=1;viewCenterX=2e3;viewCenterY=2e3;transect=null;route=[];markers=[];inspectPoint=null;hoverPoint=null;measureStart=null;measureEnd=null;measurePreviewEnd=null;measureResult=null;emittingMeasure=!1;waterDrops=[];activePointerId=null;activePointers=new Map;pinchPrevDist=0;pinchPrevMid=null;dragMode="none";dragStartWorld=null;panLastPx=null;lastHoverSent=!1;rafId=null;resizeRafId=null;dirty=!0;destroyed=!1;constructor(t){this.container=t.container,this.grid=t.grid,this.state={...t.initialState},this.callbacks=t.callbacks,this.viewCenterX=this.grid.worldSize*.5,this.viewCenterY=this.grid.worldSize*.5,this.canvas=document.createElement("canvas"),this.canvas.className="topo2d-canvas",this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.display="block",this.canvas.style.touchAction="none",this.canvas.style.userSelect="none",this.canvas.setAttribute("aria-label","แผนที่ภูมิประเทศ 2 มิติ เส้นชั้นความสูง พื้นที่ศึกษาจังหวัดยะลา"),this.container.innerHTML="",this.container.appendChild(this.canvas);const e=this.canvas.getContext("2d");if(!e)throw new Error("Failed to initialize 2D canvas context");this.ctx=e,this.baseReliefCanvas=vc(this.grid,1),this.getContours(this.state.contourInterval),this.canvas.addEventListener("pointerdown",this.handlePointerDown),this.canvas.addEventListener("pointermove",this.handlePointerMove),this.canvas.addEventListener("pointerup",this.handlePointerUp),this.canvas.addEventListener("pointercancel",this.handlePointerUp),this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("wheel",this.handleWheel,{passive:!1}),this.resizeObserver=new ResizeObserver(()=>{this.resizeRafId===null&&(this.resizeRafId=requestAnimationFrame(()=>{this.resizeRafId=null,this.resize()}))}),this.resizeObserver.observe(this.container),this.updateCursor(),this.resize()}getContours(t){let e=this.contourCache.get(t);return e||(e=_c(this.grid,t),this.contourCache.set(t,e)),e}setState(t){const e=this.state.activeTool;this.state={...t},e==="measure"&&t.activeTool!=="measure"&&(this.measurePreviewEnd=null),this.updateCursor(),this.requestRender()}setGeoRenderer(t){this.geoRenderer=t,this.requestRender()}setTransect(t){this.transect=t?{start:{...t.start},end:{...t.end}}:null,this.requestRender()}setRoute(t){this.route=t.map(e=>({...e})),this.requestRender()}setMarkers(t){this.markers=t.map(e=>({...e})),this.requestRender()}setInspectPoint(t){this.inspectPoint=t?{...t}:null,this.requestRender()}setHoverPoint(t){this.hoverPoint=t?{...t}:null,this.requestRender()}setMeasure(t){this.emittingMeasure||(t?(this.measureStart={...t.start},this.measureEnd={...t.end},this.measurePreviewEnd=null,this.measureResult={...t,start:{...t.start},end:{...t.end}}):(this.measureStart=null,this.measureEnd=null,this.measurePreviewEnd=null,this.measureResult=null),this.requestRender())}emitMeasure(t){this.emittingMeasure=!0;try{this.callbacks.onMeasureChange?.(t?{...t,start:{...t.start},end:{...t.end}}:null)}finally{this.emittingMeasure=!1}}clearMeasure(){this.measureStart=null,this.measureEnd=null,this.measurePreviewEnd=null,this.measureResult=null,this.requestRender()}zoomIn(){this.setZoom(this.zoom*1.35)}zoomOut(){this.setZoom(this.zoom/1.35)}resetView(){const t=this.zoom;this.zoom=ds.MIN_ZOOM,this.viewCenterX=this.grid.worldSize*.5,this.viewCenterY=this.grid.worldSize*.5,Math.abs(t-this.zoom)>1e-4&&this.callbacks.onZoomChange?.(this.zoom),this.requestRender()}getZoom(){return this.zoom}clampViewCenter(){const e=this.grid.worldSize/this.zoom*.5;this.viewCenterX=Math.max(e,Math.min(this.grid.worldSize-e,this.viewCenterX)),this.viewCenterY=Math.max(e,Math.min(this.grid.worldSize-e,this.viewCenterY))}getVisibleWorldBounds(){const t=this.grid.worldSize/this.zoom,e=t*.5,i=Math.max(e,Math.min(this.grid.worldSize-e,this.viewCenterX)),n=Math.max(e,Math.min(this.grid.worldSize-e,this.viewCenterY));return{minX:i-e,maxX:i+e,minY:n-e,maxY:n+e,span:t}}setZoom(t,e){const i=Math.max(ds.MIN_ZOOM,Math.min(ds.MAX_ZOOM,t)),n=Math.abs(i-this.zoom)>1e-4;if(!n&&!e)return;let r=null,o=.5,a=.5;if(e&&this.mapSize>0&&(r=this.canvasToWorld(e.cx,e.cy),o=(e.cx-this.mapX)/this.mapSize,a=(e.cy-this.mapY)/this.mapSize),this.zoom=i,r){const l=this.grid.worldSize/this.zoom;this.viewCenterX=r.x+(.5-o)*l,this.viewCenterY=r.y+(a-.5)*l}this.clampViewCenter(),n&&this.callbacks.onZoomChange?.(this.zoom),this.requestRender()}addWaterDrop(t){const e={x:Math.max(0,Math.min(this.grid.worldSize,t.x)),y:Math.max(0,Math.min(this.grid.worldSize,t.y))},i=performance.now(),n=this.waterDrops[this.waterDrops.length-1];if(n&&i-n.startTime<250&&Math.hypot(n.start.x-e.x,n.start.y-e.y)<12)return;const r=tc(e);if(r.length<2)return;const o=[0];let a=0;for(let l=1;l<r.length;l++)a+=Math.hypot(r[l].x-r[l-1].x,r[l].y-r[l-1].y),o.push(a);this.waterDrops.length>=10&&this.waterDrops.shift(),this.waterDrops.push({start:e,path:r,cumDist:o,totalDist:a,startTime:i}),this.ensureAnimationLoop()}clearWaterDrops(){this.waterDrops=[],this.requestRender()}resize(){if(this.destroyed)return;const t=this.container.getBoundingClientRect(),e=Math.floor(t.width),i=Math.floor(t.height);if(e<4||i<4)return;const n=Math.min(window.devicePixelRatio||1,2.5);this.cssW=e,this.cssH=i,this.canvas.width=Math.round(e*n),this.canvas.height=Math.round(i*n),this.ctx.setTransform(n,0,0,n,0,0);const r=window.getComputedStyle(this.container),o=S=>{const T=parseFloat(r.getPropertyValue(S));return Number.isFinite(T)?Math.max(0,T):0},a=o("--map-inset-top"),l=o("--map-inset-right"),c=o("--map-inset-bottom"),d=o("--map-inset-left"),h=e<440||i<400,f=d+(h?32:42),p=l+(h?10:14),g=a+(h?8:12),v=c+(h?24:30),m=Math.max(40,e-f-p),u=Math.max(40,i-g-v);this.mapSize=Math.floor(Math.min(m,u)),this.mapX=Math.floor(f+(m-this.mapSize)*.5),this.mapY=Math.floor(g+(u-this.mapSize)*.5),this.render(performance.now())}destroy(){this.destroyed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.resizeRafId!==null&&(cancelAnimationFrame(this.resizeRafId),this.resizeRafId=null),this.resizeObserver.disconnect(),this.canvas.removeEventListener("pointerdown",this.handlePointerDown),this.canvas.removeEventListener("pointermove",this.handlePointerMove),this.canvas.removeEventListener("pointerup",this.handlePointerUp),this.canvas.removeEventListener("pointercancel",this.handlePointerUp),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("wheel",this.handleWheel),this.canvas.parentElement===this.container&&this.container.removeChild(this.canvas)}worldToCanvas=t=>{const{minX:e,maxY:i,span:n}=this.getVisibleWorldBounds();return{cx:this.mapX+(t.x-e)/n*this.mapSize,cy:this.mapY+(i-t.y)/n*this.mapSize}};canvasToWorld(t,e){const{minX:i,maxY:n,span:r}=this.getVisibleWorldBounds(),o=(t-this.mapX)/(this.mapSize||1),a=(e-this.mapY)/(this.mapSize||1);return{x:Math.max(0,Math.min(this.grid.worldSize,i+o*r)),y:Math.max(0,Math.min(this.grid.worldSize,n-a*r))}}isInsideMap(t,e,i=12){return t>=this.mapX-i&&t<=this.mapX+this.mapSize+i&&e>=this.mapY-i&&e<=this.mapY+this.mapSize+i}getLocalPoint(t){const e=this.canvas.getBoundingClientRect();return{cx:t.clientX-e.left,cy:t.clientY-e.top}}updateCursor(){if(this.dragMode==="pan"){this.canvas.style.cursor="grabbing";return}switch(this.state.activeTool){case"pan":this.canvas.style.cursor="grab";break;case"transect":case"measure":this.canvas.style.cursor=this.dragMode!=="none"?"grabbing":"crosshair";break;case"route":case"water_drop":this.canvas.style.cursor="crosshair";break;case"pick_site":this.canvas.style.cursor="pointer";break;default:this.canvas.style.cursor="default"}}requestRender(){this.dirty=!0,this.ensureAnimationLoop()}ensureAnimationLoop(){this.destroyed||this.rafId!==null||(this.rafId=requestAnimationFrame(this.tick))}tick=t=>{if(this.rafId=null,this.destroyed)return;const e=this.waterDrops.length>0;(this.dirty||e)&&(this.dirty=!1,this.render(t)),e&&(this.rafId=requestAnimationFrame(this.tick))};handleWheel=t=>{const e=this.canvas.getBoundingClientRect(),i=t.clientX-e.left,n=t.clientY-e.top;if(!this.isInsideMap(i,n,8))return;t.preventDefault();const r=t.deltaY<0?1.16:1/1.16;this.setZoom(this.zoom*r,{cx:i,cy:n})};handlePointerDown=t=>{const{cx:e,cy:i}=this.getLocalPoint(t);if(this.activePointers.set(t.pointerId,{cx:e,cy:i}),this.activePointers.size===2){this.dragMode="none",this.activePointerId=null,this.panLastPx=null;const o=Array.from(this.activePointers.values());this.pinchPrevDist=Math.hypot(o[1].cx-o[0].cx,o[1].cy-o[0].cy),this.pinchPrevMid={cx:(o[0].cx+o[1].cx)*.5,cy:(o[0].cy+o[1].cy)*.5};return}if(this.activePointerId!==null&&this.activePointerId!==t.pointerId||!this.isInsideMap(e,i,18))return;const n=this.canvasToWorld(e,i),r=this.state.activeTool;if(r==="pan"||t.button===1){this.activePointerId=t.pointerId,this.canvas.setPointerCapture(t.pointerId),this.dragMode="pan",this.panLastPx={cx:e,cy:i},this.updateCursor();return}if(r==="measure"){const o=t.pointerType==="touch"?30:22;if(this.measureStart&&this.measureEnd){const a=this.worldToCanvas(this.measureStart),l=this.worldToCanvas(this.measureEnd),c=Math.hypot(e-a.cx,i-a.cy),d=Math.hypot(e-l.cx,i-l.cy);if(c<=o&&c<=d){this.activePointerId=t.pointerId,this.canvas.setPointerCapture(t.pointerId),this.dragMode="measure_a",this.updateCursor();return}if(d<=o){this.activePointerId=t.pointerId,this.canvas.setPointerCapture(t.pointerId),this.dragMode="measure_b",this.updateCursor();return}}!this.measureStart||this.measureEnd?(this.measureStart=n,this.measureEnd=null,this.measurePreviewEnd=null,this.measureResult=null,this.emitMeasure(null)):(this.measureEnd=n,this.measurePreviewEnd=null,this.measureResult=cs(this.measureStart,this.measureEnd),this.emitMeasure(this.measureResult)),this.requestRender();return}if(r==="transect"){this.activePointerId=t.pointerId,this.canvas.setPointerCapture(t.pointerId);const o=t.pointerType==="touch"?32:24;if(this.transect){const a=this.worldToCanvas(this.transect.start),l=this.worldToCanvas(this.transect.end),c=Math.hypot(e-a.cx,i-a.cy),d=Math.hypot(e-l.cx,i-l.cy);if(c<=o&&c<=d){this.dragMode="transect_a",this.updateCursor();return}if(d<=o){this.dragMode="transect_b",this.updateCursor();return}}this.dragMode="transect_new",this.dragStartWorld=n,this.transect={start:n,end:n},this.updateCursor(),this.requestRender();return}if(r==="inspect"){this.inspectPoint=n,this.requestRender(),this.callbacks.onInspectPoint?.(n);return}if(r==="water_drop"){this.addWaterDrop(n),this.callbacks.onWaterDrop?.(n);return}if(r==="pick_site"){const o=t.pointerType==="touch"?40:34;let a=null,l=o;for(const c of this.markers){const d=this.worldToCanvas({x:c.x,y:c.y}),h=Math.hypot(e-d.cx,i-d.cy);h<l&&(l=h,a=c)}if(a){const c={x:a.x,y:a.y};this.inspectPoint=c,this.requestRender(),this.callbacks.onPickSite?.(a.id,c)}else this.inspectPoint=n,this.requestRender(),this.callbacks.onPickSite?.(null,n);return}if(r==="route"){const o=t.pointerType==="touch"?36:28;let a=n,l=o;for(const d of vs){if(d.category!=="village"&&d.category!=="shelter")continue;const h=this.worldToCanvas({x:d.x,y:d.y}),f=Math.hypot(e-h.cx,i-h.cy);f<l&&(l=f,a={x:d.x,y:d.y})}for(const d of this.markers){const h=this.worldToCanvas({x:d.x,y:d.y}),f=Math.hypot(e-h.cx,i-h.cy);f<l&&(l=f,a={x:d.x,y:d.y})}const c=this.route[this.route.length-1];if(!c||Math.hypot(c.x-a.x,c.y-a.y)>25){const d=[...this.route,a];this.route=d,this.requestRender(),this.callbacks.onRouteChange?.(d)}}};handlePointerMove=t=>{const{cx:e,cy:i}=this.getLocalPoint(t);if(this.activePointers.has(t.pointerId)&&this.activePointers.set(t.pointerId,{cx:e,cy:i}),this.activePointers.size===2&&this.pinchPrevMid){const n=Array.from(this.activePointers.values()),r=Math.hypot(n[1].cx-n[0].cx,n[1].cy-n[0].cy),o={cx:(n[0].cx+n[1].cx)*.5,cy:(n[0].cy+n[1].cy)*.5},a=o.cx-this.pinchPrevMid.cx,l=o.cy-this.pinchPrevMid.cy;if(this.mapSize>0){const c=this.grid.worldSize/this.zoom;this.viewCenterX-=a/this.mapSize*c,this.viewCenterY+=l/this.mapSize*c,this.clampViewCenter()}if(this.pinchPrevDist>12&&r>12){const c=r/this.pinchPrevDist;this.setZoom(this.zoom*c,o)}else this.requestRender();this.pinchPrevDist=r,this.pinchPrevMid=o;return}if(this.dragMode==="pan"&&t.pointerId===this.activePointerId&&this.panLastPx){const n=e-this.panLastPx.cx,r=i-this.panLastPx.cy;if(this.panLastPx={cx:e,cy:i},this.mapSize>0){const o=this.grid.worldSize/this.zoom;this.viewCenterX-=n/this.mapSize*o,this.viewCenterY+=r/this.mapSize*o,this.clampViewCenter(),this.requestRender()}return}if((this.dragMode==="measure_a"||this.dragMode==="measure_b")&&t.pointerId===this.activePointerId&&this.measureStart&&this.measureEnd){const n=this.canvasToWorld(e,i);this.dragMode==="measure_a"?this.measureStart=n:this.measureEnd=n,this.measureResult=cs(this.measureStart,this.measureEnd),this.emitMeasure(this.measureResult),this.requestRender();return}if(this.dragMode!=="none"&&t.pointerId===this.activePointerId){const n=this.canvasToWorld(e,i);this.dragMode==="transect_a"&&this.transect?this.transect={start:n,end:this.transect.end}:this.dragMode==="transect_b"&&this.transect?this.transect={start:this.transect.start,end:n}:this.dragMode==="transect_new"&&this.dragStartWorld&&(this.transect={start:this.dragStartWorld,end:n}),this.transect&&Math.hypot(this.transect.end.x-this.transect.start.x,this.transect.end.y-this.transect.start.y)>=40&&this.callbacks.onTransectChange?.({start:{...this.transect.start},end:{...this.transect.end}}),this.requestRender();return}if(t.pointerType!=="touch"&&this.isInsideMap(e,i,0)){const n=this.canvasToWorld(e,i);if(this.lastHoverSent=!0,this.callbacks.onPointerHover?.(n),this.state.activeTool==="transect"&&this.transect){const r=this.worldToCanvas(this.transect.start),o=this.worldToCanvas(this.transect.end),a=Math.hypot(e-r.cx,i-r.cy)<=22||Math.hypot(e-o.cx,i-o.cy)<=22;this.canvas.style.cursor=a?"grab":"crosshair"}else if(this.state.activeTool==="measure")if(this.measureStart&&this.measureEnd){const r=this.worldToCanvas(this.measureStart),o=this.worldToCanvas(this.measureEnd),a=Math.hypot(e-r.cx,i-r.cy)<=20||Math.hypot(e-o.cx,i-o.cy)<=20;this.canvas.style.cursor=a?"grab":"crosshair"}else this.measureStart&&!this.measureEnd&&(this.measurePreviewEnd=n,this.requestRender())}else t.pointerType!=="touch"&&this.lastHoverSent&&(this.lastHoverSent=!1,this.callbacks.onPointerHover?.(null),this.measurePreviewEnd&&(this.measurePreviewEnd=null,this.requestRender()))};handlePointerUp=t=>{this.activePointers.delete(t.pointerId),this.activePointers.size<2&&(this.pinchPrevDist=0,this.pinchPrevMid=null),this.activePointerId===t.pointerId&&(this.canvas.hasPointerCapture(t.pointerId)&&this.canvas.releasePointerCapture(t.pointerId),(this.dragMode==="transect_a"||this.dragMode==="transect_b"||this.dragMode==="transect_new")&&this.transect&&Math.hypot(this.transect.end.x-this.transect.start.x,this.transect.end.y-this.transect.start.y)>=40&&this.callbacks.onTransectChange?.({start:{...this.transect.start},end:{...this.transect.end}}),this.activePointerId=null,this.dragMode="none",this.dragStartWorld=null,this.panLastPx=null,this.updateCursor(),this.requestRender())};handlePointerLeave=()=>{this.lastHoverSent&&(this.lastHoverSent=!1,this.callbacks.onPointerHover?.(null)),this.measurePreviewEnd&&(this.measurePreviewEnd=null,this.requestRender())};render(t){const e=this.ctx;e.clearRect(0,0,this.cssW,this.cssH),e.fillStyle="#F5F7F5",e.fillRect(0,0,this.cssW,this.cssH);const i=this.worldToCanvas({x:0,y:this.grid.worldSize}),n=this.mapSize*this.zoom;e.save(),e.beginPath(),e.rect(this.mapX,this.mapY,this.mapSize,this.mapSize),e.clip(),e.imageSmoothingEnabled=!0,e.drawImage(this.baseReliefCanvas,i.cx,i.cy,n,n),this.geoRenderer&&(this.state.showGeology||this.state.showLandslideRisk)&&(e.save(),e.translate(i.cx,i.cy),this.geoRenderer.paintGeologyLayer(e,n,n,this.grid.worldSize,this.state,this.grid),e.restore()),this.drawCoordinateGrid(e),this.drawContours(e),this.state.showLandforms&&this.drawRidges(e),this.state.showHydrology&&this.drawHydrology(e),this.geoRenderer&&(this.state.showFaults||this.state.showStrikeDip)&&this.geoRenderer.paintStructuralSymbols(e,n,n,this.grid.worldSize,this.state,this.worldToCanvas),this.waterDrops.length>0&&this.drawWaterDrops(e,t),this.route.length>0&&this.drawRoute(e),this.transect&&this.drawTransect(e),this.state.showLandmarks&&this.drawLandmarks(e),this.markers.length>0&&this.drawSiteMarkers(e,t),this.inspectPoint&&this.drawInspectMarker(e,this.inspectPoint),this.hoverPoint&&this.drawHoverMarker(e,this.hoverPoint),this.measureStart&&this.drawMeasure(e),this.drawNorthArrow(e),this.drawScaleBar(e),e.restore(),this.drawMapFrameAndTicks(e)}drawCoordinateGrid(t){const{minX:e,maxX:i,minY:n,maxY:r}=this.getVisibleWorldBounds(),o=this.zoom>=2?250:500,a=Math.ceil(e/o)*o,l=Math.ceil(n/o)*o;t.save(),t.strokeStyle="rgba(23, 59, 59, 0.12)",t.lineWidth=.75,t.beginPath();for(let c=a;c<=i;c+=o){if(c<=0||c>=this.grid.worldSize)continue;const d=this.worldToCanvas({x:c,y:n}).cx;t.moveTo(d,this.mapY),t.lineTo(d,this.mapY+this.mapSize)}for(let c=l;c<=r;c+=o){if(c<=0||c>=this.grid.worldSize)continue;const d=this.worldToCanvas({x:e,y:c}).cy;t.moveTo(this.mapX,d),t.lineTo(this.mapX+this.mapSize,d)}t.stroke(),t.restore()}drawContours(t){const e=this.getContours(this.state.contourInterval),i=this.state.showGeology||this.state.showLandslideRisk,n=this.worldToCanvas({x:0,y:this.grid.worldSize}),r=this.mapSize*this.zoom/this.grid.worldSize,o=n.cx,a=n.cy;t.save(),t.lineCap="round",t.lineJoin="round",t.strokeStyle=i?"rgba(38, 24, 12, 0.56)":"rgba(110, 68, 34, 0.54)",t.lineWidth=this.mapSize<340?.65:.85,t.beginPath();for(const l of e)if(!l.isIndex)for(const c of l.segments){const d=o+c.x1*r,h=a+(this.grid.worldSize-c.y1)*r,f=o+c.x2*r,p=a+(this.grid.worldSize-c.y2)*r;t.moveTo(d,h),t.lineTo(f,p)}t.stroke(),t.strokeStyle=i?"rgba(26, 16, 8, 0.88)":"rgba(84, 46, 18, 0.85)",t.lineWidth=this.mapSize<340?1.35:1.75,t.beginPath();for(const l of e)if(l.isIndex)for(const c of l.segments){const d=o+c.x1*r,h=a+(this.grid.worldSize-c.y1)*r,f=o+c.x2*r,p=a+(this.grid.worldSize-c.y2)*r;t.moveTo(d,h),t.lineTo(f,p)}if(t.stroke(),this.state.showContourLabels){const l=[],c=this.mapSize<360?52:66,d=this.mapSize<360?9:10.5;t.font=`700 ${d}px 'Sarabun', system-ui, sans-serif`,t.textAlign="center",t.textBaseline="middle";for(const h of e){if(!h.isIndex)continue;const f=`${h.elevation}`;for(const p of h.polylines){if(p.length<8)continue;let g=0,v=220;for(let m=1;m<p.length-1;m++){const u=p[m-1],S=p[m],T=p[m+1];if(g+=Math.hypot(S.x-u.x,S.y-u.y),g<v)continue;const M=this.worldToCanvas(S),P=26;if(M.cx<this.mapX+P||M.cx>this.mapX+this.mapSize-P||M.cy<this.mapY+P||M.cy>this.mapY+this.mapSize-38)continue;let R=!1;for(const y of l)if(Math.hypot(M.cx-y.x,M.cy-y.y)<c){R=!0;break}if(R)continue;const A=this.worldToCanvas(u),E=this.worldToCanvas(T);let _=Math.atan2(E.cy-A.cy,E.cx-A.cx);(_>Math.PI*.5||_<-Math.PI*.5)&&(_+=Math.PI),t.save(),t.translate(M.cx,M.cy),t.rotate(_),t.lineWidth=3.2,t.strokeStyle="rgba(255, 255, 255, 0.92)",t.strokeText(f,0,0),t.fillStyle=i?"#1c1917":"#4a2910",t.fillText(f,0,0),t.restore(),l.push({x:M.cx,y:M.cy}),v=g+760}}}}t.restore()}drawRidges(t){t.save(),t.strokeStyle="rgba(146, 54, 34, 0.85)",t.lineWidth=2,t.setLineDash([7,5]),t.lineCap="round";for(const e of this.grid.ridges){if(e.points.length<2)continue;t.beginPath(),e.points.forEach((r,o)=>{const a=this.worldToCanvas(r);o===0?t.moveTo(a.cx,a.cy):t.lineTo(a.cx,a.cy)}),t.stroke();const i=e.points[Math.floor(e.points.length/2)],n=this.worldToCanvas(i);t.save(),t.setLineDash([]),t.font="600 10px 'Sarabun', system-ui, sans-serif",t.textAlign="center",t.lineWidth=3,t.strokeStyle="rgba(255,255,255,0.9)",t.strokeText("แนวสันเขา",n.cx,n.cy-8),t.fillStyle="#7c2d12",t.fillText("แนวสันเขา",n.cx,n.cy-8),t.restore()}t.restore()}drawHydrology(t){t.save(),t.lineCap="round",t.lineJoin="round";for(const e of this.grid.streams){if(e.points.length<2)continue;const i=e.points.map(a=>this.worldToCanvas(a));t.beginPath(),this.traceSmoothPath(t,i),t.strokeStyle="rgba(255, 255, 255, 0.85)",t.lineWidth=e.isMain?5.2:3.6,t.stroke(),t.beginPath(),this.traceSmoothPath(t,i),t.strokeStyle=e.isMain?"#0284c7":"#2563eb",t.lineWidth=e.isMain?2.8:1.8,t.stroke();for(let a=0;a<i.length-1;a++){const l=i[a],c=i[a+1];if(Math.hypot(c.cx-l.cx,c.cy-l.cy)<24)continue;const h=(l.cx+c.cx)*.5,f=(l.cy+c.cy)*.5,p=Math.atan2(c.cy-l.cy,c.cx-l.cx),g=e.isMain?6.5:5.2;t.save(),t.translate(h,f),t.rotate(p),t.beginPath(),t.moveTo(g,0),t.lineTo(-g*.65,-g*.65),t.lineTo(-g*.25,0),t.lineTo(-g*.65,g*.65),t.closePath(),t.fillStyle="#0369a1",t.strokeStyle="rgba(255,255,255,0.92)",t.lineWidth=1.4,t.stroke(),t.fill(),t.restore()}const n=e.isMain?5:1,r=i[Math.min(n,i.length-1)],o=e.nameThai.split(" ")[0];t.font=`italic 700 ${e.isMain?11:10}px 'Sarabun', system-ui, sans-serif`,t.textAlign="left",t.textBaseline="middle",t.lineWidth=3.2,t.strokeStyle="rgba(255,255,255,0.94)",t.strokeText(o,r.cx+8,r.cy),t.fillStyle="#0369a1",t.fillText(o,r.cx+8,r.cy)}t.restore()}traceSmoothPath(t,e){if(t.moveTo(e[0].cx,e[0].cy),e.length===2){t.lineTo(e[1].cx,e[1].cy);return}for(let n=1;n<e.length-1;n++){const r=(e[n].cx+e[n+1].cx)*.5,o=(e[n].cy+e[n+1].cy)*.5;t.quadraticCurveTo(e[n].cx,e[n].cy,r,o)}const i=e[e.length-1];t.lineTo(i.cx,i.cy)}drawWaterDrops(t,e){t.save();for(const i of this.waterDrops){const n=(e-i.startTime)/1e3,r=420,o=Math.min(i.totalDist,n*r);t.beginPath();const a=this.worldToCanvas(i.path[0]);t.moveTo(a.cx,a.cy);for(let h=1;h<i.path.length;h++){const f=i.cumDist[h-1],p=i.cumDist[h];if(p<=o){const g=this.worldToCanvas(i.path[h]);t.lineTo(g.cx,g.cy)}else{const g=(o-f)/(p-f||1),v=i.path[h-1].x+(i.path[h].x-i.path[h-1].x)*g,m=i.path[h-1].y+(i.path[h].y-i.path[h-1].y)*g,u=this.worldToCanvas({x:v,y:m});t.lineTo(u.cx,u.cy);break}}t.strokeStyle="rgba(255,255,255,0.85)",t.lineWidth=4.6,t.lineCap="round",t.lineJoin="round",t.stroke(),t.strokeStyle="#0ea5e9",t.lineWidth=2.6,t.stroke();const l=n*1.4%1;t.beginPath(),t.arc(a.cx,a.cy,4+l*10,0,Math.PI*2),t.strokeStyle=`rgba(14, 165, 233, ${.75*(1-l)})`,t.lineWidth=1.6,t.stroke(),t.beginPath(),t.arc(a.cx,a.cy,3.8,0,Math.PI*2),t.fillStyle="#0284c7",t.fill(),t.strokeStyle="#ffffff",t.lineWidth=1.4,t.stroke();const c=Math.max(1,Math.min(3,Math.floor(i.totalDist/500)+1)),d=Math.max(100,i.totalDist);for(let h=0;h<c;h++){const f=(n*r+h*d/c)%d;if(f>o)continue;const p=this.sampleDropAtDist(i,f),g=this.worldToCanvas(p);t.beginPath(),t.arc(g.cx,g.cy,5.2,0,Math.PI*2),t.fillStyle="#38bdf8",t.fill(),t.strokeStyle="#0c4a6e",t.lineWidth=1.5,t.stroke(),t.beginPath(),t.arc(g.cx-1.3,g.cy-1.3,1.6,0,Math.PI*2),t.fillStyle="#ffffff",t.fill()}}t.restore()}sampleDropAtDist(t,e){for(let i=1;i<t.cumDist.length;i++)if(t.cumDist[i]>=e){const n=t.cumDist[i-1],r=t.cumDist[i],o=(e-n)/(r-n||1);return{x:t.path[i-1].x+(t.path[i].x-t.path[i-1].x)*o,y:t.path[i-1].y+(t.path[i].y-t.path[i-1].y)*o}}return t.path[t.path.length-1]}drawRoute(t){if(t.save(),t.lineCap="round",t.lineJoin="round",this.route.length>=2){t.beginPath(),this.route.forEach((e,i)=>{const n=this.worldToCanvas(e);i===0?t.moveTo(n.cx,n.cy):t.lineTo(n.cx,n.cy)}),t.strokeStyle="rgba(255, 255, 255, 0.94)",t.lineWidth=7.2,t.stroke(),t.lineWidth=4.2;for(let e=0;e<this.route.length-1;e++){const i=this.route[e],n=this.route[e+1],r=Math.hypot(n.x-i.x,n.y-i.y),o=Math.max(4,Math.ceil(r/35));for(let a=0;a<o;a++){const l=a/o,c=(a+1)/o,d=i.x+(n.x-i.x)*l,h=i.y+(n.y-i.y)*l,f=i.x+(n.x-i.x)*c,p=i.y+(n.y-i.y)*c,g=Math.hypot(f-d,p-h)||1,v=ae(d,h),m=ae(f,p),u=Math.atan(Math.abs(m-v)/g)*180/Math.PI,S=Pe((d+f)*.5,(h+p)*.5).slopeDeg,T=Math.max(u,S*.88),M=this.worldToCanvas({x:d,y:h}),P=this.worldToCanvas({x:f,y:p});t.beginPath(),t.moveTo(M.cx,M.cy),t.lineTo(P.cx,P.cy),t.strokeStyle=hs(T),t.stroke()}}}this.route.forEach((e,i)=>{const n=this.worldToCanvas(e),r=i===0,o=i===this.route.length-1&&this.route.length>1,a=r||o?8.5:6.5;t.beginPath(),t.arc(n.cx,n.cy,a,0,Math.PI*2),t.fillStyle=r?"#0f766e":o?"#2563eb":"#1e293b",t.fill(),t.strokeStyle="#ffffff",t.lineWidth=2,t.stroke(),t.font="700 9.5px 'Sarabun', system-ui, sans-serif",t.fillStyle="#ffffff",t.textAlign="center",t.textBaseline="middle",t.fillText(String(i+1),n.cx,n.cy+.5)}),t.restore()}drawTransect(t){if(!this.transect)return;const e=this.worldToCanvas(this.transect.start),i=this.worldToCanvas(this.transect.end);t.save(),t.beginPath(),t.moveTo(e.cx,e.cy),t.lineTo(i.cx,i.cy),t.strokeStyle="rgba(255, 255, 255, 0.92)",t.lineWidth=5.4,t.stroke(),t.beginPath(),t.moveTo(e.cx,e.cy),t.lineTo(i.cx,i.cy),t.strokeStyle="#7c3aed",t.lineWidth=2.8,t.setLineDash([9,5]),t.stroke(),t.setLineDash([]),this.drawTransectHandle(t,e.cx,e.cy,"A",this.dragMode==="transect_a"),this.drawTransectHandle(t,i.cx,i.cy,"B",this.dragMode==="transect_b"||this.dragMode==="transect_new"),t.restore()}drawTransectHandle(t,e,i,n,r){const o=r?13:11;t.save(),t.shadowColor="rgba(15, 23, 42, 0.32)",t.shadowBlur=5,t.shadowOffsetY=1.5,t.beginPath(),t.arc(e,i,o,0,Math.PI*2),t.fillStyle=r?"#5b21b6":"#7c3aed",t.fill(),t.lineWidth=2.4,t.strokeStyle="#ffffff",t.stroke(),t.shadowColor="transparent",t.font="800 11px 'Sarabun', system-ui, sans-serif",t.fillStyle="#ffffff",t.textAlign="center",t.textBaseline="middle",t.fillText(n,e,i+.5),t.restore()}drawLandmarks(t){t.save();for(const e of this.grid.landmarks){const i=this.worldToCanvas({x:e.x,y:e.y});this.drawLandmarkIcon(t,e,i.cx,i.cy)}t.restore()}drawLandmarkIcon(t,e,i,n){if(t.save(),e.category==="peak"){const r=Math.round(ae(e.x,e.y));t.beginPath(),t.moveTo(i,n-8),t.lineTo(i+7,n+5),t.lineTo(i-7,n+5),t.closePath(),t.fillStyle="#78350f",t.fill(),t.strokeStyle="#ffffff",t.lineWidth=1.8,t.stroke(),this.drawLabelPill(t,`${e.shortLabel} (${r} ม.)`,i,n-15,"#451a03","rgba(255,251,235,0.92)")}else e.category==="village"?(t.beginPath(),t.arc(i,n,8.5,0,Math.PI*2),t.fillStyle="#0f766e",t.fill(),t.strokeStyle="#ffffff",t.lineWidth=2,t.stroke(),t.beginPath(),t.moveTo(i,n-4.2),t.lineTo(i+4.5,n),t.lineTo(i+3,n),t.lineTo(i+3,n+3.8),t.lineTo(i-3,n+3.8),t.lineTo(i-3,n),t.lineTo(i-4.5,n),t.closePath(),t.fillStyle="#ffffff",t.fill(),this.drawLabelPill(t,e.shortLabel,i,n+16,"#0f5132","rgba(236,253,245,0.94)")):e.category==="shelter"?(t.beginPath(),t.arc(i,n,9,0,Math.PI*2),t.fillStyle="#1d4ed8",t.fill(),t.strokeStyle="#ffffff",t.lineWidth=2,t.stroke(),t.strokeStyle="#ffffff",t.lineWidth=2.2,t.beginPath(),t.moveTo(i-4,n),t.lineTo(i+4,n),t.moveTo(i,n-4),t.lineTo(i,n+4),t.stroke(),this.drawLabelPill(t,e.shortLabel,i,n-16,"#1e3a8a","rgba(239,246,255,0.95)")):e.category==="stream"&&(t.beginPath(),t.moveTo(i,n-6),t.lineTo(i+6,n),t.lineTo(i,n+6),t.lineTo(i-6,n),t.closePath(),t.fillStyle="#0284c7",t.fill(),t.strokeStyle="#ffffff",t.lineWidth=1.6,t.stroke(),this.mapSize>=380&&this.drawLabelPill(t,e.shortLabel,i+10,n+14,"#0c4a6e","rgba(240,249,255,0.9)"));t.restore()}drawLabelPill(t,e,i,n,r,o){const a=this.mapSize<380?9.5:10.5;t.font=`700 ${a}px 'Sarabun', system-ui, sans-serif`;const d=t.measureText(e).width+5*2,h=a+5,f=Math.max(this.mapX+d*.5+4,Math.min(this.mapX+this.mapSize-d*.5-4,i)),p=Math.max(this.mapY+h*.5+4,Math.min(this.mapY+this.mapSize-h*.5-4,n));t.fillStyle=o,t.strokeStyle="rgba(15, 23, 42, 0.18)",t.lineWidth=1,this.roundRect(t,f-d*.5,p-h*.5,d,h,4),t.fill(),t.stroke(),t.fillStyle=r,t.textAlign="center",t.textBaseline="middle",t.fillText(e,f,p+.5)}drawSiteMarkers(t,e){t.save();for(const i of this.markers){const n=this.worldToCanvas({x:i.x,y:i.y}),r=i.selected?14:11.5;if(i.selected){const a=.5+.5*Math.sin(e*.005);t.beginPath(),t.arc(n.cx,n.cy,r+5+a*3,0,Math.PI*2),t.strokeStyle=i.color,t.lineWidth=2.4,t.globalAlpha=.65,t.stroke(),t.globalAlpha=1}t.shadowColor="rgba(15, 23, 42, 0.35)",t.shadowBlur=6,t.shadowOffsetY=2,t.beginPath(),t.arc(n.cx,n.cy,r,0,Math.PI*2),t.fillStyle=i.color,t.fill(),t.lineWidth=i.selected?3:2.2,t.strokeStyle="#ffffff",t.stroke(),t.shadowColor="transparent";const o=i.badge||i.id.toUpperCase().slice(0,3);t.font=`800 ${i.selected?11:10}px 'Sarabun', system-ui, sans-serif`,t.fillStyle="#ffffff",t.textAlign="center",t.textBaseline="middle",t.fillText(o,n.cx,n.cy+.5),this.drawLabelPill(t,i.label,n.cx,n.cy+r+11,"#0f172a",i.selected?"rgba(254, 249, 195, 0.96)":"rgba(255, 255, 255, 0.93)")}t.restore()}drawInspectMarker(t,e){const i=this.worldToCanvas(e);t.save(),t.strokeStyle="#ffffff",t.lineWidth=3.5,t.beginPath(),t.arc(i.cx,i.cy,9,0,Math.PI*2),t.moveTo(i.cx-14,i.cy),t.lineTo(i.cx-6,i.cy),t.moveTo(i.cx+6,i.cy),t.lineTo(i.cx+14,i.cy),t.moveTo(i.cx,i.cy-14),t.lineTo(i.cx,i.cy-6),t.moveTo(i.cx,i.cy+6),t.lineTo(i.cx,i.cy+14),t.stroke(),t.strokeStyle="#2E7770",t.lineWidth=1.9,t.stroke(),t.beginPath(),t.arc(i.cx,i.cy,2.8,0,Math.PI*2),t.fillStyle="#173B3B",t.fill(),t.restore()}drawHoverMarker(t,e){const i=this.worldToCanvas(e);t.save(),t.beginPath(),t.arc(i.cx,i.cy,8.5,0,Math.PI*2),t.fillStyle="rgba(249, 115, 22, 0.28)",t.fill(),t.beginPath(),t.arc(i.cx,i.cy,5.5,0,Math.PI*2),t.fillStyle="#f97316",t.fill(),t.strokeStyle="#ffffff",t.lineWidth=2,t.stroke(),t.restore()}drawMeasure(t){if(!this.measureStart)return;const e=this.measureEnd??this.measurePreviewEnd,i=this.worldToCanvas(this.measureStart);if(t.save(),e){const n=this.worldToCanvas(e),r=!this.measureEnd;t.lineCap="round",t.beginPath(),t.moveTo(i.cx,i.cy),t.lineTo(n.cx,n.cy),t.strokeStyle="rgba(255, 255, 255, 0.92)",t.lineWidth=5.4,t.stroke(),t.beginPath(),t.moveTo(i.cx,i.cy),t.lineTo(n.cx,n.cy),t.strokeStyle="#173B3B",t.lineWidth=3,t.stroke(),t.beginPath(),t.moveTo(i.cx,i.cy),t.lineTo(n.cx,n.cy),t.strokeStyle="#D8A44A",t.lineWidth=2,t.setLineDash(r?[5,5]:[8,5]),t.stroke(),t.setLineDash([]),this.drawMeasurePin(t,n.cx,n.cy,"2",this.dragMode==="measure_b",r);const o=this.measureResult??cs(this.measureStart,e);if(o.horizontalDistM>=5){const a=String(Math.round(o.bearingDeg)%360).padStart(3,"0"),l=o.deltaElevM>=0?"+":"",c=`ระยะราบ ${Math.round(o.horizontalDistM).toLocaleString("th-TH")} ม. • ทิศ ${a}° (${o.bearingCardinal})`,d=`Δสูง ${l}${Math.round(o.deltaElevM)} ม. • ชัน ${o.slopePct.toFixed(1)}% (${o.slopeDeg.toFixed(1)}°)`;t.font="700 10.5px 'Sarabun', system-ui, sans-serif";const h=Math.max(t.measureText(c).width,t.measureText(d).width)+18,f=36,p=(i.cx+n.cx)*.5,g=(i.cy+n.cy)*.5-f-10,v=Math.max(this.mapX+8,Math.min(this.mapX+this.mapSize-h-8,p-h*.5)),m=Math.max(this.mapY+8,Math.min(this.mapY+this.mapSize-f-42,g));t.fillStyle="rgba(23, 59, 59, 0.94)",t.strokeStyle="#D8A44A",t.lineWidth=1.4,this.roundRect(t,v,m,h,f,6),t.fill(),t.stroke(),t.fillStyle="#FFFFFF",t.textAlign="left",t.textBaseline="top",t.fillText(c,v+9,m+5),t.fillStyle="#FDEBC8",t.fillText(d,v+9,m+19)}}this.drawMeasurePin(t,i.cx,i.cy,"1",this.dragMode==="measure_a",!1),t.restore()}drawMeasurePin(t,e,i,n,r,o){const a=r?11.5:9.5;t.save(),t.globalAlpha=o?.78:1,t.beginPath(),t.arc(e,i,a,0,Math.PI*2),t.fillStyle=r?"#2E7770":"#173B3B",t.fill(),t.lineWidth=2.2,t.strokeStyle="#D8A44A",t.stroke(),t.font="800 10px 'Prompt', 'Sarabun', system-ui, sans-serif",t.fillStyle="#FFFFFF",t.textAlign="center",t.textBaseline="middle",t.fillText(n,e,i+.5),t.restore()}drawNorthArrow(t){const n=this.mapX+10,r=this.mapY+10,o=n+34*.5,a=r+24;t.save(),t.fillStyle="rgba(255, 255, 255, 0.92)",t.strokeStyle="rgba(23, 59, 59, 0.25)",t.lineWidth=1,this.roundRect(t,n,r,34,44,6),t.fill(),t.stroke(),t.font="800 10.5px 'Prompt', 'Sarabun', system-ui, sans-serif",t.fillStyle="#173B3B",t.textAlign="center",t.textBaseline="middle",t.fillText("N",o,r+8.5),t.beginPath(),t.moveTo(o,a-10),t.lineTo(o,a+6),t.lineTo(o-6,a+10),t.closePath(),t.fillStyle="#173B3B",t.fill(),t.beginPath(),t.moveTo(o,a-10),t.lineTo(o+6,a+10),t.lineTo(o,a+6),t.closePath(),t.fillStyle="#D8A44A",t.fill(),t.strokeStyle="#173B3B",t.lineWidth=.9,t.stroke(),t.font="600 7.5px 'Sarabun', system-ui, sans-serif",t.fillStyle="#3B4F4F",t.fillText("ทิศเหนือ",o,r+39),t.restore()}drawScaleBar(t){const e=this.mapSize*this.zoom/this.grid.worldSize,i=[1e3,500,250,200,100];let n=500;for(const T of i){const M=T*e;if(M<=this.mapSize*.36&&M>=54){n=T;break}M<=this.mapSize*.42&&(n=T)}const r=n*e,o=r>=84,a=8,l=`${n.toLocaleString("th-TH")} ม.`,c=`${Math.round(n*.5).toLocaleString("th-TH")}`;t.save(),t.font="700 9px 'Sarabun', system-ui, sans-serif";const d=t.measureText(l).width,h=Math.max(Math.ceil(r+a*2+d*.45),96),f=26,p=this.mapX+10,g=this.mapY+this.mapSize-f-8;t.fillStyle="rgba(255, 255, 255, 0.92)",t.strokeStyle="rgba(23, 59, 59, 0.25)",t.lineWidth=1,this.roundRect(t,p,g,h,f,6),t.fill(),t.stroke();const v=p+a,m=g+14,u=6,S=r*.5;t.fillStyle="#173B3B",t.fillRect(v,m,S,u),t.fillStyle="#ffffff",t.fillRect(v+S,m,S,u),t.strokeStyle="#173B3B",t.lineWidth=1,t.strokeRect(v,m,r,u),t.fillStyle="#173B3B",t.textAlign="left",t.textBaseline="bottom",t.fillText("0",v,m-2),o&&(t.textAlign="center",t.fillText(c,v+S,m-2)),t.textAlign="right",t.fillText(l,Math.min(p+h-a+2,v+r+d*.4),m-2),t.restore()}drawMapFrameAndTicks(t){t.save(),t.strokeStyle="#173B3B",t.lineWidth=1.4,t.strokeRect(this.mapX,this.mapY,this.mapSize,this.mapSize);const{minX:e,maxX:i,minY:n,maxY:r}=this.getVisibleWorldBounds(),o=this.zoom>=2?250:500,a=this.zoom>=2?this.mapSize<340?500:250:this.mapSize<340?1e3:500;t.font="600 9.5px 'Sarabun', system-ui, sans-serif",t.fillStyle="#3B4F4F",t.strokeStyle="#566A6A",t.lineWidth=1;const l=Math.ceil(e/o)*o;for(let d=l;d<=i+1e-4;d+=o){const h=this.worldToCanvas({x:d,y:n}).cx;h<this.mapX-.5||h>this.mapX+this.mapSize+.5||(t.beginPath(),t.moveTo(h,this.mapY+this.mapSize),t.lineTo(h,this.mapY+this.mapSize+4),t.stroke(),Math.round(d)%a===0&&(t.textAlign=h<this.mapX+14?"left":h>this.mapX+this.mapSize-14?"right":"center",t.textBaseline="top",t.fillText(`${Math.round(d)}`,h,this.mapY+this.mapSize+6)))}const c=Math.ceil(n/o)*o;for(let d=c;d<=r+1e-4;d+=o){const h=this.worldToCanvas({x:e,y:d}).cy;h<this.mapY-.5||h>this.mapY+this.mapSize+.5||(t.beginPath(),t.moveTo(this.mapX-4,h),t.lineTo(this.mapX,h),t.stroke(),Math.round(d)%a===0&&(t.textAlign="right",t.textBaseline="middle",t.fillText(`${Math.round(d)}`,this.mapX-6,h)))}t.font="700 9px 'Sarabun', system-ui, sans-serif",t.fillStyle="#566A6A",t.textAlign="right",t.textBaseline="top",t.fillText("ตะวันออก (ม.) →",this.mapX+this.mapSize,this.mapY+this.mapSize+17),t.restore()}roundRect(t,e,i,n,r,o){t.beginPath(),t.moveTo(e+o,i),t.arcTo(e+n,i,e+n,i+r,o),t.arcTo(e+n,i+r,e,i+r,o),t.arcTo(e,i+r,e,i,o),t.arcTo(e,i,e+n,i,o),t.closePath()}}class Xh{container;onHoverDist;rootEl;titleEl;statsEl;canvasWrap;canvas;ctx;resizeObserver;samples=[];title="ภาพตัดขวางภูมิประเทศและความลาดชัน (A → B)";highlightDistM=null;isPointerScrubbing=!1;cssW=500;cssH=170;plotX=48;plotY=14;plotW=420;plotH=124;destroyed=!1;resizeRafId=null;constructor(t){this.container=t.container,this.onHoverDist=t.onHoverDist,this.rootEl=document.createElement("div"),this.rootEl.className="profile-chart-root";const e=document.createElement("div");e.className="profile-chart-header",this.titleEl=document.createElement("div"),this.titleEl.className="profile-chart-title",this.titleEl.textContent=this.title,this.statsEl=document.createElement("div"),this.statsEl.className="profile-chart-stats",e.appendChild(this.titleEl),e.appendChild(this.statsEl),this.canvasWrap=document.createElement("div"),this.canvasWrap.className="profile-chart-canvas-wrap",this.canvas=document.createElement("canvas"),this.canvas.className="profile-chart-canvas",this.canvas.setAttribute("aria-label","กราฟภาพตัดขวางระดับความสูงและความลาดชัน"),this.canvasWrap.appendChild(this.canvas),this.rootEl.appendChild(e),this.rootEl.appendChild(this.canvasWrap),this.container.innerHTML="",this.container.appendChild(this.rootEl);const i=this.canvas.getContext("2d");if(!i)throw new Error("Failed to initialize 2D context for ProfileChart");this.ctx=i,this.canvas.addEventListener("pointerdown",this.handlePointerDown),this.canvas.addEventListener("pointermove",this.handlePointerMove),this.canvas.addEventListener("pointerup",this.handlePointerUp),this.canvas.addEventListener("pointercancel",this.handlePointerUp),this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.resizeObserver=new ResizeObserver(()=>{this.resizeRafId===null&&(this.resizeRafId=requestAnimationFrame(()=>{this.resizeRafId=null,this.resize()}))}),this.resizeObserver.observe(this.canvasWrap),this.updateStatsChips(),this.resize()}update(t,e,i){this.samples=t?t.map(n=>({...n})):[],e!==void 0&&(this.title=e,this.titleEl.textContent=e),i!==void 0&&(this.highlightDistM=i),this.updateStatsChips(),this.render()}setHighlightDist(t){this.highlightDistM=t,this.render()}resize(){if(this.destroyed)return;const t=this.canvasWrap.getBoundingClientRect(),e=Math.floor(t.width),i=Math.floor(t.height);if(e<20||i<20)return;const n=Math.min(window.devicePixelRatio||1,2.5);this.cssW=e,this.cssH=i,this.canvas.width=Math.round(e*n),this.canvas.height=Math.round(i*n),this.ctx.setTransform(n,0,0,n,0,0);const r=i<115,o=e<380?40:48,a=e<380?28:38,l=r?10:14,c=r?21:26;this.plotX=o,this.plotY=l,this.plotW=Math.max(40,e-o-a),this.plotH=Math.max(32,i-l-c),this.render()}destroy(){this.destroyed=!0,this.resizeRafId!==null&&(cancelAnimationFrame(this.resizeRafId),this.resizeRafId=null),this.resizeObserver.disconnect(),this.canvas.removeEventListener("pointerdown",this.handlePointerDown),this.canvas.removeEventListener("pointermove",this.handlePointerMove),this.canvas.removeEventListener("pointerup",this.handlePointerUp),this.canvas.removeEventListener("pointercancel",this.handlePointerUp),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.rootEl.parentElement===this.container&&this.container.removeChild(this.rootEl)}updateStatsChips(){if(this.samples.length<2){this.statsEl.innerHTML=`
        <span class="profile-chart-empty">ลากเส้น A→B หรือวางเส้นทางเพื่อวิเคราะห์ความชัน</span>
      `;return}const t=this.samples[this.samples.length-1].distM;let e=1/0,i=-1/0,n=0,r=0,o=0;for(let d=0;d<this.samples.length;d++){const h=this.samples[d];if(h.elevation<e&&(e=h.elevation),h.elevation>i&&(i=h.elevation),h.slopeDeg>n&&(n=h.slopeDeg),d>0){const f=Math.max(0,h.distM-this.samples[d-1].distM);r+=(h.slopeDeg+this.samples[d-1].slopeDeg)*.5*f,o+=f}}const a=o>0?r/o:0,l=hs(n),c=d=>`<span class="profile-slope-dot" style="background:${d};"></span>`;this.statsEl.innerHTML=`
      <span class="profile-stat-chip">ระยะทาง ${Math.round(t).toLocaleString("th-TH")} ม.</span>
      <span class="profile-stat-chip">สูง ${Math.round(e)}–${Math.round(i)} ม.</span>
      <span class="profile-stat-chip" style="border-color:${l};color:${l};background:var(--bg-surface);">ชันสูงสุด ${n.toFixed(1)}°</span>
      <span class="profile-stat-chip">เฉลี่ย ${a.toFixed(1)}°</span>
      <span class="profile-slope-legend">
        <span class="profile-slope-item">${c("var(--slope-gentle)")}&lt;15°</span>
        <span class="profile-slope-item">${c("var(--slope-moderate)")}15–22°</span>
        <span class="profile-slope-item">${c("var(--slope-steep)")}&gt;22°</span>
      </span>
    `}scrubAtClientX(t){if(this.samples.length<2)return;const e=this.canvas.getBoundingClientRect(),i=t-e.left,n=Math.max(0,Math.min(1,(i-this.plotX)/(this.plotW||1))),r=this.samples[this.samples.length-1].distM,o=n*r,a=this.findNearestSample(o);a&&(this.highlightDistM=a.distM,this.render(),this.onHoverDist?.(a.distM,a))}handlePointerDown=t=>{this.samples.length<2||(this.isPointerScrubbing=!0,this.canvas.setPointerCapture(t.pointerId),this.scrubAtClientX(t.clientX))};handlePointerMove=t=>{if(!(this.samples.length<2)&&(this.isPointerScrubbing||t.pointerType!=="touch")){const e=this.canvas.getBoundingClientRect(),i=t.clientX-e.left;(this.isPointerScrubbing||i>=this.plotX-8&&i<=this.plotX+this.plotW+8)&&this.scrubAtClientX(t.clientX)}};handlePointerUp=t=>{this.isPointerScrubbing&&(this.isPointerScrubbing=!1,this.canvas.hasPointerCapture(t.pointerId)&&this.canvas.releasePointerCapture(t.pointerId))};handlePointerLeave=t=>{t.pointerType!=="touch"&&!this.isPointerScrubbing&&(this.highlightDistM=null,this.render(),this.onHoverDist?.(null,null))};findNearestSample(t){const e=this.samples;if(e.length===0)return null;let i=0,n=e.length-1;for(;i<n;){const r=i+n>>1;e[r].distM<t?i=r+1:n=r}return i>0&&Math.abs(e[i-1].distM-t)<Math.abs(e[i].distM-t)?e[i-1]:e[i]}render(){const t=this.ctx;if(t.clearRect(0,0,this.cssW,this.cssH),t.fillStyle="#ffffff",t.fillRect(0,0,this.cssW,this.cssH),this.samples.length<2){t.fillStyle="#f8fafc",t.fillRect(this.plotX,this.plotY,this.plotW,this.plotH),t.strokeStyle="#e2e8f0",t.strokeRect(this.plotX,this.plotY,this.plotW,this.plotH),t.font="600 12.5px 'Sarabun', system-ui, sans-serif",t.fillStyle="#64748b",t.textAlign="center",t.textBaseline="middle",t.fillText("ลากเส้นตัดขวาง A→B หรือวางเส้นทางบนแผนที่เพื่อแสดงกราฟความสูงและความลาดชัน",this.plotX+this.plotW*.5,this.plotY+this.plotH*.5);return}const e=Math.max(1,this.samples[this.samples.length-1].distM);let i=1/0,n=-1/0,r=0;for(const u of this.samples)u.elevation<i&&(i=u.elevation),u.elevation>n&&(n=u.elevation),u.slopeDeg>r&&(r=u.slopeDeg);const o=Math.max(0,Math.floor((i-15)/50)*50),a=Math.max(o+100,Math.ceil((n+20)/50)*50),l=a-o,c=r>42?60:45,d=u=>this.plotX+u/e*this.plotW,h=u=>this.plotY+(1-(u-o)/l)*this.plotH,f=u=>this.plotY+(1-Math.min(c,u)/c)*this.plotH;t.fillStyle="#F5F7F5",t.fillRect(this.plotX,this.plotY,this.plotW,this.plotH);const p=this.plotH<75?l>200?150:100:l>300?100:50;t.save(),t.font="600 10px 'Sarabun', system-ui, sans-serif",t.textBaseline="middle";for(let u=o;u<=a;u+=p){const S=h(u);t.strokeStyle=u===o?"#9BB5B0":"#DCE9E3",t.lineWidth=u===o?1.1:.9,t.beginPath(),t.moveTo(this.plotX,S),t.lineTo(this.plotX+this.plotW,S),t.stroke(),t.fillStyle="#3B4F4F",t.textAlign="right",t.fillText(`${u} ม.`,this.plotX-6,S)}const g=this.plotH<75?[0,22,c]:[0,15,22,c];for(const u of g){const S=f(u);t.fillStyle=u===22?"#dc2626":"#566A6A",t.textAlign="left",t.fillText(`${u}°`,this.plotX+this.plotW+5,S)}const v=e>2600?500:e>1200?250:200;t.textAlign="center",t.textBaseline="top";for(let u=0;u<=e;u+=v){const S=d(u);t.strokeStyle="#DCE9E3",t.lineWidth=.85,t.beginPath(),t.moveTo(S,this.plotY),t.lineTo(S,this.plotY+this.plotH),t.stroke(),t.fillStyle="#3B4F4F",t.fillText(u===0?"0":`${u}`,S,this.plotY+this.plotH+4)}this.cssH>=115&&(t.fillStyle="#566A6A",t.textAlign="right",t.fillText("ระยะทาง (ม.)",this.plotX+this.plotW,this.plotY+this.plotH+14)),t.restore(),t.save(),t.beginPath(),t.moveTo(d(this.samples[0].distM),this.plotY+this.plotH);for(const u of this.samples)t.lineTo(d(u.distM),h(u.elevation));t.lineTo(d(this.samples[this.samples.length-1].distM),this.plotY+this.plotH),t.closePath();const m=t.createLinearGradient(0,this.plotY,0,this.plotY+this.plotH);if(m.addColorStop(0,"rgba(180, 140, 96, 0.36)"),m.addColorStop(.65,"rgba(134, 188, 128, 0.24)"),m.addColorStop(1,"rgba(148, 163, 184, 0.14)"),t.fillStyle=m,t.fill(),t.restore(),r>=16){const u=f(22);t.save(),t.strokeStyle="rgba(220, 38, 38, 0.32)",t.lineWidth=1,t.setLineDash([4,4]),t.beginPath(),t.moveTo(this.plotX,u),t.lineTo(this.plotX+this.plotW,u),t.stroke(),t.restore()}t.save(),t.beginPath(),this.samples.forEach((u,S)=>{const T=d(u.distM),M=f(u.slopeDeg);S===0?t.moveTo(T,M):t.lineTo(T,M)}),t.strokeStyle="rgba(99, 102, 241, 0.55)",t.lineWidth=1.4,t.setLineDash([4,3]),t.stroke(),t.restore(),t.save(),t.lineCap="round",t.lineJoin="round",t.lineWidth=3.8;for(let u=0;u<this.samples.length-1;u++){const S=this.samples[u],T=this.samples[u+1],M=(S.slopeDeg+T.slopeDeg)*.5;t.beginPath(),t.moveTo(d(S.distM),h(S.elevation)),t.lineTo(d(T.distM),h(T.elevation)),t.strokeStyle=hs(M),t.stroke()}if(t.restore(),t.strokeStyle="#B6C7C0",t.lineWidth=1,t.strokeRect(this.plotX,this.plotY,this.plotW,this.plotH),t.save(),t.font="800 10px 'Sarabun', system-ui, sans-serif",t.fillStyle="#7c3aed",t.textAlign="left",t.textBaseline="top",t.fillText("A",this.plotX+4,this.plotY+3),t.textAlign="right",t.fillText("B",this.plotX+this.plotW-4,this.plotY+3),t.restore(),this.highlightDistM!==null){const u=this.findNearestSample(this.highlightDistM);if(u){const S=d(u.distM),T=h(u.elevation),M=hs(u.slopeDeg);t.save(),t.strokeStyle="#173B3B",t.lineWidth=1.2,t.setLineDash([3,3]),t.beginPath(),t.moveTo(S,this.plotY),t.lineTo(S,this.plotY+this.plotH),t.stroke(),t.setLineDash([]),t.beginPath(),t.arc(S,T,5.5,0,Math.PI*2),t.fillStyle="#f97316",t.fill(),t.strokeStyle="#ffffff",t.lineWidth=2,t.stroke();const P=u.slopeDeg<15?"ลาดน้อย":u.slopeDeg<=22?"ลาดปานกลาง":"ลาดชันสูง!",R=`ระยะ ${Math.round(u.distM)} ม. • สูง ${u.elevation.toFixed(1)} ม.`,A=`ความชัน ${u.slopeDeg.toFixed(1)}° (${u.slopePct.toFixed(0)}%) • ${P}`;t.font="700 10.5px 'Sarabun', system-ui, sans-serif";const E=t.measureText(R).width,_=t.measureText(A).width,y=Math.max(E,_)+18,w=38;let L=S+10;L+y>this.plotX+this.plotW-4&&(L=S-y-10),L=Math.max(this.plotX+4,Math.min(this.plotX+this.plotW-y-4,L));const D=Math.max(this.plotY+4,Math.min(this.plotY+this.plotH-w-4,T-w-6));t.fillStyle="rgba(23, 59, 59, 0.94)",t.strokeStyle=M,t.lineWidth=1.5,this.drawRoundedRect(t,L,D,y,w,6),t.fill(),t.stroke(),t.fillStyle="#f8fafc",t.textAlign="left",t.textBaseline="top",t.fillText(R,L+9,D+6),t.fillStyle=u.slopeDeg>22?"#fca5a5":u.slopeDeg>=15?"#fde68a":"#86efac",t.fillText(A,L+9,D+20),t.restore()}}}drawRoundedRect(t,e,i,n,r,o){t.beginPath(),t.moveTo(e+o,i),t.arcTo(e+n,i,e+n,i+r,o),t.arcTo(e+n,i+r,e,i+r,o),t.arcTo(e,i+r,e,i,o),t.arcTo(e,i,e+n,i,o),t.closePath()}}const $h=["explore","mission1","mission2","mission3"],Yh=[{id:"explorer",roleThai:"นักสำรวจแผนที่",roleEng:"Map Explorer",dutyThai:"ควบคุมการเลื่อน ซูม หมุนแบบจำลอง 3 มิติ สลับชั้นข้อมูล และทดลองลากแนวตัดขวางหรือปล่อยหยดน้ำตามแผนของกลุ่ม"},{id:"analyst",roleThai:"นักวิเคราะห์ข้อมูล",roleEng:"Data Analyst",dutyThai:"อ่านค่าพิกัด ความสูง ความลาดชัน ระยะทาง รหัสหน่วยหิน ระยะห่างรอยเลื่อน และตรวจสอบกราฟภาพตัดขวาง"},{id:"recorder",roleThai:"ผู้บันทึกข้อมูล",roleEng:"Recorder",dutyThai:"จดตัวเลขลงตาราง วาดภาคตัดขวางภูมิประเทศ/ชั้นหิน และสรุปเหตุผลเชิงหลักฐานลงในใบกิจกรรมฉบับกระดาษ"},{id:"presenter",roleThai:"ผู้นำเสนอ",roleEng:"Presenter",dutyThai:"เรียบเรียงข้อค้นพบและหลักฐานจากแผนที่เพื่อแลกเปลี่ยน อภิปราย และนำเสนอข้อเสนอของกลุ่มหน้าชั้นเรียน"}],qh={direct:{code:"A",labelThai:"เส้นทาง A (แนวตรงข้ามสันเขา)"},gentle:{code:"B",labelThai:"เส้นทาง B (แนวอ้อมทางตะวันตกเฉียงใต้)"},moderate:{code:"C",labelThai:"เส้นทาง C (แนวตัดเฉียงตอนกลาง)"}},Zh={W1:"บริเวณจุดบรรจบคลองบาเจาะ–ห้วยน้ำใส",W2:"บริเวณยอดเขาด้านตะวันตกเฉียงเหนือ",W3:"บริเวณตอนล่างใต้หมู่บ้านคลองบาเจาะ",W4:"บริเวณลำน้ำสาขาห้วยน้ำใสตอนบน"},za={Z1:"เขต ก (Z1): ลาดเขาด้านตะวันตกเฉียงเหนือ",Z2:"เขต ข (Z2): พื้นที่ตอนกลางฝั่งตะวันออก",Z3:"เขต ค (Z3): เชิงเขาด้านตะวันออกเฉียงเหนือ",Z4:"เขต ง (Z4): เนินตะพักด้านตะวันตกเฉียงใต้"},Ir={explore:{missionId:"explore",shortNavLabelThai:"สำรวจ",periodLabelThai:"คาบปูพื้นฐาน (คาบที่ 0) • 50 นาที",ipstRefThai:"ทบทวน สสวท. หัวข้อ 6.1 (หน้า 57–59) • มาตราส่วนจำลอง 1:50,000",titleThai:"โหมดสาธิตอิสระ: พื้นที่จำลองลุ่มน้ำคลองบาเจาะ จ.ยะลา",nrcDimensionThai:"ปูพื้นฐาน: เชื่อมโยงแผนที่ 2D ↔ 3D และสัญลักษณ์มาตรฐาน สสวท.",teachingGoalThai:"แนะนำการใช้งานเครื่องมือ GIS 2D/3D การอ่านพิกัด E/N มาตราส่วนจำลอง 1:50,000 และความแตกต่างระหว่างแบบจำลองเพื่อการศึกษากับมาตรฐานสัญลักษณ์ สสวท./ทธ. ก่อนเริ่ม 3 แผนการสอน",periodFlows:[{periodTitleThai:"คาบเตรียมพื้นฐาน (หลังทดสอบก่อนเรียน)",pblStepsThai:["ทบทวนองค์ประกอบหลักของแผนที่ (หัวข้อ 6.1): มาตราส่วน 1:50,000, ทิศเหนือ, ระบบพิกัด และคำอธิบายสัญลักษณ์","สาธิตการหมุนโมเดล 3D, การซูม/เลื่อน 2D, การวัดระยะทาง และการลากแนวตัดขวาง A–B พร้อมจุดซิงก์บนกราฟ"]}],teachingNotesThai:["สื่อสารให้ชัดเจนว่าภูมิประเทศ 4×4 กม. และพิกัด E/N เป็นแบบจำลองเพื่อการศึกษาบริบท จ.ยะลา แต่โทนสี รหัสอายุหิน และหลักการทางธรณีวิทยาอ้างอิงตามมาตรฐาน สสวท. หน้า 79 และกรมทรัพยากรธรณี",'ใช้โหมดนำเสนอ (ปุ่ม P หรือปุ่ม "นำเสนอ") เมื่อฉายขึ้นโปรเจกเตอร์เพื่อขยายแคนวาสแผนที่ให้เต็มหน้าจอ'],guidingQuestionsThai:["เมื่อหมุนแบบจำลอง 3 มิติเทียบกับแผนที่ 2 มิติ บริเวณใดที่เส้นชั้นความสูงชิดกันมากที่สุด และภูมิประเทศจริงมีลักษณะอย่างไร?","หากปรับความสูงเกินจริง 3D (Vertical Exaggeration) สูงขึ้น รูปทรงภูเขาดูต่างจากเดิมอย่างไร และค่าความสูงจริง (ม.) เปลี่ยนหรือไม่?","เมื่อเปิดชั้นข้อมูลธรณีวิทยา โทนสีแต่ละสีสอดคล้องกับตำแหน่งยอดเขา หุบเขา และที่ราบลุ่มอย่างไร?"],misconceptionAlertThai:'นักเรียนมักเข้าใจว่า "ความสูงเกินจริง 3D" ทำให้ระดับความสูงจริงเปลี่ยน — ย้ำว่าค่าความสูง (ม.) เท่าเดิม เปลี่ยนเฉพาะสัดส่วนแกนตั้งเพื่อช่วยให้สังเกตความต่างระดับได้ชัดขึ้น',worksheetRefs:[{worksheetLabelThai:"คาบเตรียมความพร้อม (ก่อนแผนที่ 1)",sectionThai:"ทบทวนองค์ประกอบแผนที่ 6.1",studentTaskThai:"ฝึกอ่านมาตราส่วน 1:50,000 พิกัด E/N ทิศเหนือ และสัญลักษณ์พื้นฐานก่อนรับใบกิจกรรมที่ 1"}],demoActions:[{id:"demo-explore-valley",labelThai:"แนวตัดขวาง: ยอดเขาบาเจาะ – คลองบาเจาะ – ผาหินปูน",detailThai:"เปิดกราฟโปรไฟล์ความสูงเทียบความถี่เส้น",tone:"primary"},{id:"demo-explore-water",labelThai:"สาธิตหยดน้ำ: การไหลตั้งฉากกับเส้นชั้นความสูง",detailThai:"ปล่อยหยดน้ำ 2 จุดบนลาดเขา",tone:"default"},{id:"demo-explore-fault",labelThai:"สาธิตชั้นหินธรณีฯ & ตัดขวางใต้ดิน A–A'",detailThai:"เปิดหน่วยหิน 5 สี + รอยเลื่อน/รอยคดโค้ง",tone:"default"}]},mission1:{missionId:"mission1",shortNavLabelThai:"แผน 1",periodLabelThai:"แผนที่ 1 (คาบที่ 1–2) • 100 นาที",ipstRefThai:"สสวท. หัวข้อ 6.2 + 6.4 ภูมิประเทศ (หน้า 68, 87)",titleThai:"เส้นชั้นความสูง ความลาดชัน และเส้นทางอพยพคลองบาเจาะ",nrcDimensionThai:"มิติที่ 1 (NRC, 2006): การแปลความหมายและเชื่อมโยงมิติ (2D → 3D)",teachingGoalThai:"ให้นักเรียนแปลความหมายความถี่เส้นชั้นความสูง 2D เชื่อมโยงกับโมเดล 3D วาดภาคตัดขวางภูมิประเทศด้วยมือ และตัดสินใจเลือกเส้นทางอพยพที่ปลอดภัย (หลีกเลี่ยงความชัน > 22°)",periodFlows:[{periodTitleThai:"คาบที่ 1 (50 นาที): ขั้น 1–3 สำรวจและเก็บหลักฐาน",pblStepsThai:["ขั้น 1 กำหนดปัญหา (10 นาที): เปิดโจทย์น้ำป่าไหลหลากคลองบาเจาะ (หมู่บ้าน → จุดปลอดภัยเนินโรงเรียน) ตั้งคำถามชวนคิดว่าเส้นทางตรงที่สั้นที่สุดปลอดภัยเสมอหรือไม่","ขั้น 2 วางแผนสืบค้น (15 นาที): แจกใบกิจกรรมที่ 1 แบ่งบทบาทกลุ่ม ระบุเกณฑ์ความปลอดภัย (≤ 22° / เหมาะมาก ≤ 15°)","ขั้น 3 สำรวจด้วยแอป (25 นาที): เปรียบเทียบเส้นทาง A, B, C และทดลองวาดเส้นทางเอง แล้วจดข้อมูลลงใบกิจกรรมที่ 1 ส่วนที่ 2"]},{periodTitleThai:"คาบที่ 2 (50 นาที): ขั้น 4–5 วาดภาคตัดขวางและสรุปผล",pblStepsThai:["ขั้น 4 สังเคราะห์และสร้างชิ้นงาน (30 นาที): วาดภาคตัดขวางภูมิประเทศด้วยมือลงใบกิจกรรมที่ 1 ส่วนที่ 3 ก่อนใช้แนวตัดขวาง A–B ในแอปตรวจทานรูปทรง แล้วนำเสนอ 2–3 กลุ่ม","ขั้น 5 สรุปและสะท้อนคิด (20 นาที): ร่วมกันสรุปความสัมพันธ์ความถี่เส้นกับความชัน และเหตุผลการชั่งน้ำหนักระยะทางกับความปลอดภัย"]}],teachingNotesThai:["ข้อมูลอ้างอิงสำหรับครู: เส้นทาง A (ตรงข้ามผา ~1,651 ม., ชันสูงสุด ~35.7°, ช่วง >22° ถึง ~19.9%) | เส้นทาง C (กึ่งกลาง ~1,898 ม., ชันสูงสุด ~19.1°) | เส้นทาง B (อ้อมสันเนิน ~2,399 ม., ชันสูงสุด ~6.4°, ช่วง >22° = 0%)","ไม่ควรรีบเฉลยคำตอบในคาบที่ 1 ให้กลุ่มสำรวจและถกเถียงจากกราฟสีความชัน (เขียว <15°, เหลือง 15–22°, แดง >22°) ก่อน","ใช้ปุ่มสลับช่วงชั้นความสูง 10 ม. / 20 ม. เพื่ออธิบายความละเอียดของเส้นชั้นความสูงและเส้นชั้นความสูงหลักทุก 50 ม."],guidingQuestionsThai:["เส้นทาง A สั้นที่สุด (~1,651 ม.) เหตุใดจึงมีความเสี่ยงสูงหากใช้เป็นเส้นทางอพยพเด็กและผู้สูงอายุขณะฝนตกหนัก?","เส้นทาง B มีระยะทางยาวกว่าเส้นทาง A แต่ลักษณะการพาดผ่านเส้นชั้นความสูงต่างกันอย่างไร?","เมื่อนักเรียนวาดภาคตัดขวางด้วยมือในใบกิจกรรม ส่วนที่เส้นชั้นความสูงชิดมากปรากฏเป็นรูปทรงแบบใดบนกราฟ?"],misconceptionAlertThai:'นักเรียนมักคิดว่า "เส้นทางที่สั้นที่สุดคือดีที่สุดเสมอ" หรือสับสนว่าเส้นชั้นความสูงชิด = พื้นที่ราบ — ใช้มุมมอง 2D+3D คู่กับจุดซิงก์บนกราฟโปรไฟล์ช่วยยืนยัน',worksheetRefs:[{worksheetLabelThai:"ใบกิจกรรมที่ 1 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 1: วางแผนสืบค้น",studentTaskThai:"ระบุสิ่งที่รู้แล้ว (จุดเริ่ม–จุดหมาย, เกณฑ์ความชัน) และสิ่งที่ต้องสืบค้นจากแผนที่"},{worksheetLabelThai:"ใบกิจกรรมที่ 1 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 2: ตารางเปรียบเทียบเส้นทาง A, B, C และเส้นทางกลุ่ม",studentTaskThai:"จดระยะทาง ความสูงไต่ขึ้น ความชันสูงสุด และลักษณะความถี่ของเส้นชั้นความสูงครบทั้ง 4 เส้นทาง"},{worksheetLabelThai:"ใบกิจกรรมที่ 1 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 3–4: วาดภาคตัดขวางภูมิประเทศด้วยมือ + สรุปเหตุผล",studentTaskThai:"พล็อตจุดความสูงตามแนว A–B ลงตารางกราฟกระดาษ (ใช้แอปตรวจทานหลังวาด) และเขียนเหตุผลเลือกเส้นทางอพยพ"}],demoActions:[{id:"demo-m1-route-a",labelThai:"สาธิตเส้นทาง A (แนวตรงตัดผา)",detailThai:"~1,651 ม. • ชันสูงสุด ~35.7°",tone:"danger"},{id:"demo-m1-route-c",labelThai:"สาธิตเส้นทาง C (แนวตัดเฉียงกึ่งกลาง)",detailThai:"~1,898 ม. • ชันสูงสุด ~19.1°",tone:"warn"},{id:"demo-m1-route-b",labelThai:"สาธิตเส้นทาง B (แนวอ้อมสันเนิน SW)",detailThai:"~2,399 ม. • ชันสูงสุด ~6.4°",tone:"safe"},{id:"demo-m1-toggle-interval",labelThai:"สลับช่วงชั้นความสูง 10 ม. / 20 ม.",detailThai:"เทียบความถี่เส้นชั้นความสูง 2D",tone:"default"}]},mission2:{missionId:"mission2",shortNavLabelThai:"แผน 2",periodLabelThai:"แผนที่ 2 (คาบที่ 3–4) • 100 นาที",ipstRefThai:"สสวท. หัวข้อ 6.2 + 6.3 (หน้า 68, 78–83)",titleThai:"ลักษณะภูมิประเทศ 3 มิติ กฎรูปตัว V และแผนที่ธรณีวิทยา",nrcDimensionThai:"มิติที่ 2 (NRC, 2006): การวิเคราะห์ความสัมพันธ์เชิงพื้นที่",teachingGoalThai:"ให้นักเรียนใช้กฎรูปตัว V วิเคราะห์ร่องน้ำ–ทิศทางการไหลเพื่อคัดเลือกจุดสร้างฝายชะลอน้ำ (W1–W4) และแปลความหมายสัญลักษณ์แผนที่ธรณีวิทยา 6 แถว ตามมาตรฐาน สสวท. หน้า 79",periodFlows:[{periodTitleThai:"คาบที่ 3 (50 นาที): ขั้น 1–3 สำรวจทิศทางน้ำและชั้นหินต้นน้ำ",pblStepsThai:["ขั้น 1 กำหนดปัญหา (10 นาที): เปิดโจทย์สร้างฝายชะลอน้ำต้นน้ำคลองบาเจาะ (W1–W4) กระตุ้นความเข้าใจคลาดเคลื่อนเรื่องทิศปลายแหลมตัว V","ขั้น 2 วางแผนสืบค้น (15 นาที): แจกใบกิจกรรมที่ 2 วางแผนตรวจ 2 ประเด็น (ภูมิประเทศ/ทิศน้ำ + ข้อมูลธรณีวิทยา)","ขั้น 3 สำรวจด้วยแอป (25 นาที): ใช้เครื่องมือหยดน้ำ, ซ่อนเส้นลำน้ำฝึกอ่านตัว V, เปรียบเทียบ W1–W4 และเปิดชั้นข้อมูลธรณีวิทยา + รอยเลื่อน/รอยคดโค้ง"]},{periodTitleThai:"คาบที่ 4 (50 นาที): ขั้น 4–5 แปลสัญลักษณ์ธรณีฯ และนำเสนอ",pblStepsThai:["ขั้น 4 สังเคราะห์และสร้างชิ้นงาน (30 นาที): เติมตารางแปลสัญลักษณ์แผนที่ธรณีวิทยา 6 แถว (สสวท. หน้า 79) ลงใบกิจกรรมที่ 2 ส่วนที่ 2 และสรุปเลือกตำแหน่งฝายพร้อมนำเสนอ 2–3 กลุ่ม","ขั้น 5 สรุปและสะท้อนคิด (20 นาที): สรุปกฎรูปตัว V, เกณฑ์คัดเลือกจุดสร้างฝาย และความหมายโทนสี/รหัสอายุหิน"]}],teachingNotesThai:["ข้อมูลอ้างอิงสำหรับครู (W1–W4): W1 เหมาะที่สุด (หุบเขาแคบ จุดบรรจบ 2 ลำน้ำ ~107 ม. เหนือหมู่บ้าน) | W2 ไม่เหมาะ (ยอดเขา ~442 ม. สันปันน้ำ น้ำไหลแยกออก) | W3 เหมาะน้อย (ที่ราบลุ่มกว้าง ~54 ม. ต่ำกว่าหมู่บ้าน) | W4 พอใช้รองลงมา (หุบเขาแคบแต่รับน้ำเฉพาะลำน้ำสาขา)",'กด "ซ่อนเส้นลำน้ำ" ก่อนปล่อยหยดน้ำ เพื่อให้นักเรียนสังเกตเส้นชั้นความสูงรูปตัว V จริง ๆ แล้วจึงทดสอบด้วยหยดน้ำ','เชื่อมโยงการอ่านแท็บ "ชั้นข้อมูล" กับหนังสือเรียน สสวท. หน้า 79 สำหรับรหัส Qa (เหลืองอ่อน), Trgr (+) (ม่วง), P (ส้ม), CP (เทาอมฟ้า), SD (ชมพูอมเทา) และ U/D, ←|→'],guidingQuestionsThai:["เมื่อเส้นชั้นความสูงโค้งเป็นรูปตัว V ตัดผ่านหุบเขา ปลายแหลมของตัว V ชี้ไปทางต้นน้ำหรือปลายน้ำ? พิสูจน์จากเครื่องมือหยดน้ำได้อย่างไร?","เปรียบเทียบ W1 กับ W4 เหตุใดทั้งคู่จึงอยู่ในหุบเขาแคบเหมือนกันแต่มีพื้นที่รับน้ำต่างกัน?","ทำไมจุด W3 ที่มีน้ำไหลผ่านตลอดจึงไม่เหมาะสร้างฝายชะลอน้ำเพื่อช่วยสวนเกษตรและชะลอน้ำป่าก่อนถึงหมู่บ้าน?","สีและรหัสบนแผนที่ธรณีวิทยา (Qa, Trgr, P, CP, SD) บอกข้อมูลอะไรบ้างนอกเหนือจากชนิดหิน?"],misconceptionAlertThai:'ความเข้าใจคลาดเคลื่อนที่พบบ่อยที่สุด: นักเรียนมักเข้าใจว่าปลายแหลมของตัว V เป็นหัวลูกศรชี้ตามทิศน้ำไหล — เน้นย้ำและพิสูจน์ด้วยหยดน้ำว่าปลายแหลมชี้ "ทวนน้ำ" ขึ้นสู่ที่สูงเสมอ',worksheetRefs:[{worksheetLabelThai:"ใบกิจกรรมที่ 2 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 1: วิเคราะห์ลักษณะภูมิประเทศและทิศน้ำไหล (W1–W4)",studentTaskThai:"จดความสูง ลักษณะหุบเขา/ยอดเขา ทิศทางน้ำไหล และเปรียบเทียบข้อดี–ข้อจำกัดของจุด W1–W4"},{worksheetLabelThai:"ใบกิจกรรมที่ 2 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 2: ตารางแปลสัญลักษณ์แผนที่ธรณีวิทยา 6 แถว (สสวท. หน้า 79)",studentTaskThai:"เติมช่วงอายุหิน ชนิดหิน และความหมายของ Qa, Trgr (+), P, CP, SD และสัญลักษณ์รอยเลื่อน/รอยคดโค้ง"},{worksheetLabelThai:"ใบกิจกรรมที่ 2 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 3: ตัดสินใจเลือกจุดสร้างฝายพร้อมเหตุผลเชิงพื้นที่",studentTaskThai:"สรุปจุดที่เลือก เชื่อมโยงกฎตัว V พื้นที่รับน้ำ ระดับความสูงเทียบชุมชน และชนิดหินต้นน้ำ"}],demoActions:[{id:"demo-m2-water-vrule",labelThai:"สาธิตหยดน้ำ & กฎรูปตัว V (สู่จุด W1)",detailThai:"ปล่อยหยดน้ำจากลาดเขา 2 ฝั่งลงจุดบรรจบลำน้ำ",tone:"primary"},{id:"demo-m2-toggle-hydro",labelThai:"ซ่อน / แสดงเส้นลำน้ำ (ฝึกอ่านตัว V)",detailThai:"ให้นักเรียนทายร่องน้ำจากเส้นชั้นความสูงก่อน",tone:"default"},{id:"demo-m2-toggle-geo",labelThai:"เปิด / ปิดชั้นหินธรณีฯ + โครงสร้าง (6.3)",detailThai:"แสดง 5 หน่วยหิน สสวท. หน้า 79 + รอยเลื่อน/รอยคดโค้ง",tone:"default"},{id:"demo-m2-focus-w2",labelThai:"โฟกัสจุด W2 (ยอดเขา/สันปันน้ำ)",detailThai:"สาธิตวงปิดซ้อนกันและน้ำไหลแยกออกทุกทิศ",tone:"warn"}]},mission3:{missionId:"mission3",shortNavLabelThai:"แผน 3",periodLabelThai:"แผนที่ 3 (คาบที่ 5–6) • 100 นาที",ipstRefThai:"สสวท. หัวข้อ 6.4 บูรณาการ (หน้า 87–95)",titleThai:"ประเมินพื้นที่ตั้งชุมชน จุดเสี่ยงดินถล่ม และแหล่งทรัพยากรหิน จ.ยะลา",nrcDimensionThai:"มิติที่ 3 (NRC, 2006): การให้เหตุผลเชิงพื้นที่เพื่อแก้ปัญหา",teachingGoalThai:"ให้นักเรียนซ้อนทับแผนที่ภูมิประเทศ แผนที่ธรณีวิทยา และภาพตัดขวางชั้นหิน A–A' เพื่อวาดภาพตัดขวางชั้นหินอย่างง่าย และเสนอแผนการใช้ประโยชน์ที่ดินทั้ง 4 เขต (Z1–Z4) อย่างยั่งยืน",periodFlows:[{periodTitleThai:"คาบที่ 5 (50 นาที): ขั้น 1–3 ซ้อนทับข้อมูลและวิเคราะห์ 4 เขต",pblStepsThai:["ขั้น 1 กำหนดปัญหา (10 นาที): เปิดสถานการณ์วางแผนใช้ประโยชน์ที่ดิน 4 เขต (ตั้งชุมชน + เฝ้าระวังดินถล่ม + แหล่งทรัพยากรหินปูน จ.ยะลา)","ขั้น 2 วางแผนสืบค้น (15 นาที): แจกใบกิจกรรมที่ 3 กำหนดเกณฑ์ประเมิน 5 มิติร่วมกันในกลุ่ม","ขั้น 3 สำรวจด้วยแอป (25 นาที): ปรับความโปร่งใสชั้นหินซ้อนเส้นชั้นความสูง เปิดแผนที่เสี่ยงภัย + ภาพตัดขวาง A–A' และเก็บข้อมูลเขต Z1–Z4 ลงใบกิจกรรมที่ 3 ส่วนที่ 2"]},{periodTitleThai:"คาบที่ 6 (50 นาที): ขั้น 4–5 วาดชั้นหิน A–A' และนำเสนอแผนพื้นที่",pblStepsThai:["ขั้น 4 สังเคราะห์และสร้างชิ้นงาน (30 นาที): วาดภาพตัดขวางชั้นหินอย่างง่ายพร้อมระบายสีตาม สสวท. หน้า 79 ลงใบกิจกรรมส่วนที่ 3 (ตรวจทานกับกราฟ A–A') และนำเสนอแผนจัดสรร 4 เขตในบทบาททีมนักธรณีวิทยาที่ปรึกษา","ขั้น 5 สรุปและสะท้อนคิด (20 นาที): สรุปภาพรวมการบูรณาการแผนที่ทั้ง 3 แผนการสอนและสะท้อนการเรียนรู้"]}],teachingNotesThai:["ข้อมูลอ้างอิงสำหรับครู (Z1–Z4): Z4 เหมาะตั้งชุมชนที่สุด (เนินตะพัก ~1.9°, หินแปร SD มั่นคง, ห่างรอยเลื่อน >1 กม., เสี่ยงต่ำ) | Z1 ป่าต้นน้ำ/ห้ามตั้งชุมชน (Trgr แกรนิตชัน ~48°, ดินทรายผุหนา, เสี่ยงสูงมาก) | Z2 กันชนแนวรอยเลื่อน (CP หินดินดานพาดรอยเลื่อน, เสี่ยงสูง) | Z3 แหล่งทรัพยากรหินปูน P พร้อมแนวกันชน (ผาชัน ~22.2°, เสี่ยงหินร่วง/คาร์สต์ ห้ามสร้างบ้านชิดผา)","ใช้ภาพตัดขวาง A–A' อธิบาย 2 กฎสำคัญระดับ ม.4: กฎลำดับชั้นหิน (SD ล่างสุดแก่สุด → CP → P ด้านบน) และกฎการตัดผ่าน (Trgr แทรกซอนและรอยเลื่อนมีอายุน้อยกว่าชั้นหินที่ถูกตัด)"],guidingQuestionsThai:["เขต ข (Z2) มีความลาดชันไม่สูงมาก (~5°) หากดูเฉพาะแผนที่ภูมิประเทศอาจดูน่าสร้างอาคาร เหตุใดเมื่อซ้อนทับแผนที่ธรณีวิทยาจึงไม่ปลอดภัย?","จากภาพตัดขวางชั้นหินใต้ดิน A–A' หน่วยหินใดอายุแก่ที่สุด และเรารู้ได้อย่างไรว่าหินแกรนิต (Trgr) และแนวรอยเลื่อนเกิดหลังชั้นหิน SD และ CP?","เขต ค (Z3) มีข้อจำกัดด้านภัยหินร่วงและโพรงคาร์สต์ ท้องถิ่นควรจัดการพื้นที่นี้อย่างไรให้ได้ประโยชน์ด้านทรัพยากรหินปูนโดยไม่กระทบชุมชนที่เขต Z4?"],misconceptionAlertThai:"นักเรียนมักคิดว่าหินบนยอดเขาสูง (Trgr) อายุแก่ที่สุดเพราะเป็นภูเขาใหญ่ หรือคิดว่าพื้นที่ราบปลอดภัยเสมอโดยไม่ดูรอยเลื่อน — ใช้ภาพตัดขวาง A–A' และโหมดปรับความโปร่งใสแสดงหลักฐาน",worksheetRefs:[{worksheetLabelThai:"ใบกิจกรรมที่ 3 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 1–2: เกณฑ์ประเมิน 5 มิติ และตารางวิเคราะห์เขต Z1–Z4",studentTaskThai:"บันทึกความลาดชัน รหัส/ชนิดหิน ระยะห่างรอยเลื่อน ระดับความเสี่ยง และศักยภาพทรัพยากรครบทั้ง 4 เขต"},{worksheetLabelThai:"ใบกิจกรรมที่ 3 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 3: วาดภาพตัดขวางชั้นหินใต้ดินอย่างง่าย (A–A')",studentTaskThai:"วาดลำดับชั้นหิน SD → CP → P การแทรกซอน Trgr และแนวรอยเลื่อน ระบายสีตาม สสวท. หน้า 79 และเรียงอายุหินแก่ → อ่อน"},{worksheetLabelThai:"ใบกิจกรรมที่ 3 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 4: แผนการใช้ประโยชน์ที่ดิน จ.ยะลา และเหตุผลเชิงหลักฐาน",studentTaskThai:"เสนอการใช้ประโยชน์ที่เหมาะสมครบทั้ง 4 เขต (ตั้งชุมชน, ป่าต้นน้ำ, กันชนรอยเลื่อน, แหล่งหินปูน) พร้อมหลักฐานจากแผนที่"}],demoActions:[{id:"demo-m3-geo-overlay",labelThai:"จัดชุดซ้อนทับธรณีวิทยา + ชั้นหิน A–A'",detailThai:"เปิดหน่วยหิน รอยเลื่อน Strike & Dip และกราฟ A–A'",tone:"primary"},{id:"demo-m3-toggle-risk",labelThai:"เปิด / ปิดแผนที่ความเสี่ยงดินถล่ม 4 ระดับ",detailThai:"เทียบระดับความเสี่ยงกับความชันและรอยเลื่อน",tone:"danger"},{id:"demo-m3-transect-fault",labelThai:"ตัดขวางผ่านรอยเลื่อน (Z1 → Z2 → Z3)",detailThai:"เน้นแนวเลื่อนตัวและหินแกรนิต Trgr แทรกซอน",tone:"default"},{id:"demo-m3-transect-fold",labelThai:"ตัดขวางผ่านรอยคดโค้ง (Z4 → Fold → Z3)",detailThai:"เน้นประทุนคว่ำ (SD) และประทุนหงาย (P)",tone:"default"}]}},Kh={explore:{missionId:"explore",badgeThai:"โหมดสำรวจอิสระ • ปูพื้นฐาน 6.1–6.2",ipstRefThai:"มาตราส่วนจำลอง 1:50,000 • โทนสีมาตรฐาน สสวท. หน้า 79",titleThai:"สำรวจลุ่มน้ำคลองบาเจาะ 2 มิติ ↔ 3 มิติ และชั้นหินธรณีวิทยา",nrcDimensionThai:"ปูพื้นฐาน: เชื่อมโยงแผนที่ 2 มิติ แบบจำลอง 3 มิติ และสัญลักษณ์ธรณีวิทยา",scenarioThai:"พื้นที่จำลองลุ่มน้ำคลองบาเจาะ จังหวัดยะลา (4×4 กม.) ใช้ฝึกอ่านเส้นชั้นความสูง หุบเขา สันเขา ทิศทางการไหลของน้ำ และรหัส/โทนสีหน่วยหินก่อนเริ่มภารกิจทั้ง 3 แผน",observationCuesThai:["หมุนแบบจำลอง 3 มิติเทียบกับความถี่ของเส้นชั้นความสูงบนแผนที่ 2 มิติ สังเกตว่าบริเวณใดเส้นชิดมากและบริเวณใดเส้นห่างกัน",'ใช้เครื่องมือ "ตัดขวาง A–B" ลากข้ามภูเขาและหุบเขา แล้วเลื่อนนิ้ว/เมาส์บนกราฟด้านล่างเพื่อดูจุดที่เชื่อมโยงกันบนแผนที่ 2D/3D','ทดลองปล่อย "หยดน้ำ" บนยอดเขาและลาดเขา สังเกตทิศทางการไหลเทียบกับแนวเส้นชั้นความสูง','เปิด "ชั้นข้อมูลธรณีวิทยา" และ "รอยเลื่อนและรอยคดโค้ง" แล้วเทียบโทนสีกับคำอธิบายสัญลักษณ์ในแท็บ "ชั้นข้อมูล"'],worksheetRefs:[{worksheetLabelThai:"คาบเตรียมพื้นฐาน (คาบที่ 0)",sectionThai:"ทบทวนองค์ประกอบแผนที่ (หัวข้อ 6.1)",studentTaskThai:"ฝึกอ่านมาตราส่วนจำลอง 1:50,000 พิกัด E/N ทิศเหนือ และสัญลักษณ์พื้นฐานร่วมกับสมาชิกในกลุ่ม"}]},mission1:{missionId:"mission1",badgeThai:"แผนที่ 1 (คาบ 1–2) • หัวข้อ 6.2 + 6.4",ipstRefThai:"สสวท. ม.4 เล่ม 2 หน้า 68, 87",titleThai:"วางแผนเส้นทางอพยพปลอดภัยพื้นที่คลองบาเจาะ จ.ยะลา",nrcDimensionThai:"มิติที่ 1: การแปลความหมายและเชื่อมโยงมิติ (2D → 3D)",scenarioThai:'เกิดฝนตกหนักและน้ำป่าไหลหลากในลุ่มน้ำคลองบาเจาะ ชุมชนต้องวางแผนเส้นทางอพยพประชาชน (รวมเด็กและผู้สูงอายุ) จาก "หมู่บ้านคลองบาเจาะ" ไปยัง "จุดปลอดภัยเนินโรงเรียนบนสันเขา" โดยมีเส้นทางทางเลือก A, B, C ให้เปรียบเทียบ และสามารถออกแบบเส้นทางของกลุ่มเองได้',criteriaNoteThai:"เกณฑ์ที่ใช้ประกอบการพิจารณา: หลีกเลี่ยงช่วงทางลาดชันจัด (> 22°) และพิจารณาระยะทางเทียบกับความลาดชัน (≤ 15° เดินทางได้สะดวกกว่า)",observationCuesThai:['กดเปรียบเทียบเส้นทาง A, B และ C ทีละแนว สังเกตว่าแต่ละเส้นทางตัดผ่านบริเวณที่เส้นชั้นความสูง "ชิด/ถี่" หรือ "ห่าง" กันอย่างไร','สังเกตค่า "ระยะทางรวม", "ความสูงที่ไต่ขึ้น", "ความชันสูงสุด" และแถบสีความชันบนกราฟโปรไฟล์ด้านล่าง (เขียว <15°, เหลือง 15–22°, แดง >22°)','ใช้เครื่องมือ "วาดเส้นทาง" ทดลองออกแบบแนวอพยพของกลุ่มตนเองจากหมู่บ้านถึงจุดปลอดภัย แล้วเปรียบเทียบค่าที่ได้กับเส้นทาง A, B และ C',"ในคาบที่ 2 ให้วาดภาคตัดขวางภูมิประเทศด้วยมือลงใบกิจกรรมก่อน แล้วใช้แนวตัดขวาง A–B ในแอปตรวจทานรูปทรงที่วาด"],worksheetRefs:[{worksheetLabelThai:"ใบกิจกรรมที่ 1 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 1: วางแผนสืบค้น",studentTaskThai:"ระบุข้อมูลจุดเริ่มต้น–จุดหมาย และเกณฑ์ความปลอดภัยของเส้นทางอพยพลงในตารางวางแผน"},{worksheetLabelThai:"ใบกิจกรรมที่ 1 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 2: ตารางเปรียบเทียบเส้นทาง A, B, C และเส้นทางกลุ่ม",studentTaskThai:"จดค่าระยะทาง ความสูงไต่ขึ้น ความชันสูงสุด และลักษณะเส้นชั้นความสูงของทุกเส้นทางลงตารางในกระดาษ"},{worksheetLabelThai:"ใบกิจกรรมที่ 1 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 3–4: วาดภาคตัดขวางด้วยมือ + สรุปเหตุผลเลือกเส้นทาง",studentTaskThai:"พล็อตจุดความสูงตามแนว A–B ลงกราฟกระดาษ วาดรูปทรงภูมิประเทศ ตรวจทานกับแอป แล้วเขียนเหตุผลเลือกเส้นทาง"}]},mission2:{missionId:"mission2",badgeThai:"แผนที่ 2 (คาบ 3–4) • หัวข้อ 6.2 + 6.3",ipstRefThai:"สสวท. ม.4 เล่ม 2 หน้า 68, 78–83",titleThai:"เลือกจุดสร้างฝายชะลอน้ำและสำรวจธรณีวิทยาพื้นที่ต้นน้ำ",nrcDimensionThai:"มิติที่ 2: การวิเคราะห์ความสัมพันธ์เชิงพื้นที่",scenarioThai:"ชุมชนสวนยางพาราและสวนผลไม้คลองบาเจาะ จ.ยะลา ประสบปัญหาน้ำหลากในฤดูฝนและขาดน้ำในฤดูแล้ง จึงต้องการเลือกตำแหน่งสร้างฝายชะลอน้ำต้นน้ำ 1 จุด จาก 4 ทางเลือก (W1–W4) พร้อมสำรวจชนิดหิน รหัสอายุหิน และโครงสร้างธรณีวิทยาในพื้นที่ต้นน้ำ",criteriaNoteThai:"ประเด็นที่กลุ่มต้องวิเคราะห์ร่วมกัน: ความแคบของหุบเขา พื้นที่รับน้ำต้นน้ำ ตำแหน่งความสูงเทียบกับหมู่บ้าน และลักษณะหน่วยหิน/รอยเลื่อนในพื้นที่",observationCuesThai:['ใช้เครื่องมือ "หยดน้ำ" แตะบนยอดเขาและลาดเขารอบจุด W1–W4 แล้วสังเกตทิศทางที่น้ำไหลเทียบกับเส้นชั้นความสูงโค้งรูปตัว V','ลองกด "ซ่อนเส้นลำน้ำ" เพื่อฝึกสังเกตแนวหุบเขา สันเขา และทิศปลายแหลมของตัว V จากเส้นชั้นความสูงด้วยตนเอง',"แตะสำรวจจุด W1, W2, W3 และ W4 เทียบความสูง ลักษณะภูมิประเทศ ระยะห่างลำน้ำ และตำแหน่งเทียบกับหมู่บ้านคลองบาเจาะ",'กดเปิด "ชั้นข้อมูลธรณีวิทยา + รอยเลื่อน/รอยคดโค้ง" แล้วสำรวจโทนสี รหัสหน่วยหิน และสัญลักษณ์โครงสร้างในแท็บ "ชั้นข้อมูล" ควบคู่กับหนังสือเรียน สสวท. หน้า 79'],worksheetRefs:[{worksheetLabelThai:"ใบกิจกรรมที่ 2 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 1: วิเคราะห์ลักษณะภูมิประเทศและทิศทางน้ำ (W1–W4)",studentTaskThai:"จดความสูง ลักษณะภูมิประเทศ ทิศทางน้ำไหล และอธิบายกฎรูปตัว V ของแต่ละจุดลงตารางในกระดาษ"},{worksheetLabelThai:"ใบกิจกรรมที่ 2 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 2: ตารางแปลสัญลักษณ์แผนที่ธรณีวิทยา 6 แถว (สสวท. หน้า 79)",studentTaskThai:"เติมช่วงอายุหิน ชนิดหิน และความหมายของ Qa, Trgr (+), P, CP, SD และสัญลักษณ์รอยเลื่อน/รอยคดโค้งลงกระดาษ"},{worksheetLabelThai:"ใบกิจกรรมที่ 2 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 3: สรุปจุดสร้างฝายที่เลือกพร้อมเหตุผลเชิงพื้นที่",studentTaskThai:"ระบุตำแหน่งฝายที่กลุ่มตัดสินใจเลือก พร้อมอ้างอิงหลักฐานจากเส้นรูปตัว V พื้นที่รับน้ำ และข้อมูลธรณีวิทยาต้นน้ำ"}]},mission3:{missionId:"mission3",badgeThai:"แผนที่ 3 (คาบ 5–6) • หัวข้อ 6.4 บูรณาการ",ipstRefThai:"สสวท. ม.4 เล่ม 2 หน้า 87–95",titleThai:"ประเมินพื้นที่ตั้งชุมชน จุดเสี่ยงดินถล่ม และแหล่งทรัพยากรหิน จ.ยะลา",nrcDimensionThai:"มิติที่ 3: การให้เหตุผลเชิงพื้นที่เพื่อแก้ปัญหา",scenarioThai:"องค์กรปกครองส่วนท้องถิ่นใน จ.ยะลา ต้องวางแผนการใช้ประโยชน์ที่ดินลุ่มน้ำคลองบาเจาะทั้ง 4 เขต (Z1–Z4) ให้ครอบคลุมทั้ง (1) เขตตั้งชุมชนและโรงเรียนใหม่ที่ปลอดภัย (2) เขตป่าต้นน้ำและเฝ้าระวังดินถล่ม/รอยเลื่อน และ (3) การวางแผนใช้ประโยชน์แหล่งทรัพยากรหินปูนของจังหวัดยะลาอย่างปลอดภัย",criteriaNoteThai:"เกณฑ์การประเมิน 5 มิติ: (1) ความลาดชัน (2) ชนิดและอายุหิน (3) ระยะห่างรอยเลื่อน/รอยคดโค้ง (4) ระดับความเสี่ยงภัย (5) ศักยภาพแหล่งทรัพยากรหิน",observationCuesThai:['เปิดชั้นข้อมูลธรณีวิทยาซ้อนทับเส้นชั้นความสูงและแบบจำลอง 3 มิติ ลองปรับแถบความทึบแสงในแท็บ "ชั้นข้อมูล" เพื่อดูความสัมพันธ์ของภูมิประเทศกับชนิดหิน',`สังเกต "ภาพตัดขวางชั้นหินใต้ดิน (A–A')" ด้านล่าง เปรียบเทียบลำดับชั้นหิน SD, CP, P แนวหินแกรนิต Trgr แทรกซอน และแนวรอยเลื่อนที่ตัดผ่าน`,'แตะสำรวจและบันทึกข้อมูลครบทั้ง 4 เขต (Z1, Z2, Z3, Z4) รวมถึงทดลองเปิด "แผนที่เสี่ยงภัย" เพื่อสังเกตปัจจัยร่วมของความเสี่ยงดินถล่ม',"ในคาบที่ 6 วาดภาพตัดขวางชั้นหินอย่างง่ายลงใบกิจกรรมพร้อมระบายสีตาม สสวท. หน้า 79 และจัดทำแผนการใช้ประโยชน์พื้นที่ครบทั้ง 4 เขต"],worksheetRefs:[{worksheetLabelThai:"ใบกิจกรรมที่ 3 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 1–2: เกณฑ์ประเมิน 5 มิติ และตารางวิเคราะห์เขต Z1–Z4",studentTaskThai:"บันทึกค่าความลาดชัน รหัส/ชนิดหิน ระยะห่างรอยเลื่อน ระดับความเสี่ยง และลักษณะหินของทั้ง 4 เขตลงตาราง"},{worksheetLabelThai:"ใบกิจกรรมที่ 3 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 3: วาดภาพตัดขวางชั้นหินใต้ดินอย่างง่าย (A–A')",studentTaskThai:"วาดและระบายสีชั้นหินตามโทนสี สสวท. หน้า 79 ระบุแนวรอยเลื่อน และเรียงลำดับอายุหินจากแก่ไปอ่อน แล้วตรวจทานกับกราฟ A–A'"},{worksheetLabelThai:"ใบกิจกรรมที่ 3 (ฉบับกระดาษ)",sectionThai:"ส่วนที่ 4: แผนการใช้ประโยชน์ที่ดิน จ.ยะลา ครบทั้ง 4 เขต",studentTaskThai:"เสนอแผนจัดสรรการใช้ประโยชน์แต่ละเขต (ชุมชน, ป่าต้นน้ำ/เฝ้าระวังภัย, กันชนรอยเลื่อน, แหล่งทรัพยากรหิน) พร้อมเหตุผลเชิงหลักฐาน"}]}};function Xt(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}class jh{container;host;geology;activeMission="explore";exploration;openDisclosures=new Set(["cues","worksheet"]);constructor(t,e,i){this.container=t,this.host=e,this.geology=i,this.exploration={routePoints:[],routeMetrics:Ii([]),activeRoutePreset:null,waterDropCount:0,selectedWeirId:null,selectedZoneId:null,lastInspectedPoint:{x:2070,y:2450}},this.render()}setMission(t,e=!1){this.activeMission=t;const i=gc[t];if(t==="explore")this.host.setMissionMarkers([]),this.host.setRoute([]),this.host.setTransect(i.defaultTransect),this.host.patchState({activeMission:"explore",activeTool:"inspect"});else if(t==="mission1")if(this.host.setMissionMarkers(He("mission1")),this.host.setTransect(i.defaultTransect),this.host.patchState(e?{activeMission:"mission1",activeTool:"route"}:{activeMission:"mission1",activeTool:"route",showContourLabels:!0,showLandmarks:!0,showHydrology:!0,showGeology:!1,showStrikeDip:!1,showLandslideRisk:!1}),this.exploration.routePoints.length>0)this.host.setRoute(this.exploration.routePoints);else{this.applyPresetRoute("direct");return}else t==="mission2"?(this.host.setRoute([]),this.host.setMissionMarkers(He("mission2",this.exploration.selectedWeirId)),this.host.setTransect(i.defaultTransect),this.host.patchState(e?{activeMission:"mission2",activeTool:"water_drop"}:{activeMission:"mission2",activeTool:"water_drop",showHydrology:!0,showLandforms:!0,showContourLabels:!0,showGeology:!1,showFaults:!0,showStrikeDip:!1,showLandslideRisk:!1})):t==="mission3"&&(this.host.setRoute([]),this.host.setMissionMarkers(He("mission3",this.exploration.selectedZoneId)),this.host.setTransect(i.defaultTransect),this.host.patchState(e?{activeMission:"mission3",activeTool:"pick_site"}:{activeMission:"mission3",activeTool:"pick_site",showGeology:!0,geologyOpacity:.68,showFaults:!0,showStrikeDip:!0,showLandmarks:!0,showLandslideRisk:!1}));this.render()}syncState(t){this.render()}setWaterDropCount(t){const e=Math.max(0,Math.floor(t));this.exploration.waterDropCount!==e&&(this.exploration.waterDropCount=e,this.activeMission==="mission2"&&this.render())}detectRoutePreset(t){if(t.length===0)return null;const e=["direct","moderate","gentle"];for(const i of e){const n=ls[i].points;if(n.length!==t.length)continue;if(n.every((o,a)=>Math.hypot(o.x-t[a].x,o.y-t[a].y)<=1))return i}return"custom"}onRouteUpdated(t){this.exploration.routePoints=t.map(e=>({x:e.x,y:e.y})),this.exploration.routeMetrics=Ii(this.exploration.routePoints),this.exploration.activeRoutePreset=this.detectRoutePreset(this.exploration.routePoints),this.activeMission==="mission1"&&this.render()}onSitePicked(t,e){if(this.exploration.lastInspectedPoint=e,this.activeMission==="mission2"){const i=li.find(n=>n.id===t)??this.findNearestSite(li,e,320);i&&(this.exploration.selectedWeirId=i.id,this.host.setMissionMarkers(He("mission2",i.id)),this.host.focusPoint({x:i.x,y:i.y}),this.render());return}if(this.activeMission==="mission3"){const i=In.find(n=>n.id===t)??this.findNearestSite(In,e,360);i&&(this.exploration.selectedZoneId=i.id,this.host.setMissionMarkers(He("mission3",i.id)),this.host.focusPoint({x:i.x,y:i.y}),this.render())}}onWaterDropped(t){this.exploration.lastInspectedPoint=t,this.activeMission==="mission2"&&this.render()}onPointInspected(t){this.exploration.lastInspectedPoint=t,this.activeMission==="explore"&&this.render()}findNearestSite(t,e,i){let n=null,r=i;for(const o of t){const a=Math.hypot(o.x-e.x,o.y-e.y);a<=r&&(r=a,n=o)}return n}applyPresetRoute(t){const e=ls[t];this.exploration.activeRoutePreset=t,this.exploration.routePoints=e.points.map(i=>({x:i.x,y:i.y})),this.exploration.routeMetrics=Ii(this.exploration.routePoints),this.host.setRoute(this.exploration.routePoints),this.render()}render(){const t=Kh[this.activeMission];let e="";this.activeMission==="explore"?e=this.renderExploreTools():this.activeMission==="mission1"?e=this.renderMission1Tools():this.activeMission==="mission2"?e=this.renderMission2Tools():e=this.renderMission3Tools();const i=this.openDisclosures.has("cues")?"open":"",n=this.openDisclosures.has("worksheet")?"open":"",r=this.openDisclosures.has("roles")?"open":"";this.container.innerHTML=`
      <section class="student-header-card">
        <div class="student-header-top">
          <span class="ui-badge ui-badge--student">โหมดนักเรียน</span>
          <span class="student-kicker-text">${Xt(t.badgeThai)}</span>
        </div>
        <h2 class="pbl-title">${Xt(t.titleThai)}</h2>
        <p class="pbl-nrc-tag">${Xt(t.nrcDimensionThai)}</p>
        <p class="lesson-ipst-ref">${Xt(t.ipstRefThai)}</p>
      </section>

      <details class="ui-disclosure" data-student-disclosure="cues" ${i}>
        <summary>โจทย์สถานการณ์ &amp; แนวทางสังเกต (ไม่เฉลยคำตอบ)</summary>
        <div class="ui-disclosure-body">
          <p class="student-scenario-text">${Xt(t.scenarioThai)}</p>
          ${t.criteriaNoteThai?`<div class="ui-callout ui-callout--info">${Xt(t.criteriaNoteThai)}</div>`:""}
          <ol class="student-cue-list">
            ${t.observationCuesThai.map(o=>`<li>${Xt(o)}</li>`).join("")}
          </ol>
        </div>
      </details>

      ${e}

      <details class="ui-disclosure" data-student-disclosure="worksheet" ${n}>
        <summary>จุดบันทึกลงใบกิจกรรมฉบับกระดาษ</summary>
        <div class="ui-disclosure-body">
          <div class="student-worksheet-list">
            ${t.worksheetRefs.map(o=>`
              <div class="ui-callout ui-callout--worksheet">
                <div class="student-ws-title">${Xt(o.worksheetLabelThai)} — ${Xt(o.sectionThai)}</div>
                <div class="student-ws-task">${Xt(o.studentTaskThai)}</div>
              </div>
            `).join("")}
          </div>
          <p class="student-paper-reminder">
            เว็บแอปนี้ใช้สำหรับสำรวจและอ่านค่าเชิงพื้นที่ — บันทึกคำตอบ ภาพวาด และข้อสรุปของกลุ่มลงบน<strong>ใบกิจกรรมกระดาษ</strong>
          </p>
        </div>
      </details>

      <details class="ui-disclosure" data-student-disclosure="roles" ${r}>
        <summary>คำแนะนำบทบาทสมาชิกกลุ่ม (เลือกใช้ได้ตามความเหมาะสม)</summary>
        <div class="ui-disclosure-body">
          <p class="student-roles-intro">
            ปรับใช้ได้อย่างยืดหยุ่นทั้งกรณีใช้ 1 เครื่องต่อกลุ่ม หรือ 1 เครื่องต่อคน โดยแบ่งหน้าที่ช่วยกันสำรวจดังนี้:
          </p>
          <div class="group-role-list">
            ${Yh.map(o=>`
              <div class="group-role-item">
                <div class="group-role-head">
                  <strong>${Xt(o.roleThai)}</strong>
                  <span class="group-role-eng">${Xt(o.roleEng)}</span>
                </div>
                <p class="group-role-duty">${Xt(o.dutyThai)}</p>
              </div>
            `).join("")}
          </div>
        </div>
      </details>
    `,this.bindEvents()}renderExploreTools(){const t=this.exploration.lastInspectedPoint??{x:2070,y:2450},e=Pe(t.x,t.y),i=this.geology.getGeologyAtPoint(t.x,t.y),n=this.host.getState();return`
      <section class="pbl-card">
        <h3>แนวตัดขวางแนะนำและชั้นข้อมูล</h3>
        <div class="site-list">
          ${zi.map(r=>`
            <button type="button" class="pbl-btn pbl-btn--full" data-explore-transect="${r.id}">
              ${Xt(r.labelThai)}
            </button>
          `).join("")}
        </div>
        <div class="pbl-btn-grid">
          <button type="button" class="pbl-btn ${n.showGeology?"pbl-btn--primary":""}" data-action="toggle-geo">
            ${n.showGeology?"ปิดชั้นหินธรณีฯ":"เปิดชั้นหินธรณีฯ"}
          </button>
          <button type="button" class="pbl-btn ${n.showLandslideRisk?"pbl-btn--danger":""}" data-action="toggle-risk">
            ${n.showLandslideRisk?"ปิดแผนที่เสี่ยงภัย":"เปิดแผนที่เสี่ยงภัย"}
          </button>
        </div>
      </section>

      <section class="pbl-card">
        <h3>ค่าที่อ่านได้ ณ จุดสำรวจล่าสุด</h3>
        <div class="metrics-grid">
          <div class="metric-box">
            <span class="metric-label">ความสูงจากระดับทะเล</span>
            <span class="metric-value">${Math.round(e.elevation)} ม.</span>
          </div>
          <div class="metric-box">
            <span class="metric-label">ความลาดชัน</span>
            <span class="metric-value">${e.slopeDeg.toFixed(1)}° (${e.slopePct.toFixed(0)}%)</span>
          </div>
          <div class="metric-box">
            <span class="metric-label">รหัสหน่วยหิน (สสวท.)</span>
            <span class="metric-value">${Xt(i.rockUnit.dmrCode)}</span>
          </div>
          <div class="metric-box">
            <span class="metric-label">ระยะห่างแนวรอยเลื่อน</span>
            <span class="metric-value">${Math.round(i.distToFaultM)} ม.</span>
          </div>
        </div>
        <p class="student-fact-line">
          <strong>พิกัดจำลอง:</strong> E ${Math.round(t.x)} ม., N ${Math.round(t.y)} ม. • <strong>ภูมิประเทศ:</strong> ${Xt(e.landformThai)}
        </p>
      </section>
    `}renderMission1Tools(){const t=this.exploration.routeMetrics,e=t.points.length>=2,i=["direct","gentle","moderate"],n=e?t.startsNearVillage&&t.reachesShelter?"เชื่อมครบจากหมู่บ้านคลองบาเจาะถึงจุดปลอดภัยแล้ว":"ยังไม่เชื่อมครบทั้งจุดเริ่มต้นและจุดปลอดภัย":"ยังไม่ได้เลือกหรือวาดเส้นทาง";return`
      <section class="pbl-card">
        <h3>เปรียบเทียบเส้นทาง A, B, C หรือออกแบบเส้นทางเอง</h3>
        <div class="site-list">
          ${i.map(r=>{const o=qh[r];return`
                <button
                  type="button"
                  class="pbl-btn pbl-btn--full ${this.exploration.activeRoutePreset===r?"pbl-btn--primary":""}"
                  data-m1-preset="${r}"
                >
                  ${Xt(o.labelThai)}
                </button>
              `}).join("")}
        </div>
        <div class="pbl-btn-grid">
          <button type="button" class="pbl-btn ${this.exploration.activeRoutePreset==="custom"?"pbl-btn--primary":""}" data-m1-action="start-custom">
            เริ่มวาดจากหมู่บ้าน
          </button>
          <button type="button" class="pbl-btn" data-m1-action="undo-point">
            ย้อนกลับ 1 จุด
          </button>
          <button type="button" class="pbl-btn" data-m1-action="clear-route">
            ล้างเส้นทาง
          </button>
          <button type="button" class="pbl-btn" data-m1-action="finish-shelter">
            เชื่อมถึงจุดปลอดภัย
          </button>
        </div>
      </section>

      <section class="pbl-card">
        <h3>ข้อมูลเชิงพื้นที่ของเส้นทางที่กำลังแสดง</h3>
        <div class="metrics-grid">
          <div class="metric-box">
            <span class="metric-label">ระยะทางรวม</span>
            <span class="metric-value">${e?`${Math.round(t.totalDistM).toLocaleString("th-TH")} ม.`:"—"}</span>
          </div>
          <div class="metric-box">
            <span class="metric-label">ความสูงที่ไต่ขึ้น</span>
            <span class="metric-value">${e?`+${Math.round(t.elevationGainM)} ม.`:"—"}</span>
          </div>
          <div class="metric-box">
            <span class="metric-label">ความชันสูงสุด</span>
            <span class="metric-value">${e?`${t.maxSlopeDeg.toFixed(1)}°`:"—"}</span>
          </div>
          <div class="metric-box">
            <span class="metric-label">ช่วงทางชัน &gt; 22°</span>
            <span class="metric-value">${e?`${t.steepSegmentPct.toFixed(1)}%`:"—"}</span>
          </div>
        </div>
        <div class="ui-callout ui-callout--info">
          <strong>สถานะเส้นทาง:</strong> ${Xt(n)} — เปรียบเทียบข้อมูลนี้กับกราฟโปรไฟล์ด้านล่างแล้วบันทึกลงใบกิจกรรมที่ 1
        </div>
      </section>
    `}renderMission2Tools(){const t=this.host.getState(),e=li.find(n=>n.id===this.exploration.selectedWeirId)??null;let i=`
      <div class="ui-callout ui-callout--info">
        แตะเลือกจุด <strong>W1–W4</strong> ด้านล่างหรือบนแผนที่ เพื่ออ่านความสูง ความชัน รหัสหน่วยหิน และสังเกตทิศทางหยดน้ำเทียบกับเส้นรูปตัว V
      </div>
    `;if(e){const n=Pe(e.x,e.y),r=this.geology.getGeologyAtPoint(e.x,e.y);i=`
        <div class="student-readout-card">
          <div class="student-readout-head">
            <strong>ข้อมูลจุด ${Xt(e.id)}</strong>
            <span class="tabular-nums">E ${e.x} ม., N ${e.y} ม.</span>
          </div>
          <div class="metrics-grid">
            <div class="metric-box">
              <span class="metric-label">ความสูง</span>
              <span class="metric-value">${Math.round(n.elevation)} ม.</span>
            </div>
            <div class="metric-box">
              <span class="metric-label">ความลาดชัน</span>
              <span class="metric-value">${n.slopeDeg.toFixed(1)}°</span>
            </div>
            <div class="metric-box">
              <span class="metric-label">รหัสหน่วยหิน</span>
              <span class="metric-value">${Xt(r.rockUnit.dmrCode)}</span>
            </div>
            <div class="metric-box">
              <span class="metric-label">ห่างคลองหลัก</span>
              <span class="metric-value">${Math.round(n.distToMainStream)} ม.</span>
            </div>
          </div>
          <p class="student-fact-line">
            <strong>ภูมิประเทศ:</strong> ${Xt(n.landformThai)} • <strong>ชนิดหิน:</strong> ${Xt(r.rockUnit.nameThai)}
          </p>
        </div>
      `}return`
      <section class="pbl-card">
        <h3>เครื่องมือทดลองทิศทางน้ำและชั้นข้อมูลธรณีวิทยา</h3>
        <div class="pbl-btn-grid">
          <button type="button" class="pbl-btn ${t.activeTool==="water_drop"?"pbl-btn--primary":""}" data-m2-action="water-tool">
            ปล่อยหยดน้ำ (${this.exploration.waterDropCount})
          </button>
          <button type="button" class="pbl-btn ${t.activeTool==="pick_site"?"pbl-btn--primary":""}" data-m2-action="pick-tool">
            โหมดเลือกจุด W1–W4
          </button>
          <button type="button" class="pbl-btn" data-m2-action="clear-water">
            ล้างหยดน้ำ
          </button>
          <button type="button" class="pbl-btn" data-m2-action="toggle-hydro">
            ${t.showHydrology?"ซ่อนเส้นลำน้ำ (ฝึกอ่านตัว V)":"แสดงเส้นลำน้ำ"}
          </button>
        </div>
        <button
          type="button"
          class="pbl-btn pbl-btn--full ${t.showGeology?"pbl-btn--primary":""}"
          data-m2-action="toggle-geo-struct"
        >
          ${t.showGeology?"ปิดชั้นข้อมูลธรณีวิทยา + รอยเลื่อน/รอยคดโค้ง":"เปิดชั้นข้อมูลธรณีวิทยา + รอยเลื่อน/รอยคดโค้ง (หัวข้อ 6.3)"}
        </button>
      </section>

      <section class="pbl-card">
        <h3>สำรวจจุดทางเลือก W1–W4 (สังเกตและเปรียบเทียบ)</h3>
        <div class="site-list">
          ${li.map(n=>{const r=Pe(n.x,n.y),o=this.geology.getGeologyAtPoint(n.x,n.y);return`
              <button
                type="button"
                class="site-card ${this.exploration.selectedWeirId===n.id?"is-selected":""}"
                data-pick-weir="${n.id}"
              >
                <div class="site-card-head">
                  <span class="site-card-title">จุด ${Xt(n.id)}: ${Xt(Zh[n.id])}</span>
                  <span class="site-pill">สูง ${Math.round(r.elevation)} ม. • ${Xt(o.rockUnit.dmrCode)}</span>
                </div>
                <span class="site-card-meta">พิกัด E ${n.x}, N ${n.y} ม. • ลาดชัน ${r.slopeDeg.toFixed(1)}°</span>
              </button>
            `}).join("")}
        </div>
        ${i}
      </section>
    `}renderMission3Tools(){const t=this.host.getState(),e=In.find(n=>n.id===this.exploration.selectedZoneId)??null;let i=`
      <div class="ui-callout ui-callout--info">
        แตะเลือก <strong>เขต ก–ง (Z1–Z4)</strong> ด้านล่างหรือบนแผนที่ พร้อมสังเกตภาพตัดขวางชั้นหินใต้ดิน (A–A') เพื่อเก็บข้อมูลครบทั้ง 4 เขตลงในใบกิจกรรมที่ 3
      </div>
    `;if(e){const n=this.geology.getGeologyAtPoint(e.x,e.y),r=Pe(e.x,e.y);i=`
        <div class="student-readout-card">
          <div class="student-readout-head">
            <strong>ข้อมูล ${Xt(za[e.id])}</strong>
            <span class="tabular-nums">E ${e.x}, N ${e.y}</span>
          </div>
          <div class="metrics-grid">
            <div class="metric-box">
              <span class="metric-label">ความสูง / ชัน</span>
              <span class="metric-value">${Math.round(r.elevation)} ม. • ${r.slopeDeg.toFixed(1)}°</span>
            </div>
            <div class="metric-box">
              <span class="metric-label">หน่วยหิน (สสวท.)</span>
              <span class="metric-value">${Xt(n.rockUnit.dmrCode)}</span>
            </div>
            <div class="metric-box">
              <span class="metric-label">ห่างแนวรอยเลื่อน</span>
              <span class="metric-value">${Math.round(n.distToFaultM)} ม.</span>
            </div>
            <div class="metric-box">
              <span class="metric-label">ความเสี่ยงแบบจำลอง</span>
              <span class="metric-value">${Xt(n.landslide.labelThai)} (${n.landslide.score})</span>
            </div>
          </div>
          <p class="student-fact-line">
            <strong>ชนิดหิน:</strong> ${Xt(n.rockUnit.nameThai)} (${Xt(n.rockUnit.ageThai)}) • <strong>ชั้นดินผุ:</strong> ${n.regolithDepthM>0?`~${n.regolithDepthM.toFixed(1)} ม.`:"ตะกอนร่วน"}
          </p>
        </div>
      `}return`
      <section class="pbl-card">
        <h3>ชั้นข้อมูลซ้อนทับและแนวตัดขวางชั้นหินใต้ดิน</h3>
        <div class="pbl-btn-grid">
          <button type="button" class="pbl-btn ${t.showGeology?"pbl-btn--primary":""}" data-action="toggle-geo">
            ${t.showGeology?"ชั้นหินธรณีฯ: เปิด":"ชั้นหินธรณีฯ: ปิด"}
          </button>
          <button type="button" class="pbl-btn ${t.showLandslideRisk?"pbl-btn--danger":""}" data-action="toggle-risk">
            ${t.showLandslideRisk?"แผนที่เสี่ยงภัย: เปิด":"เปิดแผนที่เสี่ยงภัย"}
          </button>
          <button type="button" class="pbl-btn" data-m3-transect="north">
            ตัดขวาง Z1 → Z2 → Z3
          </button>
          <button type="button" class="pbl-btn" data-m3-transect="diag">
            ตัดขวาง Z4 → รอยคดโค้ง → Z3
          </button>
        </div>
      </section>

      <section class="pbl-card">
        <h3>สำรวจข้อมูลเชิงพื้นที่ 4 เขต (Z1–Z4)</h3>
        <div class="site-list">
          ${In.map(n=>{const r=this.geology.getGeologyAtPoint(n.x,n.y),o=Pe(n.x,n.y);return`
              <button
                type="button"
                class="site-card ${this.exploration.selectedZoneId===n.id?"is-selected":""}"
                data-pick-zone="${n.id}"
              >
                <div class="site-card-head">
                  <span class="site-card-title">${Xt(za[n.id])}</span>
                  <span class="site-pill" style="background:${r.rockUnit.color}55;border:1px solid ${r.rockUnit.strokeColor};color:var(--ink-primary);">
                    ${Xt(r.rockUnit.dmrCode)} • ${o.slopeDeg.toFixed(0)}°
                  </span>
                </div>
                <span class="site-card-meta">
                  ${Xt(r.rockUnit.nameThai)} • ห่างรอยเลื่อน ${Math.round(r.distToFaultM)} ม. • ความสูง ${Math.round(o.elevation)} ม.
                </span>
              </button>
            `}).join("")}
        </div>
        ${i}
      </section>
    `}bindEvents(){this.container.querySelectorAll("[data-student-disclosure]").forEach(t=>{t.addEventListener("toggle",()=>{const e=t.dataset.studentDisclosure;e&&(t.open?this.openDisclosures.add(e):this.openDisclosures.delete(e))})}),this.container.querySelectorAll("[data-explore-transect]").forEach(t=>{t.addEventListener("click",()=>{const e=zi.find(i=>i.id===t.dataset.exploreTransect);e&&this.host.setTransect(e.transect)})}),this.container.querySelectorAll('[data-action="toggle-geo"]').forEach(t=>{t.addEventListener("click",()=>{this.host.patchState({showGeology:!this.host.getState().showGeology})})}),this.container.querySelectorAll('[data-action="toggle-risk"]').forEach(t=>{t.addEventListener("click",()=>{this.host.patchState({showLandslideRisk:!this.host.getState().showLandslideRisk})})}),this.container.querySelectorAll("[data-m1-preset]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.m1Preset;this.applyPresetRoute(e)})}),this.container.querySelectorAll("[data-m1-action]").forEach(t=>{t.addEventListener("click",async()=>{const e=t.dataset.m1Action;if(e==="start-custom")this.exploration.activeRoutePreset="custom",this.exploration.routePoints=[{x:2150,y:1120}],this.exploration.routeMetrics=Ii(this.exploration.routePoints),this.host.patchState({activeTool:"route"}),this.host.setRoute(this.exploration.routePoints),this.render();else if(e==="undo-point")this.exploration.activeRoutePreset="custom",this.exploration.routePoints=this.exploration.routePoints.slice(0,-1),this.exploration.routeMetrics=Ii(this.exploration.routePoints),this.host.setRoute(this.exploration.routePoints),this.render();else if(e==="clear-route"){if(this.exploration.routePoints.length>=1&&this.host.confirmAction&&!await this.host.confirmAction("ยืนยันการล้างเส้นทาง",`คุณต้องการล้างเส้นทางที่วาดไว้ทั้งหมด (${this.exploration.routePoints.length} จุด) ออกจากแผนที่ใช่หรือไม่?`,"ล้างเส้นทาง"))return;this.exploration.activeRoutePreset=null,this.exploration.routePoints=[],this.exploration.routeMetrics=Ii([]),this.host.setRoute([]),this.render()}else if(e==="finish-shelter"){const i=[...this.exploration.routePoints];i.length===0&&i.push({x:2150,y:1120}),i.push({x:920,y:2200}),this.exploration.activeRoutePreset="custom",this.exploration.routePoints=i,this.exploration.routeMetrics=Ii(i),this.host.setRoute(i),this.render()}})}),this.container.querySelectorAll("[data-m2-action]").forEach(t=>{t.addEventListener("click",async()=>{const e=t.dataset.m2Action;if(e==="water-tool")this.host.patchState({activeTool:"water_drop"});else if(e==="pick-tool")this.host.patchState({activeTool:"pick_site"});else if(e==="clear-water"){if(this.exploration.waterDropCount>0&&this.host.confirmAction&&!await this.host.confirmAction("ยืนยันการล้างหยดน้ำจำลอง","คุณต้องการล้างเส้นทางหยดน้ำทั้งหมดออกจากแผนที่ 2D และ 3D ใช่หรือไม่?","ล้างหยดน้ำ"))return;this.exploration.waterDropCount=0,this.host.clearWaterDrops(),this.render()}else if(e==="toggle-hydro")this.host.patchState({showHydrology:!this.host.getState().showHydrology});else if(e==="toggle-geo-struct"){const i=!this.host.getState().showGeology;this.host.patchState({showGeology:i,showFaults:!0,showStrikeDip:i})}})}),this.container.querySelectorAll("[data-pick-weir]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.pickWeir,i=li.find(n=>n.id===e);i&&(this.exploration.selectedWeirId=e,this.host.setMissionMarkers(He("mission2",e)),this.host.focusPoint({x:i.x,y:i.y}),this.render())})}),this.container.querySelectorAll("[data-m3-transect]").forEach(t=>{t.addEventListener("click",()=>{t.dataset.m3Transect==="north"?this.host.setTransect({start:{x:1150,y:3100},end:{x:3320,y:2700}}):this.host.setTransect({start:{x:1550,y:720},end:{x:3250,y:3080}})})}),this.container.querySelectorAll("[data-pick-zone]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.pickZone,i=In.find(n=>n.id===e);i&&(this.exploration.selectedZoneId=e,this.host.setMissionMarkers(He("mission3",e)),this.host.focusPoint({x:i.x,y:i.y}),this.render())})})}}function be(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}class Ha{container;controller;activeLesson="explore";lastState;isPresentation=!1;openDisclosures=new Set(["notes"]);constructor(t,e){this.container=t,this.controller=e,this.lastState=e.getState(),this.activeLesson=this.lastState.activeMission,this.render()}setActiveLesson(t){this.activeLesson=t,this.lastState=this.controller.getState(),this.render()}syncState(t,e){this.lastState=t,this.activeLesson=t.activeMission,this.isPresentation=e,this.render()}static getLessonSummaryTitle(t){const e=Ir[t];return`${e.shortNavLabelThai} • ${e.titleThai}`}render(){const t=Ir[this.activeLesson],e=this.lastState,i=a=>a==="primary"?"pbl-btn--primary":a==="safe"?"pbl-btn--safe":a==="warn"?"pbl-btn--warn":a==="danger"?"pbl-btn--danger":"",n=this.openDisclosures.has("flow")?"open":"",r=this.openDisclosures.has("notes")?"open":"",o=this.openDisclosures.has("questions")?"open":"";this.container.innerHTML=`
      <section class="teacher-banner-card">
        <div class="teacher-banner-top">
          <span class="ui-badge ui-badge--teacher">โหมดครูผู้สอน</span>
          <span class="teacher-period-chip">${be(t.periodLabelThai)}</span>
        </div>
        <h2 class="pbl-title">${be(t.titleThai)}</h2>
        <p class="pbl-nrc-tag">${be(t.nrcDimensionThai)}</p>
        <p class="lesson-ipst-ref">${be(t.ipstRefThai)}</p>
        <div class="teacher-banner-actions">
          <button
            type="button"
            class="ui-btn ui-btn--primary ui-btn--full"
            data-teacher-action="enter-presentation"
            aria-pressed="${String(this.isPresentation)}"
          >
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
              <rect x="2.5" y="3.5" width="15" height="10" rx="1.6" stroke="currentColor" stroke-width="1.6" />
              <path d="M10 13.5V17M6.5 17h7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
            <span>${this.isPresentation?"กำลังอยู่ในโหมดนำเสนอ":"เปิดโหมดนำเสนอ (เต็มจอโปรเจกเตอร์)"}</span>
          </button>
        </div>
      </section>

      <section class="pbl-card">
        <h3>ตัวนำทางแผนการสอน (3 แผน PBL • 6 คาบ)</h3>
        <div class="teacher-lesson-nav" role="tablist" aria-label="เลือกแผนการจัดการเรียนรู้สำหรับโหมดครู">
          ${$h.map(a=>{const l=Ir[a],c=a===this.activeLesson;return`
              <button
                type="button"
                class="teacher-lesson-pill ${c?"is-active":""}"
                role="tab"
                aria-selected="${String(c)}"
                data-teacher-lesson="${a}"
              >
                ${be(l.shortNavLabelThai)}
              </button>
            `}).join("")}
        </div>
        <p class="teacher-goal-text">${be(t.teachingGoalThai)}</p>
      </section>

      <section class="pbl-card">
        <div class="teacher-section-head">
          <h3>ชุดคำสั่งสาธิตหน้าชั้นเรียน</h3>
          <span class="teacher-state-chip">${e.viewMode.toUpperCase()} • ${e.showGeology?"ธรณีฯ เปิด":"ภูมิประเทศ"}</span>
        </div>
        <div class="site-list">
          ${t.demoActions.map(a=>`
            <button
              type="button"
              class="pbl-btn pbl-btn--full teacher-demo-btn ${i(a.tone)}"
              data-teacher-demo="${a.id}"
            >
              <span class="teacher-demo-label">${be(a.labelThai)}</span>
              <span class="teacher-demo-detail">${be(a.detailThai)}</span>
            </button>
          `).join("")}
        </div>
        <div class="pbl-btn-grid">
          <button type="button" class="pbl-btn" data-teacher-chart="profile">
            เปิดกราฟโปรไฟล์ความสูง
          </button>
          <button type="button" class="pbl-btn" data-teacher-chart="subsurface">
            เปิดชั้นหินใต้ดิน (A–A')
          </button>
        </div>
      </section>

      <section class="pbl-card">
        <h3>จุดเชื่อมโยงใบกิจกรรมกระดาษ</h3>
        <div class="teacher-worksheet-list">
          ${t.worksheetRefs.map(a=>`
            <div class="ui-callout ui-callout--worksheet">
              <div class="teacher-ws-title">${be(a.worksheetLabelThai)} — ${be(a.sectionThai)}</div>
              <div class="teacher-ws-task">${be(a.studentTaskThai)}</div>
            </div>
          `).join("")}
        </div>
      </section>

      <details class="ui-disclosure" data-teacher-disclosure="flow" ${n}>
        <summary>ลำดับการจัดกิจกรรม PBL รายคาบ (${t.periodFlows.length} ช่วงเวลา)</summary>
        <div class="ui-disclosure-body">
          ${t.periodFlows.map(a=>`
            <div class="teacher-period-block">
              <div class="teacher-period-heading">${be(a.periodTitleThai)}</div>
              <ul class="teacher-note-list">
                ${a.pblStepsThai.map(l=>`<li>${be(l)}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
        </div>
      </details>

      <details class="ui-disclosure" data-teacher-disclosure="notes" ${r}>
        <summary>โน้ตครูผู้สอน &amp; จุดเฝ้าระวังความเข้าใจคลาดเคลื่อน</summary>
        <div class="ui-disclosure-body">
          <ul class="teacher-note-list">
            ${t.teachingNotesThai.map(a=>`<li>${be(a)}</li>`).join("")}
          </ul>
          <div class="ui-callout ui-callout--warn">
            <strong>จุดเฝ้าระวัง:</strong> ${be(t.misconceptionAlertThai)}
          </div>
        </div>
      </details>

      <details class="ui-disclosure" data-teacher-disclosure="questions" ${o}>
        <summary>คำถามชวนคิดสำหรับนำอภิปราย (${t.guidingQuestionsThai.length} ข้อ)</summary>
        <div class="ui-disclosure-body">
          <ol class="teacher-question-list">
            ${t.guidingQuestionsThai.map(a=>`<li>${be(a)}</li>`).join("")}
          </ol>
        </div>
      </details>
    `,this.bindEvents()}bindEvents(){this.container.querySelectorAll("[data-teacher-disclosure]").forEach(e=>{e.addEventListener("toggle",()=>{const i=e.dataset.teacherDisclosure;i&&(e.open?this.openDisclosures.add(i):this.openDisclosures.delete(i))})}),this.container.querySelector('[data-teacher-action="enter-presentation"]')?.addEventListener("click",()=>{this.controller.enterPresentationMode()}),this.container.querySelectorAll("[data-teacher-lesson]").forEach(e=>{e.addEventListener("click",()=>{const i=e.dataset.teacherLesson;this.controller.selectLesson(i,!0)})});const t=this.container.querySelector(".teacher-lesson-nav");t?.addEventListener("keydown",e=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;const i=Array.from(t.querySelectorAll('[role="tab"]')),n=i.indexOf(document.activeElement);if(n===-1||i.length===0)return;e.preventDefault();let r=n;e.key==="ArrowRight"?r=(n+1)%i.length:e.key==="ArrowLeft"?r=(n-1+i.length)%i.length:e.key==="Home"?r=0:e.key==="End"&&(r=i.length-1);const o=i[r].dataset.teacherLesson;this.controller.selectLesson(o,!0),requestAnimationFrame(()=>{this.container.querySelector(`[data-teacher-lesson="${o}"]`)?.focus()})}),this.container.querySelectorAll("[data-teacher-demo]").forEach(e=>{e.addEventListener("click",()=>{const i=e.dataset.teacherDemo;i&&this.controller.applyDemoAction(i)})}),this.container.querySelectorAll("[data-teacher-chart]").forEach(e=>{e.addEventListener("click",()=>{const i=e.dataset.teacherChart;this.controller.setChartTab(i,!0)})})}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ma="172",Hi={ROTATE:0,DOLLY:1,PAN:2},ci={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Jh=0,Ga=1,Qh=2,yc=1,td=2,_i=3,Vi=0,ke=1,Ze=2,Gi=0,Bn=1,Wa=2,Va=3,Xa=4,ed=5,nn=100,id=101,nd=102,sd=103,rd=104,od=200,ad=201,ld=202,cd=203,_o=204,yo=205,hd=206,dd=207,ud=208,fd=209,pd=210,md=211,gd=212,vd=213,_d=214,Mo=0,xo=1,So=2,Wn=3,To=4,bo=5,Eo=6,wo=7,Mc=0,yd=1,Md=2,Wi=0,xd=1,Sd=2,Td=3,xc=4,bd=5,Ed=6,wd=7,Sc=300,Vn=301,Xn=302,Ao=303,Ro=304,wr=306,Co=1e3,yi=1001,Po=1002,ri=1003,Ad=1004,ws=1005,hi=1006,Ur=1007,on=1008,bi=1009,Tc=1010,bc=1011,_s=1012,ga=1013,ln=1014,Mi=1015,Ms=1016,va=1017,_a=1018,$n=1020,Ec=35902,wc=1021,Ac=1022,si=1023,Rc=1024,Cc=1025,zn=1026,Yn=1027,Pc=1028,ya=1029,Dc=1030,Ma=1031,xa=1033,rr=33776,or=33777,ar=33778,lr=33779,Do=35840,Lo=35841,Io=35842,Uo=35843,No=36196,Fo=37492,ko=37496,Oo=37808,Bo=37809,zo=37810,Ho=37811,Go=37812,Wo=37813,Vo=37814,Xo=37815,$o=37816,Yo=37817,qo=37818,Zo=37819,Ko=37820,jo=37821,cr=36492,Jo=36494,Qo=36495,Lc=36283,ta=36284,ea=36285,ia=36286,Rd=3200,Cd=3201,Ic=0,Pd=1,Bi="",Fe="srgb",qn="srgb-linear",gr="linear",ee="srgb",pn=7680,$a=519,Dd=512,Ld=513,Id=514,Uc=515,Ud=516,Nd=517,Fd=518,kd=519,na=35044,Ya="300 es",xi=2e3,vr=2001;class dn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}}const Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let qa=1234567;const us=Math.PI/180,ys=180/Math.PI;function Si(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ee[s&255]+Ee[s>>8&255]+Ee[s>>16&255]+Ee[s>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]).toLowerCase()}function kt(s,t,e){return Math.max(t,Math.min(e,s))}function Sa(s,t){return(s%t+t)%t}function Od(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Bd(s,t,e){return s!==t?(e-s)/(t-s):0}function fs(s,t,e){return(1-e)*s+e*t}function zd(s,t,e,i){return fs(s,t,1-Math.exp(-e*i))}function Hd(s,t=1){return t-Math.abs(Sa(s,t*2)-t)}function Gd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Wd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Vd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Xd(s,t){return s+Math.random()*(t-s)}function $d(s){return s*(.5-Math.random())}function Yd(s){s!==void 0&&(qa=s);let t=qa+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qd(s){return s*us}function Zd(s){return s*ys}function Kd(s){return(s&s-1)===0&&s!==0}function jd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Jd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Qd(s,t,e,i,n){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),d=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),p=r((i-t)/2),g=o((i-t)/2);switch(n){case"XYX":s.set(a*d,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*d,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*d,a*c);break;case"XZX":s.set(a*d,l*g,l*p,a*c);break;case"YXY":s.set(l*p,a*d,l*g,a*c);break;case"ZYZ":s.set(l*g,l*p,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function ni(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Jt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Nc={DEG2RAD:us,RAD2DEG:ys,generateUUID:Si,clamp:kt,euclideanModulo:Sa,mapLinear:Od,inverseLerp:Bd,lerp:fs,damp:zd,pingpong:Hd,smoothstep:Gd,smootherstep:Wd,randInt:Vd,randFloat:Xd,randFloatSpread:$d,seededRandom:Yd,degToRad:qd,radToDeg:Zd,isPowerOfTwo:Kd,ceilPowerOfTwo:jd,floorPowerOfTwo:Jd,setQuaternionFromProperEuler:Qd,normalize:Jt,denormalize:ni};class dt{constructor(t=0,e=0){dt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(t,e,i,n,r,o,a,l,c){Ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){const d=this.elements;return d[0]=t,d[1]=n,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],h=i[7],f=i[2],p=i[5],g=i[8],v=n[0],m=n[3],u=n[6],S=n[1],T=n[4],M=n[7],P=n[2],R=n[5],A=n[8];return r[0]=o*v+a*S+l*P,r[3]=o*m+a*T+l*R,r[6]=o*u+a*M+l*A,r[1]=c*v+d*S+h*P,r[4]=c*m+d*T+h*R,r[7]=c*u+d*M+h*A,r[2]=f*v+p*S+g*P,r[5]=f*m+p*T+g*R,r[8]=f*u+p*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-i*r*d+i*a*l+n*r*c-n*o*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*o-a*c,f=a*l-d*r,p=c*r-o*l,g=e*h+i*f+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=h*v,t[1]=(n*c-d*i)*v,t[2]=(a*i-n*o)*v,t[3]=f*v,t[4]=(d*e-n*l)*v,t[5]=(n*r-a*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Nr.makeScale(t,e)),this}rotate(t){return this.premultiply(Nr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Nr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Nr=new Ut;function Fc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function _r(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function tu(){const s=_r("canvas");return s.style.display="block",s}const Za={};function Un(s){s in Za||(Za[s]=!0,console.warn(s))}function eu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function iu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function nu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ka=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ja=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function su(){const s={enabled:!0,workingColorSpace:qn,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ee&&(n.r=Ti(n.r),n.g=Ti(n.g),n.b=Ti(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ee&&(n.r=Hn(n.r),n.g=Hn(n.g),n.b=Hn(n.b))),n},fromWorkingColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},toWorkingColorSpace:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Bi?gr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[qn]:{primaries:t,whitePoint:i,transfer:gr,toXYZ:Ka,fromXYZ:ja,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:i,transfer:ee,toXYZ:Ka,fromXYZ:ja,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),s}const qt=su();function Ti(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let mn;class ru{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{mn===void 0&&(mn=_r("canvas")),mn.width=t.width,mn.height=t.height;const i=mn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=mn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_r("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ti(e[i]/255)*255):e[i]=Ti(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ou=0;class kc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Fr(n[o].image)):r.push(Fr(n[o]))}else r=Fr(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function Fr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ru.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let au=0;class De extends dn{constructor(t=De.DEFAULT_IMAGE,e=De.DEFAULT_MAPPING,i=yi,n=yi,r=hi,o=on,a=si,l=bi,c=De.DEFAULT_ANISOTROPY,d=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=Si(),this.name="",this.source=new kc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Co:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Po:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Co:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Po:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Sc;De.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,i=0,n=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,c=l[0],d=l[4],h=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],u=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,M=(p+1)/2,P=(u+1)/2,R=(d+f)/4,A=(h+v)/4,E=(g+m)/4;return T>M&&T>P?T<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(T),n=R/i,r=A/i):M>P?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=R/n,r=E/n):P<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(P),i=A/r,n=E/r),this.set(i,n,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-d)*(f-d));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-v)/S,this.z=(f-d)/S,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this.w=kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this.w=kt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lu extends dn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new De(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new kc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cn extends lu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Oc extends De{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ri,this.minFilter=ri,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class cu extends De{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ri,this.minFilter=ri,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],d=i[n+2],h=i[n+3];const f=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(h!==v||l!==f||c!==p||d!==g){let m=1-a;const u=l*f+c*p+d*g+h*v,S=u>=0?1:-1,T=1-u*u;if(T>Number.EPSILON){const P=Math.sqrt(T),R=Math.atan2(P,u*S);m=Math.sin(m*R)/P,a=Math.sin(a*R)/P}const M=a*S;if(l=l*m+f*M,c=c*m+p*M,d=d*m+g*M,h=h*m+v*M,m===1-a){const P=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=P,c*=P,d*=P,h*=P}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,r,o){const a=i[n],l=i[n+1],c=i[n+2],d=i[n+3],h=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+d*h+l*p-c*f,t[e+1]=l*g+d*f+c*h-a*p,t[e+2]=c*g+d*p+a*f-l*h,t[e+3]=d*g-a*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(n/2),h=a(r/2),f=l(i/2),p=l(n/2),g=l(r/2);switch(o){case"XYZ":this._x=f*d*h+c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h-f*p*g;break;case"YXZ":this._x=f*d*h+c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h+f*p*g;break;case"ZXY":this._x=f*d*h-c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h-f*p*g;break;case"ZYX":this._x=f*d*h-c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h+f*p*g;break;case"YZX":this._x=f*d*h+c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h-f*p*g;break;case"XZY":this._x=f*d*h-c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(o-n)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(d-l)/p,this._x=.25*p,this._y=(n+o)/p,this._z=(r+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(r-c)/p,this._x=(n+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-n)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(kt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+o*a+n*c-r*l,this._y=n*d+o*l+r*a-i*c,this._z=r*d+o*c+i*l-n*a,this._w=o*d-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*n+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-e)*d)/c,f=Math.sin(e*d)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=n*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ja.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ja.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),d=2*(a*e-r*n),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*d,this.y=i+l*d+a*c-r*h,this.z=n+l*h+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=kt(this.x,t.x,e.x),this.y=kt(this.y,t.y,e.y),this.z=kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=kt(this.x,t,e),this.y=kt(this.y,t,e),this.z=kt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return kr.copy(this).projectOnVector(t),this.sub(kr)}reflect(t){return this.sub(kr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const kr=new U,Ja=new hn;class xs{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),As.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),As.copy(i.boundingBox)),As.applyMatrix4(t.matrixWorld),this.union(As)}const n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qn),Rs.subVectors(this.max,Qn),gn.subVectors(t.a,Qn),vn.subVectors(t.b,Qn),_n.subVectors(t.c,Qn),Ai.subVectors(vn,gn),Ri.subVectors(_n,vn),qi.subVectors(gn,_n);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-qi.z,qi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,qi.z,0,-qi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-qi.y,qi.x,0];return!Or(e,gn,vn,_n,Rs)||(e=[1,0,0,0,1,0,0,0,1],!Or(e,gn,vn,_n,Rs))?!1:(Cs.crossVectors(Ai,Ri),e=[Cs.x,Cs.y,Cs.z],Or(e,gn,vn,_n,Rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const fi=[new U,new U,new U,new U,new U,new U,new U,new U],ti=new U,As=new xs,gn=new U,vn=new U,_n=new U,Ai=new U,Ri=new U,qi=new U,Qn=new U,Rs=new U,Cs=new U,Zi=new U;function Or(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Zi.fromArray(s,r);const a=n.x*Math.abs(Zi.x)+n.y*Math.abs(Zi.y)+n.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),d=i.dot(Zi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const hu=new xs,ts=new U,Br=new U;class Ar{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):hu.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ts.subVectors(t,this.center);const e=ts.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ts,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Br.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ts.copy(t.center).add(Br)),this.expandByPoint(ts.copy(t.center).sub(Br))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pi=new U,zr=new U,Ps=new U,Ci=new U,Hr=new U,Ds=new U,Gr=new U;class Rr{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){zr.copy(t).add(e).multiplyScalar(.5),Ps.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(zr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ps),a=Ci.dot(this.direction),l=-Ci.dot(Ps),c=Ci.lengthSq(),d=Math.abs(1-o*o);let h,f,p,g;if(d>0)if(h=o*l-a,f=o*a-l,g=r*d,h>=0)if(f>=-g)if(f<=g){const v=1/d;h*=v,f*=v,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(zr).addScaledVector(Ps,f),p}intersectSphere(t,e){pi.subVectors(t.center,this.origin);const i=pi.dot(this.direction),n=pi.dot(pi)-i*i,r=t.radius*t.radius;if(n>r)return null;const o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),d>=0?(r=(t.min.y-f.y)*d,o=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,o=(t.min.y-f.y)*d),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,i,n,r){Hr.subVectors(e,t),Ds.subVectors(i,t),Gr.crossVectors(Hr,Ds);let o=this.direction.dot(Gr),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,t);const l=a*this.direction.dot(Ds.crossVectors(Ci,Ds));if(l<0)return null;const c=a*this.direction.dot(Hr.cross(Ci));if(c<0||l+c>o)return null;const d=-a*Ci.dot(Gr);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,i,n,r,o,a,l,c,d,h,f,p,g,v,m){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,d,h,f,p,g,v,m)}set(t,e,i,n,r,o,a,l,c,d,h,f,p,g,v,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=n,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=d,u[10]=h,u[14]=f,u[3]=p,u[7]=g,u[11]=v,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/yn.setFromMatrixColumn(t,0).length(),r=1/yn.setFromMatrixColumn(t,1).length(),o=1/yn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*d,p=o*h,g=a*d,v=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*d,p=l*h,g=c*d,v=c*h;e[0]=f+v*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=p*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*d,p=l*h,g=c*d,v=c*h;e[0]=f-v*a,e[4]=-o*h,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*d,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*d,p=o*h,g=a*d,v=a*h;e[0]=l*d,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*d,e[4]=v-f*h,e[8]=g*h+p,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=p*h+g,e[10]=f-v*h}else if(t.order==="XZY"){const f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=f*h+v,e[5]=o*d,e[9]=p*h-g,e[2]=g*h-p,e[6]=a*d,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(du,t,uu)}lookAt(t,e,i){const n=this.elements;return Be.subVectors(t,e),Be.lengthSq()===0&&(Be.z=1),Be.normalize(),Pi.crossVectors(i,Be),Pi.lengthSq()===0&&(Math.abs(i.z)===1?Be.x+=1e-4:Be.z+=1e-4,Be.normalize(),Pi.crossVectors(i,Be)),Pi.normalize(),Ls.crossVectors(Be,Pi),n[0]=Pi.x,n[4]=Ls.x,n[8]=Be.x,n[1]=Pi.y,n[5]=Ls.y,n[9]=Be.y,n[2]=Pi.z,n[6]=Ls.z,n[10]=Be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],h=i[5],f=i[9],p=i[13],g=i[2],v=i[6],m=i[10],u=i[14],S=i[3],T=i[7],M=i[11],P=i[15],R=n[0],A=n[4],E=n[8],_=n[12],y=n[1],w=n[5],L=n[9],D=n[13],O=n[2],V=n[6],H=n[10],X=n[14],B=n[3],J=n[7],nt=n[11],ft=n[15];return r[0]=o*R+a*y+l*O+c*B,r[4]=o*A+a*w+l*V+c*J,r[8]=o*E+a*L+l*H+c*nt,r[12]=o*_+a*D+l*X+c*ft,r[1]=d*R+h*y+f*O+p*B,r[5]=d*A+h*w+f*V+p*J,r[9]=d*E+h*L+f*H+p*nt,r[13]=d*_+h*D+f*X+p*ft,r[2]=g*R+v*y+m*O+u*B,r[6]=g*A+v*w+m*V+u*J,r[10]=g*E+v*L+m*H+u*nt,r[14]=g*_+v*D+m*X+u*ft,r[3]=S*R+T*y+M*O+P*B,r[7]=S*A+T*w+M*V+P*J,r[11]=S*E+T*L+M*H+P*nt,r[15]=S*_+T*D+M*X+P*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],u=t[15];return g*(+r*l*h-n*c*h-r*a*f+i*c*f+n*a*p-i*l*p)+v*(+e*l*p-e*c*f+r*o*f-n*o*p+n*c*d-r*l*d)+m*(+e*c*h-e*a*p-r*o*h+i*o*p+r*a*d-i*c*d)+u*(-n*a*d-e*l*h+e*a*f+n*o*h-i*o*f+i*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],u=t[15],S=h*m*c-v*f*c+v*l*p-a*m*p-h*l*u+a*f*u,T=g*f*c-d*m*c-g*l*p+o*m*p+d*l*u-o*f*u,M=d*v*c-g*h*c+g*a*p-o*v*p-d*a*u+o*h*u,P=g*h*l-d*v*l-g*a*f+o*v*f+d*a*m-o*h*m,R=e*S+i*T+n*M+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/R;return t[0]=S*A,t[1]=(v*f*r-h*m*r-v*n*p+i*m*p+h*n*u-i*f*u)*A,t[2]=(a*m*r-v*l*r+v*n*c-i*m*c-a*n*u+i*l*u)*A,t[3]=(h*l*r-a*f*r-h*n*c+i*f*c+a*n*p-i*l*p)*A,t[4]=T*A,t[5]=(d*m*r-g*f*r+g*n*p-e*m*p-d*n*u+e*f*u)*A,t[6]=(g*l*r-o*m*r-g*n*c+e*m*c+o*n*u-e*l*u)*A,t[7]=(o*f*r-d*l*r+d*n*c-e*f*c-o*n*p+e*l*p)*A,t[8]=M*A,t[9]=(g*h*r-d*v*r-g*i*p+e*v*p+d*i*u-e*h*u)*A,t[10]=(o*v*r-g*a*r+g*i*c-e*v*c-o*i*u+e*a*u)*A,t[11]=(d*a*r-o*h*r-d*i*c+e*h*c+o*i*p-e*a*p)*A,t[12]=P*A,t[13]=(d*v*n-g*h*n+g*i*f-e*v*f-d*i*m+e*h*m)*A,t[14]=(g*a*n-o*v*n-g*i*l+e*v*l+o*i*m-e*a*m)*A,t[15]=(o*h*n-d*a*n+d*i*l-e*h*l-o*i*f+e*a*f)*A,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,d*a+i,d*l-n*o,0,c*l-n*a,d*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,h=a+a,f=r*c,p=r*d,g=r*h,v=o*d,m=o*h,u=a*h,S=l*c,T=l*d,M=l*h,P=i.x,R=i.y,A=i.z;return n[0]=(1-(v+u))*P,n[1]=(p+M)*P,n[2]=(g-T)*P,n[3]=0,n[4]=(p-M)*R,n[5]=(1-(f+u))*R,n[6]=(m+S)*R,n[7]=0,n[8]=(g+T)*A,n[9]=(m-S)*A,n[10]=(1-(f+v))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let r=yn.set(n[0],n[1],n[2]).length();const o=yn.set(n[4],n[5],n[6]).length(),a=yn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],ei.copy(this);const c=1/r,d=1/o,h=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=d,ei.elements[5]*=d,ei.elements[6]*=d,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,e.setFromRotationMatrix(ei),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=xi){const l=this.elements,c=2*r/(e-t),d=2*r/(i-n),h=(e+t)/(e-t),f=(i+n)/(i-n);let p,g;if(a===xi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=xi){const l=this.elements,c=1/(e-t),d=1/(i-n),h=1/(o-r),f=(e+t)*c,p=(i+n)*d;let g,v;if(a===xi)g=(o+r)*h,v=-2*h;else if(a===vr)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const yn=new U,ei=new se,du=new U(0,0,0),uu=new U(1,1,1),Pi=new U,Ls=new U,Be=new U,Qa=new se,tl=new hn;class di{constructor(t=0,e=0,i=0,n=di.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],d=n[9],h=n[2],f=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qa,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tl.setFromEuler(this),this.setFromQuaternion(tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class Ta{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let fu=0;const el=new U,Mn=new hn,mi=new se,Is=new U,es=new U,pu=new U,mu=new hn,il=new U(1,0,0),nl=new U(0,1,0),sl=new U(0,0,1),rl={type:"added"},gu={type:"removed"},xn={type:"childadded",child:null},Wr={type:"childremoved",child:null};class ge extends dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ge.DEFAULT_UP.clone();const t=new U,e=new di,i=new hn,n=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new se},normalMatrix:{value:new Ut}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mn.setFromAxisAngle(t,e),this.quaternion.multiply(Mn),this}rotateOnWorldAxis(t,e){return Mn.setFromAxisAngle(t,e),this.quaternion.premultiply(Mn),this}rotateX(t){return this.rotateOnAxis(il,t)}rotateY(t){return this.rotateOnAxis(nl,t)}rotateZ(t){return this.rotateOnAxis(sl,t)}translateOnAxis(t,e){return el.copy(t).applyQuaternion(this.quaternion),this.position.add(el.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(il,t)}translateY(t){return this.translateOnAxis(nl,t)}translateZ(t){return this.translateOnAxis(sl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Is.copy(t):Is.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(es,Is,this.up):mi.lookAt(Is,es,this.up),this.quaternion.setFromRotationMatrix(mi),n&&(mi.extractRotation(n.matrixWorld),Mn.setFromRotationMatrix(mi),this.quaternion.premultiply(Mn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rl),xn.child=t,this.dispatchEvent(xn),xn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gu),Wr.child=t,this.dispatchEvent(Wr),Wr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rl),xn.child=t,this.dispatchEvent(xn),xn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,t,pu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,mu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),h=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}ge.DEFAULT_UP=new U(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ii=new U,gi=new U,Vr=new U,vi=new U,Sn=new U,Tn=new U,ol=new U,Xr=new U,$r=new U,Yr=new U,qr=new he,Zr=new he,Kr=new he;class Ke{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ii.subVectors(t,e),n.cross(ii);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ii.subVectors(n,e),gi.subVectors(i,e),Vr.subVectors(t,e);const o=ii.dot(ii),a=ii.dot(gi),l=ii.dot(Vr),c=gi.dot(gi),d=gi.dot(Vr),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(c*l-a*d)*f,g=(o*d-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return qr.setScalar(0),Zr.setScalar(0),Kr.setScalar(0),qr.fromBufferAttribute(t,e),Zr.fromBufferAttribute(t,i),Kr.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(qr,r.x),o.addScaledVector(Zr,r.y),o.addScaledVector(Kr,r.z),o}static isFrontFacing(t,e,i,n){return ii.subVectors(i,e),gi.subVectors(t,e),ii.cross(gi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),ii.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ke.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ke.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return Ke.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return Ke.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ke.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let o,a;Sn.subVectors(n,i),Tn.subVectors(r,i),Xr.subVectors(t,i);const l=Sn.dot(Xr),c=Tn.dot(Xr);if(l<=0&&c<=0)return e.copy(i);$r.subVectors(t,n);const d=Sn.dot($r),h=Tn.dot($r);if(d>=0&&h<=d)return e.copy(n);const f=l*h-d*c;if(f<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(i).addScaledVector(Sn,o);Yr.subVectors(t,r);const p=Sn.dot(Yr),g=Tn.dot(Yr);if(g>=0&&p<=g)return e.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Tn,a);const m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return ol.subVectors(r,n),a=(h-d)/(h-d+(p-g)),e.copy(n).addScaledVector(ol,a);const u=1/(m+v+f);return o=v*u,a=f*u,e.copy(i).addScaledVector(Sn,o).addScaledVector(Tn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Us={h:0,s:0,l:0};function jr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ot{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,qt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=qt.workingColorSpace){if(t=Sa(t,1),e=kt(e,0,1),i=kt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=jr(o,r,t+1/3),this.g=jr(o,r,t),this.b=jr(o,r,t-1/3)}return qt.toWorkingColorSpace(this,n),this}setStyle(t,e=Fe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){const i=Bc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return qt.fromWorkingColorSpace(we.copy(this),t),Math.round(kt(we.r*255,0,255))*65536+Math.round(kt(we.g*255,0,255))*256+Math.round(kt(we.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(we.copy(this),e);const i=we.r,n=we.g,r=we.b,o=Math.max(i,n,r),a=Math.min(i,n,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case i:l=(n-r)/h+(n<r?6:0);break;case n:l=(r-i)/h+2;break;case r:l=(i-n)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(we.copy(this),e),t.r=we.r,t.g=we.g,t.b=we.b,t}getStyle(t=Fe){qt.fromWorkingColorSpace(we.copy(this),t);const e=we.r,i=we.g,n=we.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Us);const i=fs(Di.h,Us.h,e),n=fs(Di.s,Us.s,e),r=fs(Di.l,Us.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const we=new Ot;Ot.NAMES=Bc;let vu=0;class un extends dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vu++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=Bn,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_o,this.blendDst=yo,this.blendEquation=nn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Wn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$a,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pn,this.stencilZFail=pn,this.stencilZPass=pn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bn&&(i.blending=this.blending),this.side!==Vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==_o&&(i.blendSrc=this.blendSrc),this.blendDst!==yo&&(i.blendDst=this.blendDst),this.blendEquation!==nn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$a&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==pn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==pn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ni extends un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fe=new U,Ns=new dt;class je{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=na,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ns.fromBufferAttribute(this,e),Ns.applyMatrix3(t),this.setXY(e,Ns.x,Ns.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix3(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ni(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Jt(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=Jt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),i=Jt(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),i=Jt(i,this.array),n=Jt(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Jt(e,this.array),i=Jt(i,this.array),n=Jt(n,this.array),r=Jt(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==na&&(t.usage=this.usage),t}}class zc extends je{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Hc extends je{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class pe extends je{constructor(t,e,i){super(new Float32Array(t),e,i)}}let _u=0;const Xe=new se,Jr=new ge,bn=new U,ze=new xs,is=new xs,ye=new U;class Se extends dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fc(t)?Hc:zc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ut().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xe.makeRotationFromQuaternion(t),this.applyMatrix4(Xe),this}rotateX(t){return Xe.makeRotationX(t),this.applyMatrix4(Xe),this}rotateY(t){return Xe.makeRotationY(t),this.applyMatrix4(Xe),this}rotateZ(t){return Xe.makeRotationZ(t),this.applyMatrix4(Xe),this}translate(t,e,i){return Xe.makeTranslation(t,e,i),this.applyMatrix4(Xe),this}scale(t,e,i){return Xe.makeScale(t,e,i),this.applyMatrix4(Xe),this}lookAt(t){return Jr.lookAt(t),Jr.updateMatrix(),this.applyMatrix4(Jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bn).negate(),this.translate(bn.x,bn.y,bn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];ze.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,ze.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,ze.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(ze.min),this.boundingBox.expandByPoint(ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ar);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];is.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(ze.min,is.min),ze.expandByPoint(ye),ye.addVectors(ze.max,is.max),ze.expandByPoint(ye)):(ze.expandByPoint(is.min),ze.expandByPoint(is.max))}ze.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)ye.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ye));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)ye.fromBufferAttribute(a,c),l&&(bn.fromBufferAttribute(t,c),ye.add(bn)),n=Math.max(n,i.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new U,l[E]=new U;const c=new U,d=new U,h=new U,f=new dt,p=new dt,g=new dt,v=new U,m=new U;function u(E,_,y){c.fromBufferAttribute(i,E),d.fromBufferAttribute(i,_),h.fromBufferAttribute(i,y),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,_),g.fromBufferAttribute(r,y),d.sub(c),h.sub(c),p.sub(f),g.sub(f);const w=1/(p.x*g.y-g.x*p.y);isFinite(w)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(w),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(w),a[E].add(v),a[_].add(v),a[y].add(v),l[E].add(m),l[_].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let E=0,_=S.length;E<_;++E){const y=S[E],w=y.start,L=y.count;for(let D=w,O=w+L;D<O;D+=3)u(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const T=new U,M=new U,P=new U,R=new U;function A(E){P.fromBufferAttribute(n,E),R.copy(P);const _=a[E];T.copy(_),T.sub(P.multiplyScalar(P.dot(_))).normalize(),M.crossVectors(R,_);const w=M.dot(l[E])<0?-1:1;o.setXYZW(E,T.x,T.y,T.z,w)}for(let E=0,_=S.length;E<_;++E){const y=S[E],w=y.start,L=y.count;for(let D=w,O=w+L;D<O;D+=3)A(t.getX(D+0)),A(t.getX(D+1)),A(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const n=new U,r=new U,o=new U,a=new U,l=new U,c=new U,d=new U,h=new U;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),d.subVectors(o,r),h.subVectors(n,r),d.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(d),l.add(d),c.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),d.subVectors(o,r),h.subVectors(n,r),d.cross(h),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,f=new c.constructor(l.length*d);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*d;for(let u=0;u<d;u++)f[g++]=c[p++]}return new je(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,i=this.index.array,n=this.attributes;for(const a in n){const l=n[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){const f=c[d],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];d.push(p.toJSON(t.data))}d.length>0&&(n[l]=d,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const d=n[c];this.setAttribute(c,d.clone(e))}const r=t.morphAttributes;for(const c in r){const d=[],h=r[c];for(let f=0,p=h.length;f<p;f++)d.push(h[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const al=new se,Ki=new Rr,Fs=new Ar,ll=new U,ks=new U,Os=new U,Bs=new U,Qr=new U,zs=new U,cl=new U,Hs=new U;class $t extends ge{constructor(t=new Se,e=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){const a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const a=this.morphTargetInfluences;if(r&&a){zs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],h=r[l];d!==0&&(Qr.fromBufferAttribute(h,t),o?zs.addScaledVector(Qr,d):zs.addScaledVector(Qr.sub(e),d))}e.add(zs)}return e}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fs.copy(i.boundingSphere),Fs.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(Fs.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Fs,ll)===null||Ki.origin.distanceToSquared(ll)>(t.far-t.near)**2))&&(al.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(al),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,i){let n;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],u=o[m.materialIndex],S=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=S,P=T;M<P;M+=3){const R=a.getX(M),A=a.getX(M+1),E=a.getX(M+2);n=Gs(this,u,t,i,c,d,h,R,A,E),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){const S=a.getX(m),T=a.getX(m+1),M=a.getX(m+2);n=Gs(this,o,t,i,c,d,h,S,T,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],u=o[m.materialIndex],S=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=S,P=T;M<P;M+=3){const R=M,A=M+1,E=M+2;n=Gs(this,u,t,i,c,d,h,R,A,E),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){const S=m,T=m+1,M=m+2;n=Gs(this,o,t,i,c,d,h,S,T,M),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function yu(s,t,e,i,n,r,o,a){let l;if(t.side===ke?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===Vi,a),l===null)return null;Hs.copy(a),Hs.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Hs);return c<e.near||c>e.far?null:{distance:c,point:Hs.clone(),object:s}}function Gs(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,ks),s.getVertexPosition(l,Os),s.getVertexPosition(c,Bs);const d=yu(s,t,e,i,ks,Os,Bs,cl);if(d){const h=new U;Ke.getBarycoord(cl,ks,Os,Bs,h),n&&(d.uv=Ke.getInterpolatedAttribute(n,a,l,c,h,new dt)),r&&(d.uv1=Ke.getInterpolatedAttribute(r,a,l,c,h,new dt)),o&&(d.normal=Ke.getInterpolatedAttribute(o,a,l,c,h,new U),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new U,materialIndex:0};Ke.getNormal(ks,Os,Bs,f.normal),d.face=f,d.barycoord=h}return d}class Ss extends Se{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};const a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(h,2));function g(v,m,u,S,T,M,P,R,A,E,_){const y=M/A,w=P/E,L=M/2,D=P/2,O=R/2,V=A+1,H=E+1;let X=0,B=0;const J=new U;for(let nt=0;nt<H;nt++){const ft=nt*w-D;for(let xt=0;xt<V;xt++){const At=xt*y-L;J[v]=At*S,J[m]=ft*T,J[u]=O,c.push(J.x,J.y,J.z),J[v]=0,J[m]=0,J[u]=R>0?1:-1,d.push(J.x,J.y,J.z),h.push(xt/A),h.push(1-nt/E),X+=1}}for(let nt=0;nt<E;nt++)for(let ft=0;ft<A;ft++){const xt=f+ft+V*nt,At=f+ft+V*(nt+1),Y=f+(ft+1)+V*(nt+1),tt=f+(ft+1)+V*nt;l.push(xt,At,tt),l.push(At,Y,tt),B+=6}a.addGroup(p,B,_),p+=B,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ss(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zn(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ce(s){const t={};for(let e=0;e<s.length;e++){const i=Zn(s[e]);for(const n in i)t[n]=i[n]}return t}function Mu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Gc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}const xu={clone:Zn,merge:Ce};var Su=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xi extends un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Su,this.fragmentShader=Tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zn(t.uniforms),this.uniformsGroups=Mu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Wc extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new U,hl=new dt,dl=new dt;class qe extends Wc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,hl,dl),e.subVectors(dl,hl)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(us*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const En=-90,wn=1;class bu extends ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new qe(En,wn,t,e);n.layers=this.layers,this.add(n);const r=new qe(En,wn,t,e);r.layers=this.layers,this.add(r);const o=new qe(En,wn,t,e);o.layers=this.layers,this.add(o);const a=new qe(En,wn,t,e);a.layers=this.layers,this.add(a);const l=new qe(En,wn,t,e);l.layers=this.layers,this.add(l);const c=new qe(En,wn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===xi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,d),t.setRenderTarget(h,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Vc extends De{constructor(t,e,i,n,r,o,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:Vn,super(t,e,i,n,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Eu extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Vc(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Ss(5,5,5),r=new Xi({name:"CubemapFromEquirect",uniforms:Zn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ke,blending:Gi});r.uniforms.tEquirect.value=e;const o=new $t(n,r),a=e.minFilter;return e.minFilter===on&&(e.minFilter=hi),new bu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}}class wu extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Au{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=na,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Re=new U;class yr{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ni(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Jt(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ni(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ni(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ni(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ni(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Jt(e,this.array),i=Jt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Jt(e,this.array),i=Jt(i,this.array),n=Jt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Jt(e,this.array),i=Jt(i,this.array),n=Jt(n,this.array),r=Jt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new yr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Xc extends un{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let An;const ns=new U,Rn=new U,Cn=new U,Pn=new dt,ss=new dt,$c=new se,Ws=new U,rs=new U,Vs=new U,ul=new dt,to=new dt,fl=new dt;class pl extends ge{constructor(t=new Xc){if(super(),this.isSprite=!0,this.type="Sprite",An===void 0){An=new Se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Au(e,5);An.setIndex([0,1,2,0,2,3]),An.setAttribute("position",new yr(i,3,0,!1)),An.setAttribute("uv",new yr(i,2,3,!1))}this.geometry=An,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rn.setFromMatrixScale(this.matrixWorld),$c.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rn.multiplyScalar(-Cn.z);const i=this.material.rotation;let n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));const o=this.center;Xs(Ws.set(-.5,-.5,0),Cn,o,Rn,n,r),Xs(rs.set(.5,-.5,0),Cn,o,Rn,n,r),Xs(Vs.set(.5,.5,0),Cn,o,Rn,n,r),ul.set(0,0),to.set(1,0),fl.set(1,1);let a=t.ray.intersectTriangle(Ws,rs,Vs,!1,ns);if(a===null&&(Xs(rs.set(-.5,.5,0),Cn,o,Rn,n,r),to.set(0,1),a=t.ray.intersectTriangle(Ws,Vs,rs,!1,ns),a===null))return;const l=t.ray.origin.distanceTo(ns);l<t.near||l>t.far||e.push({distance:l,point:ns.clone(),uv:Ke.getInterpolation(ns,Ws,rs,Vs,ul,to,fl,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Xs(s,t,e,i,n,r){Pn.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(ss.x=r*Pn.x-n*Pn.y,ss.y=n*Pn.x+r*Pn.y):ss.copy(Pn),s.copy(t),s.x+=ss.x,s.y+=ss.y,s.applyMatrix4($c)}const eo=new U,Ru=new U,Cu=new Ut;class Fi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=eo.subVectors(i,e).cross(Ru.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(eo),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Cu.getNormalMatrix(t),n=this.coplanarPoint(eo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new Ar,$s=new U;class ba{constructor(t=new Fi,e=new Fi,i=new Fi,n=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=xi){const i=this.planes,n=t.elements,r=n[0],o=n[1],a=n[2],l=n[3],c=n[4],d=n[5],h=n[6],f=n[7],p=n[8],g=n[9],v=n[10],m=n[11],u=n[12],S=n[13],T=n[14],M=n[15];if(i[0].setComponents(l-r,f-c,m-p,M-u).normalize(),i[1].setComponents(l+r,f+c,m+p,M+u).normalize(),i[2].setComponents(l+o,f+d,m+g,M+S).normalize(),i[3].setComponents(l-o,f-d,m-g,M-S).normalize(),i[4].setComponents(l-a,f-h,m-v,M-T).normalize(),e===xi)i[5].setComponents(l+a,f+h,m+v,M+T).normalize();else if(e===vr)i[5].setComponents(a,h,v,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if($s.x=n.normal.x>0?t.max.x:t.min.x,$s.y=n.normal.y>0?t.max.y:t.min.y,$s.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint($s)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sa extends un{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Mr=new U,xr=new U,ml=new se,os=new Rr,Ys=new Ar,io=new U,gl=new U;class no extends ge{constructor(t=new Se,e=new sa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Mr.fromBufferAttribute(e,n-1),xr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Mr.distanceTo(xr);t.setAttribute("lineDistance",new pe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere),Ys.applyMatrix4(n),Ys.radius+=r,t.ray.intersectsSphere(Ys)===!1)return;ml.copy(n).invert(),os.copy(t.ray).applyMatrix4(ml);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){const u=d.getX(v),S=d.getX(v+1),T=qs(this,t,os,l,u,S);T&&e.push(T)}if(this.isLineLoop){const v=d.getX(g-1),m=d.getX(p),u=qs(this,t,os,l,v,m);u&&e.push(u)}}else{const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){const u=qs(this,t,os,l,v,v+1);u&&e.push(u)}if(this.isLineLoop){const v=qs(this,t,os,l,g-1,p);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){const a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function qs(s,t,e,i,n,r){const o=s.geometry.attributes.position;if(Mr.fromBufferAttribute(o,n),xr.fromBufferAttribute(o,r),e.distanceSqToSegment(Mr,xr,io,gl)>i)return;io.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(io);if(!(l<t.near||l>t.far))return{distance:l,point:gl.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}class Ye extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}class vl extends De{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yc extends De{constructor(t,e,i,n,r,o,a,l,c,d=zn){if(d!==zn&&d!==Yn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===zn&&(i=ln),i===void 0&&d===Yn&&(i=$n),super(null,n,r,o,a,l,d,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ri,this.minFilter=l!==void 0?l:ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ei{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);const d=i[n],f=i[n+1]-d,p=(o-d)/f;return(n+p)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);const o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new dt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new U,n=[],r=[],o=[],a=new U,l=new se;for(let p=0;p<=t;p++){const g=p/t;n[p]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const d=Math.abs(n[0].x),h=Math.abs(n[0].y),f=Math.abs(n[0].z);d<=c&&(c=d,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(n[p-1],n[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(kt(n[p-1].dot(n[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(n[p],r[p])}if(e===!0){let p=Math.acos(kt(r[0].dot(r[t]),-1,1));p/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(n[g],p*g)),o[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class qc extends Ei{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){const i=e,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*d-p*h+this.aX,c=f*h+p*d+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Pu extends qc{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ea(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,h){let f=(o-r)/c-(a-r)/(c+d)+(a-o)/d,p=(a-o)/d-(l-o)/(d+h)+(l-a)/h;f*=d,p*=d,n(o,a,f,p)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+i*a}}}const Zs=new U,so=new Ea,ro=new Ea,oo=new Ea;class ra extends Ei{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new U){const i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=n[(a-1)%r]:(Zs.subVectors(n[0],n[1]).add(n[0]),c=Zs);const h=n[a%r],f=n[(a+1)%r];if(this.closed||a+2<r?d=n[(a+2)%r]:(Zs.subVectors(n[r-1],n[r-2]).add(n[r-1]),d=Zs),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(d),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),so.initNonuniformCatmullRom(c.x,h.x,f.x,d.x,g,v,m),ro.initNonuniformCatmullRom(c.y,h.y,f.y,d.y,g,v,m),oo.initNonuniformCatmullRom(c.z,h.z,f.z,d.z,g,v,m)}else this.curveType==="catmullrom"&&(so.initCatmullRom(c.x,h.x,f.x,d.x,this.tension),ro.initCatmullRom(c.y,h.y,f.y,d.y,this.tension),oo.initCatmullRom(c.z,h.z,f.z,d.z,this.tension));return i.set(so.calc(l),ro.calc(l),oo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new U().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function _l(s,t,e,i,n){const r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function Du(s,t){const e=1-s;return e*e*t}function Lu(s,t){return 2*(1-s)*s*t}function Iu(s,t){return s*s*t}function ps(s,t,e,i){return Du(s,t)+Lu(s,e)+Iu(s,i)}function Uu(s,t){const e=1-s;return e*e*e*t}function Nu(s,t){const e=1-s;return 3*e*e*s*t}function Fu(s,t){return 3*(1-s)*s*s*t}function ku(s,t){return s*s*s*t}function ms(s,t,e,i,n){return Uu(s,t)+Nu(s,e)+Fu(s,i)+ku(s,n)}class Ou extends Ei{constructor(t=new dt,e=new dt,i=new dt,n=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new dt){const i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ms(t,n.x,r.x,o.x,a.x),ms(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bu extends Ei{constructor(t=new U,e=new U,i=new U,n=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new U){const i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ms(t,n.x,r.x,o.x,a.x),ms(t,n.y,r.y,o.y,a.y),ms(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zu extends Ei{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zc extends Ei{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hu extends Ei{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){const i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(ps(t,n.x,r.x,o.x),ps(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kc extends Ei{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){const i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(ps(t,n.x,r.x,o.x),ps(t,n.y,r.y,o.y),ps(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gu extends Ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){const i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],d=n[o>n.length-2?n.length-1:o+1],h=n[o>n.length-3?n.length-1:o+2];return i.set(_l(a,l.x,c.x,d.x,h.x),_l(a,l.y,c.y,d.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new dt().fromArray(n))}return this}}var Wu=Object.freeze({__proto__:null,ArcCurve:Pu,CatmullRomCurve3:ra,CubicBezierCurve:Ou,CubicBezierCurve3:Bu,EllipseCurve:qc,LineCurve:zu,LineCurve3:Zc,QuadraticBezierCurve:Hu,QuadraticBezierCurve3:Kc,SplineCurve:Gu});class sn extends Se{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const d=[],h=[],f=[],p=[];let g=0;const v=[],m=i/2;let u=0;S(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new pe(h,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(p,2));function S(){const M=new U,P=new U;let R=0;const A=(e-t)/i;for(let E=0;E<=r;E++){const _=[],y=E/r,w=y*(e-t)+t;for(let L=0;L<=n;L++){const D=L/n,O=D*l+a,V=Math.sin(O),H=Math.cos(O);P.x=w*V,P.y=-y*i+m,P.z=w*H,h.push(P.x,P.y,P.z),M.set(V,A,H).normalize(),f.push(M.x,M.y,M.z),p.push(D,1-y),_.push(g++)}v.push(_)}for(let E=0;E<n;E++)for(let _=0;_<r;_++){const y=v[_][E],w=v[_+1][E],L=v[_+1][E+1],D=v[_][E+1];(t>0||_!==0)&&(d.push(y,w,D),R+=3),(e>0||_!==r-1)&&(d.push(w,L,D),R+=3)}c.addGroup(u,R,0),u+=R}function T(M){const P=g,R=new dt,A=new U;let E=0;const _=M===!0?t:e,y=M===!0?1:-1;for(let L=1;L<=n;L++)h.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;const w=g;for(let L=0;L<=n;L++){const O=L/n*l+a,V=Math.cos(O),H=Math.sin(O);A.x=_*H,A.y=m*y,A.z=_*V,h.push(A.x,A.y,A.z),f.push(0,y,0),R.x=V*.5+.5,R.y=H*.5*y+.5,p.push(R.x,R.y),g++}for(let L=0;L<n;L++){const D=P+L,O=w+L;M===!0?d.push(O,O+1,D):d.push(O+1,O,D),E+=3}c.addGroup(u,E,M===!0?1:2),u+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class an extends Se{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,d=l+1,h=t/a,f=e/l,p=[],g=[],v=[],m=[];for(let u=0;u<d;u++){const S=u*f-o;for(let T=0;T<c;T++){const M=T*h-r;g.push(M,-S,0),v.push(0,0,1),m.push(T/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let S=0;S<a;S++){const T=S+c*u,M=S+c*(u+1),P=S+1+c*(u+1),R=S+1+c*u;p.push(T,M,R),p.push(M,P,R)}this.setIndex(p),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(v,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.width,t.height,t.widthSegments,t.heightSegments)}}class Sr extends Se{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const a=[],l=[],c=[],d=[];let h=t;const f=(e-t)/n,p=new U,g=new dt;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const u=r+m/i*o;p.x=h*Math.cos(u),p.y=h*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,d.push(g.x,g.y)}h+=f}for(let v=0;v<n;v++){const m=v*(i+1);for(let u=0;u<i;u++){const S=u+m,T=S,M=S+i+1,P=S+i+2,R=S+1;a.push(T,M,R),a.push(M,P,R)}}this.setIndex(a),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ki extends Se{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const d=[],h=new U,f=new U,p=[],g=[],v=[],m=[];for(let u=0;u<=i;u++){const S=[],T=u/i;let M=0;u===0&&o===0?M=.5/e:u===i&&l===Math.PI&&(M=-.5/e);for(let P=0;P<=e;P++){const R=P/e;h.x=-t*Math.cos(n+R*r)*Math.sin(o+T*a),h.y=t*Math.cos(o+T*a),h.z=t*Math.sin(n+R*r)*Math.sin(o+T*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),m.push(R+M,1-T),S.push(c++)}d.push(S)}for(let u=0;u<i;u++)for(let S=0;S<e;S++){const T=d[u][S+1],M=d[u][S],P=d[u+1][S],R=d[u+1][S+1];(u!==0||o>0)&&p.push(T,M,R),(u!==i-1||l<Math.PI)&&p.push(M,P,R)}this.setIndex(p),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(v,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ki(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class gs extends Se{constructor(t=new Kc(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,l=new U,c=new dt;let d=new U;const h=[],f=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new pe(h,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(p,2));function v(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),S(),u()}function m(T){d=t.getPointAt(T/e,d);const M=o.normals[T],P=o.binormals[T];for(let R=0;R<=n;R++){const A=R/n*Math.PI*2,E=Math.sin(A),_=-Math.cos(A);l.x=_*M.x+E*P.x,l.y=_*M.y+E*P.y,l.z=_*M.z+E*P.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=d.x+i*l.x,a.y=d.y+i*l.y,a.z=d.z+i*l.z,h.push(a.x,a.y,a.z)}}function u(){for(let T=1;T<=e;T++)for(let M=1;M<=n;M++){const P=(n+1)*(T-1)+(M-1),R=(n+1)*T+(M-1),A=(n+1)*T+M,E=(n+1)*(T-1)+M;g.push(P,R,E),g.push(R,A,E)}}function S(){for(let T=0;T<=e;T++)for(let M=0;M<=n;M++)c.x=T/e,c.y=M/n,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new gs(new Wu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ue extends un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ic,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Vu extends un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xu extends un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class jc extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $u extends jc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ao=new se,yl=new U,Ml=new U;class Yu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ba,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;yl.setFromMatrixPosition(t.matrixWorld),e.position.copy(yl),Ml.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ml),e.updateMatrixWorld(),ao.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ao),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ao)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Jc extends Wc{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class qu extends Yu{constructor(){super(new Jc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xl extends jc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new qu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Zu extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}const Sl=new se;class Ku{constructor(t,e,i=0,n=1/0){this.ray=new Rr(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Ta,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Sl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sl),this}intersectObject(t,e=!0,i=[]){return oa(t,this,i,e),i.sort(Tl),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)oa(t[n],this,i,e);return i.sort(Tl),i}}function Tl(s,t){return s.distance-t.distance}function oa(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)oa(r[o],t,e,!0)}}class bl{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=kt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(kt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class ju extends dn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function El(s,t,e,i){const n=Ju(i);switch(e){case wc:return s*t;case Rc:return s*t;case Cc:return s*t*2;case Pc:return s*t/n.components*n.byteLength;case ya:return s*t/n.components*n.byteLength;case Dc:return s*t*2/n.components*n.byteLength;case Ma:return s*t*2/n.components*n.byteLength;case Ac:return s*t*3/n.components*n.byteLength;case si:return s*t*4/n.components*n.byteLength;case xa:return s*t*4/n.components*n.byteLength;case rr:case or:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ar:case lr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Lo:case Uo:return Math.max(s,16)*Math.max(t,8)/4;case Do:case Io:return Math.max(s,8)*Math.max(t,8)/2;case No:case Fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case $o:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case jo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case cr:case Jo:case Qo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Lc:case ta:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ea:case ia:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ju(s){switch(s){case bi:case Tc:return{byteLength:1,components:1};case _s:case bc:case Ms:return{byteLength:2,components:1};case va:case _a:return{byteLength:2,components:4};case ln:case ga:case Mi:return{byteLength:4,components:1};case Ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ma}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ma);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qc(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Qu(s){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const v=h[p];s.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ef=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,af=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ff=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,pf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,mf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ef=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,wf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Df="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,If=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$f=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Yf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Qf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,np=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Op=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,em=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,am=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,mm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_m=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ym=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Sm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Em=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Am=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Lm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Im=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ft={alphahash_fragment:tf,alphahash_pars_fragment:ef,alphamap_fragment:nf,alphamap_pars_fragment:sf,alphatest_fragment:rf,alphatest_pars_fragment:of,aomap_fragment:af,aomap_pars_fragment:lf,batching_pars_vertex:cf,batching_vertex:hf,begin_vertex:df,beginnormal_vertex:uf,bsdfs:ff,iridescence_fragment:pf,bumpmap_pars_fragment:mf,clipping_planes_fragment:gf,clipping_planes_pars_fragment:vf,clipping_planes_pars_vertex:_f,clipping_planes_vertex:yf,color_fragment:Mf,color_pars_fragment:xf,color_pars_vertex:Sf,color_vertex:Tf,common:bf,cube_uv_reflection_fragment:Ef,defaultnormal_vertex:wf,displacementmap_pars_vertex:Af,displacementmap_vertex:Rf,emissivemap_fragment:Cf,emissivemap_pars_fragment:Pf,colorspace_fragment:Df,colorspace_pars_fragment:Lf,envmap_fragment:If,envmap_common_pars_fragment:Uf,envmap_pars_fragment:Nf,envmap_pars_vertex:Ff,envmap_physical_pars_fragment:Yf,envmap_vertex:kf,fog_vertex:Of,fog_pars_vertex:Bf,fog_fragment:zf,fog_pars_fragment:Hf,gradientmap_pars_fragment:Gf,lightmap_pars_fragment:Wf,lights_lambert_fragment:Vf,lights_lambert_pars_fragment:Xf,lights_pars_begin:$f,lights_toon_fragment:qf,lights_toon_pars_fragment:Zf,lights_phong_fragment:Kf,lights_phong_pars_fragment:jf,lights_physical_fragment:Jf,lights_physical_pars_fragment:Qf,lights_fragment_begin:tp,lights_fragment_maps:ep,lights_fragment_end:ip,logdepthbuf_fragment:np,logdepthbuf_pars_fragment:sp,logdepthbuf_pars_vertex:rp,logdepthbuf_vertex:op,map_fragment:ap,map_pars_fragment:lp,map_particle_fragment:cp,map_particle_pars_fragment:hp,metalnessmap_fragment:dp,metalnessmap_pars_fragment:up,morphinstance_vertex:fp,morphcolor_vertex:pp,morphnormal_vertex:mp,morphtarget_pars_vertex:gp,morphtarget_vertex:vp,normal_fragment_begin:_p,normal_fragment_maps:yp,normal_pars_fragment:Mp,normal_pars_vertex:xp,normal_vertex:Sp,normalmap_pars_fragment:Tp,clearcoat_normal_fragment_begin:bp,clearcoat_normal_fragment_maps:Ep,clearcoat_pars_fragment:wp,iridescence_pars_fragment:Ap,opaque_fragment:Rp,packing:Cp,premultiplied_alpha_fragment:Pp,project_vertex:Dp,dithering_fragment:Lp,dithering_pars_fragment:Ip,roughnessmap_fragment:Up,roughnessmap_pars_fragment:Np,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:kp,shadowmap_vertex:Op,shadowmask_pars_fragment:Bp,skinbase_vertex:zp,skinning_pars_vertex:Hp,skinning_vertex:Gp,skinnormal_vertex:Wp,specularmap_fragment:Vp,specularmap_pars_fragment:Xp,tonemapping_fragment:$p,tonemapping_pars_fragment:Yp,transmission_fragment:qp,transmission_pars_fragment:Zp,uv_pars_fragment:Kp,uv_pars_vertex:jp,uv_vertex:Jp,worldpos_vertex:Qp,background_vert:tm,background_frag:em,backgroundCube_vert:im,backgroundCube_frag:nm,cube_vert:sm,cube_frag:rm,depth_vert:om,depth_frag:am,distanceRGBA_vert:lm,distanceRGBA_frag:cm,equirect_vert:hm,equirect_frag:dm,linedashed_vert:um,linedashed_frag:fm,meshbasic_vert:pm,meshbasic_frag:mm,meshlambert_vert:gm,meshlambert_frag:vm,meshmatcap_vert:_m,meshmatcap_frag:ym,meshnormal_vert:Mm,meshnormal_frag:xm,meshphong_vert:Sm,meshphong_frag:Tm,meshphysical_vert:bm,meshphysical_frag:Em,meshtoon_vert:wm,meshtoon_frag:Am,points_vert:Rm,points_frag:Cm,shadow_vert:Pm,shadow_frag:Dm,sprite_vert:Lm,sprite_frag:Im},ot={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},ai={basic:{uniforms:Ce([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Ce([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Ce([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Ce([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Ce([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Ce([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Ce([ot.points,ot.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Ce([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Ce([ot.common,ot.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Ce([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Ce([ot.sprite,ot.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:Ce([ot.common,ot.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:Ce([ot.lights,ot.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};ai.physical={uniforms:Ce([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};const Ks={r:0,b:0,g:0},Ji=new di,Um=new se;function Nm(s,t,e,i,n,r,o){const a=new Ot(0);let l=r===!0?0:1,c,d,h=null,f=0,p=null;function g(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?e:t).get(M)),M}function v(T){let M=!1;const P=g(T);P===null?u(a,l):P&&P.isColor&&(u(P,1),M=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(T,M){const P=g(M);P&&(P.isCubeTexture||P.mapping===wr)?(d===void 0&&(d=new $t(new Ss(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:Zn(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(R,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),Ji.copy(M.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),d.material.uniforms.envMap.value=P,d.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Um.makeRotationFromEuler(Ji)),d.material.toneMapped=qt.getTransfer(P.colorSpace)!==ee,(h!==P||f!==P.version||p!==s.toneMapping)&&(d.material.needsUpdate=!0,h=P,f=P.version,p=s.toneMapping),d.layers.enableAll(),T.unshift(d,d.geometry,d.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new $t(new an(2,2),new Xi({name:"BackgroundMaterial",uniforms:Zn(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=qt.getTransfer(P.colorSpace)!==ee,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(h!==P||f!==P.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=P,f=P.version,p=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function u(T,M){T.getRGB(Ks,Gc(s)),i.buffers.color.setClear(Ks.r,Ks.g,Ks.b,M,o)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),l=M,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,u(a,l)},render:v,addToRenderList:m,dispose:S}}function Fm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null);let r=n,o=!1;function a(y,w,L,D,O){let V=!1;const H=h(D,L,w);r!==H&&(r=H,c(r.object)),V=p(y,D,L,O),V&&g(y,D,L,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,M(y,w,L,D),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function d(y){return s.deleteVertexArray(y)}function h(y,w,L){const D=L.wireframe===!0;let O=i[y.id];O===void 0&&(O={},i[y.id]=O);let V=O[w.id];V===void 0&&(V={},O[w.id]=V);let H=V[D];return H===void 0&&(H=f(l()),V[D]=H),H}function f(y){const w=[],L=[],D=[];for(let O=0;O<e;O++)w[O]=0,L[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:D,object:y,attributes:{},index:null}}function p(y,w,L,D){const O=r.attributes,V=w.attributes;let H=0;const X=L.getAttributes();for(const B in X)if(X[B].location>=0){const nt=O[B];let ft=V[B];if(ft===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(ft=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(ft=y.instanceColor)),nt===void 0||nt.attribute!==ft||ft&&nt.data!==ft.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function g(y,w,L,D){const O={},V=w.attributes;let H=0;const X=L.getAttributes();for(const B in X)if(X[B].location>=0){let nt=V[B];nt===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor));const ft={};ft.attribute=nt,nt&&nt.data&&(ft.data=nt.data),O[B]=ft,H++}r.attributes=O,r.attributesNum=H,r.index=D}function v(){const y=r.newAttributes;for(let w=0,L=y.length;w<L;w++)y[w]=0}function m(y){u(y,0)}function u(y,w){const L=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;L[y]=1,D[y]===0&&(s.enableVertexAttribArray(y),D[y]=1),O[y]!==w&&(s.vertexAttribDivisor(y,w),O[y]=w)}function S(){const y=r.newAttributes,w=r.enabledAttributes;for(let L=0,D=w.length;L<D;L++)w[L]!==y[L]&&(s.disableVertexAttribArray(L),w[L]=0)}function T(y,w,L,D,O,V,H){H===!0?s.vertexAttribIPointer(y,w,L,O,V):s.vertexAttribPointer(y,w,L,D,O,V)}function M(y,w,L,D){v();const O=D.attributes,V=L.getAttributes(),H=w.defaultAttributeValues;for(const X in V){const B=V[X];if(B.location>=0){let J=O[X];if(J===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){const nt=J.normalized,ft=J.itemSize,xt=t.get(J);if(xt===void 0)continue;const At=xt.buffer,Y=xt.type,tt=xt.bytesPerElement,st=Y===s.INT||Y===s.UNSIGNED_INT||J.gpuType===ga;if(J.isInterleavedBufferAttribute){const rt=J.data,bt=rt.stride,wt=J.offset;if(rt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<B.locationSize;Lt++)u(B.location+Lt,rt.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Lt=0;Lt<B.locationSize;Lt++)m(B.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,At);for(let Lt=0;Lt<B.locationSize;Lt++)T(B.location+Lt,ft/B.locationSize,Y,nt,bt*tt,(wt+ft/B.locationSize*Lt)*tt,st)}else{if(J.isInstancedBufferAttribute){for(let rt=0;rt<B.locationSize;rt++)u(B.location+rt,J.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let rt=0;rt<B.locationSize;rt++)m(B.location+rt);s.bindBuffer(s.ARRAY_BUFFER,At);for(let rt=0;rt<B.locationSize;rt++)T(B.location+rt,ft/B.locationSize,Y,nt,ft*tt,ft/B.locationSize*rt*tt,st)}}else if(H!==void 0){const nt=H[X];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(B.location,nt);break;case 3:s.vertexAttrib3fv(B.location,nt);break;case 4:s.vertexAttrib4fv(B.location,nt);break;default:s.vertexAttrib1fv(B.location,nt)}}}}S()}function P(){E();for(const y in i){const w=i[y];for(const L in w){const D=w[L];for(const O in D)d(D[O].object),delete D[O];delete w[L]}delete i[y]}}function R(y){if(i[y.id]===void 0)return;const w=i[y.id];for(const L in w){const D=w[L];for(const O in D)d(D[O].object),delete D[O];delete w[L]}delete i[y.id]}function A(y){for(const w in i){const L=i[w];if(L[y.id]===void 0)continue;const D=L[y.id];for(const O in D)d(D[O].object),delete D[O];delete L[y.id]}}function E(){_(),o=!0,r!==n&&(r=n,c(r.object))}function _(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:E,resetDefaultState:_,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function km(s,t,e){let i;function n(c){i=c}function r(c,d){s.drawArrays(i,c,d),e.update(d,i,1)}function o(c,d,h){h!==0&&(s.drawArraysInstanced(i,c,d,h),e.update(d,i,h))}function a(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];e.update(p,i,1)}function l(c,d,h,f){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],d[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,d,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=d[v]*f[v];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Om(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(A){return!(A!==si&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const E=A===Ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==bi&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Mi&&!E)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),u=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,R=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:M,vertexTextures:P,maxSamples:R}}function Bm(s){const t=this;let e=null,i=0,n=!1,r=!1;const o=new Fi,a=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||n;return n=f,i=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=d(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,u=s.get(h);if(!n||g===null||g.length===0||r&&!m)r?d(null):c();else{const S=r?0:i,T=S*4;let M=u.clippingState||null;l.value=M,M=d(g,f,T,p);for(let P=0;P!==T;++P)M[P]=e[P];u.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,f,p,g){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const u=p+v*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<u)&&(m=new Float32Array(u));for(let T=0,M=p;T!==v;++T,M+=4)o.copy(h[T]).applyMatrix4(S,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function zm(s){let t=new WeakMap;function e(o,a){return a===Ao?o.mapping=Vn:a===Ro&&(o.mapping=Xn),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ao||a===Ro)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Eu(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){const a=o.target;a.removeEventListener("dispose",n);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Nn=4,wl=[.125,.215,.35,.446,.526,.582],rn=20,lo=new Jc,Al=new Ot;let co=null,ho=0,uo=0,fo=!1;const tn=(1+Math.sqrt(5))/2,Dn=1/tn,Rl=[new U(-tn,Dn,0),new U(tn,Dn,0),new U(-Dn,0,tn),new U(Dn,0,tn),new U(0,tn,-Dn),new U(0,tn,Dn),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Cl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){co=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ll(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(co,ho,uo),this._renderer.xr.enabled=fo,t.scissorTest=!1,js(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vn||t.mapping===Xn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),co=this._renderer.getRenderTarget(),ho=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:Ms,format:si,colorSpace:qn,depthBuffer:!1},n=Pl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pl(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hm(r)),this._blurMaterial=Gm(r,t,e)}return n}_compileMaterial(t){const e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,lo)}_sceneToCubeUV(t,e,i,n){const a=new qe(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Al),d.toneMapping=Wi,d.autoClear=!1;const p=new Ni({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new $t(new Ss,p);let v=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(Al),v=!0);for(let u=0;u<6;u++){const S=u%3;S===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):S===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));const T=this._cubeSize;js(n,S*T,u>2?T:0,T,T),d.setRenderTarget(n),v&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=h,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===Vn||t.mapping===Xn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ll()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dl());const r=n?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;js(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,lo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rl[(n-r-1)%Rl.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new $t(this._lodPlanes[n],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*rn-1),v=r/g,m=isFinite(r)?1+Math.floor(d*v):rn;m>rn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rn}`);const u=[];let S=0;for(let A=0;A<rn;++A){const E=A/v,_=Math.exp(-E*E/2);u.push(_),A===0?S+=_:A<m&&(S+=2*_)}for(let A=0;A<u.length;A++)u[A]=u[A]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:T}=this;f.dTheta.value=g,f.mipInt.value=T-i;const M=this._sizeLods[n],P=3*M*(n>T-Nn?n-T+Nn:0),R=4*(this._cubeSize-M);js(e,P,R,3*M,2*M),l.setRenderTarget(e),l.render(h,lo)}}function Hm(s){const t=[],e=[],i=[];let n=s;const r=s-Nn+1+wl.length;for(let o=0;o<r;o++){const a=Math.pow(2,n);e.push(a);let l=1/a;o>s-Nn?l=wl[o-s+Nn-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,v=3,m=2,u=1,S=new Float32Array(v*g*p),T=new Float32Array(m*g*p),M=new Float32Array(u*g*p);for(let R=0;R<p;R++){const A=R%3*2/3-1,E=R>2?0:-1,_=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];S.set(_,v*g*R),T.set(f,m*g*R);const y=[R,R,R,R,R,R];M.set(y,u*g*R)}const P=new Se;P.setAttribute("position",new je(S,v)),P.setAttribute("uv",new je(T,m)),P.setAttribute("faceIndex",new je(M,u)),t.push(P),n>Nn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Pl(s,t,e){const i=new cn(s,t,e);return i.texture.mapping=wr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function js(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Gm(s,t,e){const i=new Float32Array(rn),n=new U(0,1,0);return new Xi({name:"SphericalGaussianBlur",defines:{n:rn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:wa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Dl(){return new Xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Ll(){return new Xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function wa(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Wm(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ao||l===Ro,d=l===Vn||l===Xn;if(c||d){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Cl(s)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&n(p)?(e===null&&(e=new Cl(s)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function n(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Vm(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Un("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Xm(s,t,e,i){const n={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete n[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return n[f.id]===!0||(f.addEventListener("dispose",o),n[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const p in f)t.update(f[p],s.ARRAY_BUFFER)}function c(h){const f=[],p=h.index,g=h.attributes.position;let v=0;if(p!==null){const S=p.array;v=p.version;for(let T=0,M=S.length;T<M;T+=3){const P=S[T+0],R=S[T+1],A=S[T+2];f.push(P,R,R,A,A,P)}}else if(g!==void 0){const S=g.array;v=g.version;for(let T=0,M=S.length/3-1;T<M;T+=3){const P=T+0,R=T+1,A=T+2;f.push(P,R,R,A,A,P)}}else return;const m=new(Fc(f)?Hc:zc)(f,1);m.version=v;const u=r.get(h);u&&t.remove(u),r.set(h,m)}function d(h){const f=r.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function $m(s,t,e){let i;function n(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){s.drawElements(i,p,r,f*o),e.update(p,i,1)}function c(f,p,g){g!==0&&(s.drawElementsInstanced(i,p,r,f*o,g),e.update(p,i,g))}function d(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,i,1)}function h(f,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/o,p[u],v[u]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,v,0,g);let u=0;for(let S=0;S<g;S++)u+=p[S]*v[S];e.update(u,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Ym(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function qm(s,t,e){const i=new WeakMap,n=new he;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let y=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",y)};var p=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let P=a.attributes.position.count*M,R=1;P>t.maxTextureSize&&(R=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const A=new Float32Array(P*R*4*h),E=new Oc(A,P,R,h);E.type=Mi,E.needsUpdate=!0;const _=M*4;for(let w=0;w<h;w++){const L=u[w],D=S[w],O=T[w],V=P*R*4*w;for(let H=0;H<L.count;H++){const X=H*_;g===!0&&(n.fromBufferAttribute(L,H),A[V+X+0]=n.x,A[V+X+1]=n.y,A[V+X+2]=n.z,A[V+X+3]=0),v===!0&&(n.fromBufferAttribute(D,H),A[V+X+4]=n.x,A[V+X+5]=n.y,A[V+X+6]=n.z,A[V+X+7]=0),m===!0&&(n.fromBufferAttribute(O,H),A[V+X+8]=n.x,A[V+X+9]=n.y,A[V+X+10]=n.z,A[V+X+11]=O.itemSize===4?n.w:1)}}f={count:h,texture:E,size:new dt(P,R)},i.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Zm(s,t,e,i){let n=new WeakMap;function r(l){const c=i.render.frame,d=l.geometry,h=t.get(l,d);if(n.get(h)!==c&&(t.update(h),n.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;n.get(f)!==c&&(f.update(),n.set(f,c))}return h}function o(){n=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const th=new De,Il=new Yc(1,1),eh=new Oc,ih=new cu,nh=new Vc,Ul=[],Nl=[],Fl=new Float32Array(16),kl=new Float32Array(9),Ol=new Float32Array(4);function Kn(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=Ul[n];if(r===void 0&&(r=new Float32Array(n),Ul[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function ve(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function _e(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Cr(s,t){let e=Nl[t];e===void 0&&(e=new Int32Array(t),Nl[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Km(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function jm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;s.uniform2fv(this.addr,t),_e(e,t)}}function Jm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ve(e,t))return;s.uniform3fv(this.addr,t),_e(e,t)}}function Qm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;s.uniform4fv(this.addr,t),_e(e,t)}}function tg(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ve(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),_e(e,t)}else{if(ve(e,i))return;Ol.set(i),s.uniformMatrix2fv(this.addr,!1,Ol),_e(e,i)}}function eg(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ve(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),_e(e,t)}else{if(ve(e,i))return;kl.set(i),s.uniformMatrix3fv(this.addr,!1,kl),_e(e,i)}}function ig(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(ve(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),_e(e,t)}else{if(ve(e,i))return;Fl.set(i),s.uniformMatrix4fv(this.addr,!1,Fl),_e(e,i)}}function ng(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function sg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;s.uniform2iv(this.addr,t),_e(e,t)}}function rg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;s.uniform3iv(this.addr,t),_e(e,t)}}function og(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;s.uniform4iv(this.addr,t),_e(e,t)}}function ag(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function lg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ve(e,t))return;s.uniform2uiv(this.addr,t),_e(e,t)}}function cg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ve(e,t))return;s.uniform3uiv(this.addr,t),_e(e,t)}}function hg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ve(e,t))return;s.uniform4uiv(this.addr,t),_e(e,t)}}function dg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Il.compareFunction=Uc,r=Il):r=th,e.setTexture2D(t||r,n)}function ug(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||ih,n)}function fg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||nh,n)}function pg(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||eh,n)}function mg(s){switch(s){case 5126:return Km;case 35664:return jm;case 35665:return Jm;case 35666:return Qm;case 35674:return tg;case 35675:return eg;case 35676:return ig;case 5124:case 35670:return ng;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return og;case 5125:return ag;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(s,t){s.uniform1fv(this.addr,t)}function vg(s,t){const e=Kn(t,this.size,2);s.uniform2fv(this.addr,e)}function _g(s,t){const e=Kn(t,this.size,3);s.uniform3fv(this.addr,e)}function yg(s,t){const e=Kn(t,this.size,4);s.uniform4fv(this.addr,e)}function Mg(s,t){const e=Kn(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function xg(s,t){const e=Kn(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Sg(s,t){const e=Kn(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Tg(s,t){s.uniform1iv(this.addr,t)}function bg(s,t){s.uniform2iv(this.addr,t)}function Eg(s,t){s.uniform3iv(this.addr,t)}function wg(s,t){s.uniform4iv(this.addr,t)}function Ag(s,t){s.uniform1uiv(this.addr,t)}function Rg(s,t){s.uniform2uiv(this.addr,t)}function Cg(s,t){s.uniform3uiv(this.addr,t)}function Pg(s,t){s.uniform4uiv(this.addr,t)}function Dg(s,t,e){const i=this.cache,n=t.length,r=Cr(e,n);ve(i,r)||(s.uniform1iv(this.addr,r),_e(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||th,r[o])}function Lg(s,t,e){const i=this.cache,n=t.length,r=Cr(e,n);ve(i,r)||(s.uniform1iv(this.addr,r),_e(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||ih,r[o])}function Ig(s,t,e){const i=this.cache,n=t.length,r=Cr(e,n);ve(i,r)||(s.uniform1iv(this.addr,r),_e(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||nh,r[o])}function Ug(s,t,e){const i=this.cache,n=t.length,r=Cr(e,n);ve(i,r)||(s.uniform1iv(this.addr,r),_e(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||eh,r[o])}function Ng(s){switch(s){case 5126:return gg;case 35664:return vg;case 35665:return _g;case 35666:return yg;case 35674:return Mg;case 35675:return xg;case 35676:return Sg;case 5124:case 35670:return Tg;case 35667:case 35671:return bg;case 35668:case 35672:return Eg;case 35669:case 35673:return wg;case 5125:return Ag;case 36294:return Rg;case 36295:return Cg;case 36296:return Pg;case 35678:case 36198:case 36298:case 36306:case 35682:return Dg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Ug}}class Fg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=mg(e.type)}}class kg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ng(e.type)}}class Og{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,o=n.length;r!==o;++r){const a=n[r];a.setValue(t,e[a.id],i)}}}const po=/(\w+)(\])?(\[|\.)?/g;function Bl(s,t){s.seq.push(t),s.map[t.id]=t}function Bg(s,t,e){const i=s.name,n=i.length;for(po.lastIndex=0;;){const r=po.exec(i),o=po.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Bl(e,c===void 0?new Fg(a,s,t):new kg(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new Og(a),Bl(e,h)),e=h}}}class hr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);Bg(r,o,this)}}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function zl(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const zg=37297;let Hg=0;function Gg(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Hl=new Ut;function Wg(s){qt._getMatrix(Hl,qt.workingColorSpace,s);const t=`mat3( ${Hl.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(s)){case gr:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Gl(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+Gg(s.getShaderSource(t),o)}else return n}function Vg(s,t){const e=Wg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xg(s,t){let e;switch(t){case xd:e="Linear";break;case Sd:e="Reinhard";break;case Td:e="Cineon";break;case xc:e="ACESFilmic";break;case Ed:e="AgX";break;case wd:e="Neutral";break;case bd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Js=new U;function $g(){qt.getLuminanceCoefficients(Js);const s=Js.x.toFixed(4),t=Js.y.toFixed(4),e=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(as).join(`
`)}function qg(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zg(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function as(s){return s!==""}function Wl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function aa(s){return s.replace(Kg,Jg)}const jg=new Map;function Jg(s,t){let e=Ft[t];if(e===void 0){const i=jg.get(t);if(i!==void 0)e=Ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return aa(e)}const Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xl(s){return s.replace(Qg,t0)}function t0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function $l(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function e0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===yc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===td?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===_i&&(t="SHADOWMAP_TYPE_VSM"),t}function i0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Vn:case Xn:t="ENVMAP_TYPE_CUBE";break;case wr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Xn:t="ENVMAP_MODE_REFRACTION";break}return t}function s0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Mc:t="ENVMAP_BLENDING_MULTIPLY";break;case yd:t="ENVMAP_BLENDING_MIX";break;case Md:t="ENVMAP_BLENDING_ADD";break}return t}function r0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function o0(s,t,e,i){const n=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=e0(e),c=i0(e),d=n0(e),h=s0(e),f=r0(e),p=Yg(e),g=qg(r),v=n.createProgram();let m,u,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(as).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(as).join(`
`),u.length>0&&(u+=`
`)):(m=[$l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),u=[$l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?Ft.tonemapping_pars_fragment:"",e.toneMapping!==Wi?Xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,Vg("linearToOutputTexel",e.outputColorSpace),$g(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(as).join(`
`)),o=aa(o),o=Wl(o,e),o=Vl(o,e),a=aa(a),a=Wl(a,e),a=Vl(a,e),o=Xl(o),a=Xl(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Ya?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ya?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const T=S+m+o,M=S+u+a,P=zl(n,n.VERTEX_SHADER,T),R=zl(n,n.FRAGMENT_SHADER,M);n.attachShader(v,P),n.attachShader(v,R),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function A(w){if(s.debug.checkShaderErrors){const L=n.getProgramInfoLog(v).trim(),D=n.getShaderInfoLog(P).trim(),O=n.getShaderInfoLog(R).trim();let V=!0,H=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,P,R);else{const X=Gl(n,P,"vertex"),B=Gl(n,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+X+`
`+B)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||O==="")&&(H=!1);H&&(w.diagnostics={runnable:V,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:O,prefix:u}})}n.deleteShader(P),n.deleteShader(R),E=new hr(n,v),_=Zg(n,v)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=n.getProgramParameter(v,zg)),y},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=R,this}let a0=0;class l0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new c0(t),e.set(t,i)),i}}class c0{constructor(t){this.id=a0++,this.code=t,this.usedTimes=0}}function h0(s,t,e,i,n,r,o){const a=new Ta,l=new l0,c=new Set,d=[],h=n.logarithmicDepthBuffer,f=n.vertexTextures;let p=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,y,w,L,D){const O=L.fog,V=D.geometry,H=_.isMeshStandardMaterial?L.environment:null,X=(_.isMeshStandardMaterial?e:t).get(_.envMap||H),B=X&&X.mapping===wr?X.image.height:null,J=g[_.type];_.precision!==null&&(p=n.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));const nt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ft=nt!==void 0?nt.length:0;let xt=0;V.morphAttributes.position!==void 0&&(xt=1),V.morphAttributes.normal!==void 0&&(xt=2),V.morphAttributes.color!==void 0&&(xt=3);let At,Y,tt,st;if(J){const jt=ai[J];At=jt.vertexShader,Y=jt.fragmentShader}else At=_.vertexShader,Y=_.fragmentShader,l.update(_),tt=l.getVertexShaderID(_),st=l.getFragmentShaderID(_);const rt=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),wt=D.isInstancedMesh===!0,Lt=D.isBatchedMesh===!0,te=!!_.map,Gt=!!_.matcap,de=!!X,I=!!_.aoMap,Ge=!!_.lightMap,Bt=!!_.bumpMap,zt=!!_.normalMap,St=!!_.displacementMap,re=!!_.emissiveMap,Mt=!!_.metalnessMap,C=!!_.roughnessMap,x=_.anisotropy>0,z=_.clearcoat>0,Z=_.dispersion>0,j=_.iridescence>0,q=_.sheen>0,yt=_.transmission>0,ct=x&&!!_.anisotropyMap,mt=z&&!!_.clearcoatMap,Wt=z&&!!_.clearcoatNormalMap,it=z&&!!_.clearcoatRoughnessMap,gt=j&&!!_.iridescenceMap,Rt=j&&!!_.iridescenceThicknessMap,Ct=q&&!!_.sheenColorMap,vt=q&&!!_.sheenRoughnessMap,Ht=!!_.specularMap,Nt=!!_.specularColorMap,ne=!!_.specularIntensityMap,N=yt&&!!_.transmissionMap,at=yt&&!!_.thicknessMap,$=!!_.gradientMap,K=!!_.alphaMap,ut=_.alphaTest>0,ht=!!_.alphaHash,It=!!_.extensions;let le=Wi;_.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(le=s.toneMapping);const Te={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:At,fragmentShader:Y,defines:_.defines,customVertexShaderID:tt,customFragmentShaderID:st,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:Lt,batchingColor:Lt&&D._colorsTexture!==null,instancing:wt,instancingColor:wt&&D.instanceColor!==null,instancingMorph:wt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:qn,alphaToCoverage:!!_.alphaToCoverage,map:te,matcap:Gt,envMap:de,envMapMode:de&&X.mapping,envMapCubeUVHeight:B,aoMap:I,lightMap:Ge,bumpMap:Bt,normalMap:zt,displacementMap:f&&St,emissiveMap:re,normalMapObjectSpace:zt&&_.normalMapType===Pd,normalMapTangentSpace:zt&&_.normalMapType===Ic,metalnessMap:Mt,roughnessMap:C,anisotropy:x,anisotropyMap:ct,clearcoat:z,clearcoatMap:mt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:it,dispersion:Z,iridescence:j,iridescenceMap:gt,iridescenceThicknessMap:Rt,sheen:q,sheenColorMap:Ct,sheenRoughnessMap:vt,specularMap:Ht,specularColorMap:Nt,specularIntensityMap:ne,transmission:yt,transmissionMap:N,thicknessMap:at,gradientMap:$,opaque:_.transparent===!1&&_.blending===Bn&&_.alphaToCoverage===!1,alphaMap:K,alphaTest:ut,alphaHash:ht,combine:_.combine,mapUv:te&&v(_.map.channel),aoMapUv:I&&v(_.aoMap.channel),lightMapUv:Ge&&v(_.lightMap.channel),bumpMapUv:Bt&&v(_.bumpMap.channel),normalMapUv:zt&&v(_.normalMap.channel),displacementMapUv:St&&v(_.displacementMap.channel),emissiveMapUv:re&&v(_.emissiveMap.channel),metalnessMapUv:Mt&&v(_.metalnessMap.channel),roughnessMapUv:C&&v(_.roughnessMap.channel),anisotropyMapUv:ct&&v(_.anisotropyMap.channel),clearcoatMapUv:mt&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:vt&&v(_.sheenRoughnessMap.channel),specularMapUv:Ht&&v(_.specularMap.channel),specularColorMapUv:Nt&&v(_.specularColorMap.channel),specularIntensityMapUv:ne&&v(_.specularIntensityMap.channel),transmissionMapUv:N&&v(_.transmissionMap.channel),thicknessMapUv:at&&v(_.thicknessMap.channel),alphaMapUv:K&&v(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(zt||x),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(te||K),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:bt,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:xt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:te&&_.map.isVideoTexture===!0&&qt.getTransfer(_.map.colorSpace)===ee,decodeVideoTextureEmissive:re&&_.emissiveMap.isVideoTexture===!0&&qt.getTransfer(_.emissiveMap.colorSpace)===ee,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ze,flipSided:_.side===ke,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:It&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&_.extensions.multiDraw===!0||Lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function u(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const w in _.defines)y.push(w),y.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(S(y,_),T(y,_),y.push(s.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function S(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function T(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){const y=g[_.type];let w;if(y){const L=ai[y];w=xu.clone(L.uniforms)}else w=_.uniforms;return w}function P(_,y){let w;for(let L=0,D=d.length;L<D;L++){const O=d[L];if(O.cacheKey===y){w=O,++w.usedTimes;break}}return w===void 0&&(w=new o0(s,y,_,r),d.push(w)),w}function R(_){if(--_.usedTimes===0){const y=d.indexOf(_);d[y]=d[d.length-1],d.pop(),_.destroy()}}function A(_){l.remove(_)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:M,acquireProgram:P,releaseProgram:R,releaseShaderCache:A,programs:d,dispose:E}}function d0(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function u0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Yl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ql(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(h,f,p,g,v,m){let u=s[t];return u===void 0?(u={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},s[t]=u):(u.id=h.id,u.object=h,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=h.renderOrder,u.z=v,u.group=m),t++,u}function a(h,f,p,g,v,m){const u=o(h,f,p,g,v,m);p.transmission>0?i.push(u):p.transparent===!0?n.push(u):e.push(u)}function l(h,f,p,g,v,m){const u=o(h,f,p,g,v,m);p.transmission>0?i.unshift(u):p.transparent===!0?n.unshift(u):e.unshift(u)}function c(h,f){e.length>1&&e.sort(h||u0),i.length>1&&i.sort(f||Yl),n.length>1&&n.sort(f||Yl)}function d(){for(let h=t,f=s.length;h<f;h++){const p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:l,finish:d,sort:c}}function f0(){let s=new WeakMap;function t(i,n){const r=s.get(i);let o;return r===void 0?(o=new ql,s.set(i,[o])):n>=r.length?(o=new ql,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function p0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Ot};break;case"SpotLight":e={position:new U,direction:new U,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function m0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let g0=0;function v0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function _0(s){const t=new p0,e=m0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const n=new U,r=new se,o=new se;function a(c){let d=0,h=0,f=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,g=0,v=0,m=0,u=0,S=0,T=0,M=0,P=0,R=0,A=0;c.sort(v0);for(let _=0,y=c.length;_<y;_++){const w=c[_],L=w.color,D=w.intensity,O=w.distance,V=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=L.r*D,h+=L.g*D,f+=L.b*D;else if(w.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(w.sh.coefficients[H],D);A++}else if(w.isDirectionalLight){const H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const X=w.shadow,B=e.get(w);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,i.directionalShadow[p]=B,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=w.shadow.matrix,S++}i.directional[p]=H,p++}else if(w.isSpotLight){const H=t.get(w);H.position.setFromMatrixPosition(w.matrixWorld),H.color.copy(L).multiplyScalar(D),H.distance=O,H.coneCos=Math.cos(w.angle),H.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),H.decay=w.decay,i.spot[v]=H;const X=w.shadow;if(w.map&&(i.spotLightMap[P]=w.map,P++,X.updateMatrices(w),w.castShadow&&R++),i.spotLightMatrix[v]=X.matrix,w.castShadow){const B=e.get(w);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,i.spotShadow[v]=B,i.spotShadowMap[v]=V,M++}v++}else if(w.isRectAreaLight){const H=t.get(w);H.color.copy(L).multiplyScalar(D),H.halfWidth.set(w.width*.5,0,0),H.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=H,m++}else if(w.isPointLight){const H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),H.distance=w.distance,H.decay=w.decay,w.castShadow){const X=w.shadow,B=e.get(w);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=w.shadow.matrix,T++}i.point[g]=H,g++}else if(w.isHemisphereLight){const H=t.get(w);H.skyColor.copy(w.color).multiplyScalar(D),H.groundColor.copy(w.groundColor).multiplyScalar(D),i.hemi[u]=H,u++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ot.LTC_FLOAT_1,i.rectAreaLTC2=ot.LTC_FLOAT_2):(i.rectAreaLTC1=ot.LTC_HALF_1,i.rectAreaLTC2=ot.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;const E=i.hash;(E.directionalLength!==p||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==u||E.numDirectionalShadows!==S||E.numPointShadows!==T||E.numSpotShadows!==M||E.numSpotMaps!==P||E.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=M+P-R,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,E.directionalLength=p,E.pointLength=g,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=u,E.numDirectionalShadows=S,E.numPointShadows=T,E.numSpotShadows=M,E.numSpotMaps=P,E.numLightProbes=A,i.version=g0++)}function l(c,d){let h=0,f=0,p=0,g=0,v=0;const m=d.matrixWorldInverse;for(let u=0,S=c.length;u<S;u++){const T=c[u];if(T.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(T.matrixWorld),n.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),h++}else if(T.isSpotLight){const M=i.spot[p];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(T.matrixWorld),n.setFromMatrixPosition(T.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(m),p++}else if(T.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(T.width*.5,0,0),M.halfHeight.set(0,T.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(T.matrixWorld),M.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(T.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:i}}function Zl(s){const t=new _0(s),e=[],i=[];function n(d){c.camera=d,e.length=0,i.length=0}function r(d){e.push(d)}function o(d){i.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function y0(s){let t=new WeakMap;function e(n,r=0){const o=t.get(n);let a;return o===void 0?(a=new Zl(s),t.set(n,[a])):r>=o.length?(a=new Zl(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const M0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function S0(s,t,e){let i=new ba;const n=new dt,r=new dt,o=new he,a=new Vu({depthPacking:Cd}),l=new Xu,c={},d=e.maxTextureSize,h={[Vi]:ke,[ke]:Vi,[Ze]:Ze},f=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:M0,fragmentShader:x0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Se;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new $t(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yc;let u=this.type;this.render=function(R,A,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const _=s.getRenderTarget(),y=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Gi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=u!==_i&&this.type===_i,O=u===_i&&this.type!==_i;for(let V=0,H=R.length;V<H;V++){const X=R[V],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);const J=B.getFrameExtents();if(n.multiply(J),r.copy(B.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(r.x=Math.floor(d/J.x),n.x=r.x*J.x,B.mapSize.x=r.x),n.y>d&&(r.y=Math.floor(d/J.y),n.y=r.y*J.y,B.mapSize.y=r.y)),B.map===null||D===!0||O===!0){const ft=this.type!==_i?{minFilter:ri,magFilter:ri}:{};B.map!==null&&B.map.dispose(),B.map=new cn(n.x,n.y,ft),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const nt=B.getViewportCount();for(let ft=0;ft<nt;ft++){const xt=B.getViewport(ft);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),L.viewport(o),B.updateMatrices(X,ft),i=B.getFrustum(),M(A,E,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===_i&&S(B,E),B.needsUpdate=!1}u=this.type,m.needsUpdate=!1,s.setRenderTarget(_,y,w)};function S(R,A){const E=t.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new cn(n.x,n.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(A,null,E,f,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(A,null,E,p,v,null)}function T(R,A,E,_){let y=null;const w=E.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)y=w;else if(y=E.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const L=y.uuid,D=A.uuid;let O=c[L];O===void 0&&(O={},c[L]=O);let V=O[D];V===void 0&&(V=y.clone(),O[D]=V,A.addEventListener("dispose",P)),y=V}if(y.visible=A.visible,y.wireframe=A.wireframe,_===_i?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const L=s.properties.get(y);L.light=E}return y}function M(R,A,E,_,y){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===_i)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,R.matrixWorld);const D=t.update(R),O=R.material;if(Array.isArray(O)){const V=D.groups;for(let H=0,X=V.length;H<X;H++){const B=V[H],J=O[B.materialIndex];if(J&&J.visible){const nt=T(R,J,_,y);R.onBeforeShadow(s,R,A,E,D,nt,B),s.renderBufferDirect(E,null,D,nt,R,B),R.onAfterShadow(s,R,A,E,D,nt,B)}}}else if(O.visible){const V=T(R,O,_,y);R.onBeforeShadow(s,R,A,E,D,V,null),s.renderBufferDirect(E,null,D,V,R,null),R.onAfterShadow(s,R,A,E,D,V,null)}}const L=R.children;for(let D=0,O=L.length;D<O;D++)M(L[D],A,E,_,y)}function P(R){R.target.removeEventListener("dispose",P);for(const E in c){const _=c[E],y=R.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}const T0={[Mo]:xo,[So]:Eo,[To]:wo,[Wn]:bo,[xo]:Mo,[Eo]:So,[wo]:To,[bo]:Wn};function b0(s,t){function e(){let N=!1;const at=new he;let $=null;const K=new he(0,0,0,0);return{setMask:function(ut){$!==ut&&!N&&(s.colorMask(ut,ut,ut,ut),$=ut)},setLocked:function(ut){N=ut},setClear:function(ut,ht,It,le,Te){Te===!0&&(ut*=le,ht*=le,It*=le),at.set(ut,ht,It,le),K.equals(at)===!1&&(s.clearColor(ut,ht,It,le),K.copy(at))},reset:function(){N=!1,$=null,K.set(-1,0,0,0)}}}function i(){let N=!1,at=!1,$=null,K=null,ut=null;return{setReversed:function(ht){if(at!==ht){const It=t.get("EXT_clip_control");at?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const le=ut;ut=null,this.setClear(le)}at=ht},getReversed:function(){return at},setTest:function(ht){ht?rt(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(ht){$!==ht&&!N&&(s.depthMask(ht),$=ht)},setFunc:function(ht){if(at&&(ht=T0[ht]),K!==ht){switch(ht){case Mo:s.depthFunc(s.NEVER);break;case xo:s.depthFunc(s.ALWAYS);break;case So:s.depthFunc(s.LESS);break;case Wn:s.depthFunc(s.LEQUAL);break;case To:s.depthFunc(s.EQUAL);break;case bo:s.depthFunc(s.GEQUAL);break;case Eo:s.depthFunc(s.GREATER);break;case wo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ht}},setLocked:function(ht){N=ht},setClear:function(ht){ut!==ht&&(at&&(ht=1-ht),s.clearDepth(ht),ut=ht)},reset:function(){N=!1,$=null,K=null,ut=null,at=!1}}}function n(){let N=!1,at=null,$=null,K=null,ut=null,ht=null,It=null,le=null,Te=null;return{setTest:function(jt){N||(jt?rt(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(jt){at!==jt&&!N&&(s.stencilMask(jt),at=jt)},setFunc:function(jt,Je,ui){($!==jt||K!==Je||ut!==ui)&&(s.stencilFunc(jt,Je,ui),$=jt,K=Je,ut=ui)},setOp:function(jt,Je,ui){(ht!==jt||It!==Je||le!==ui)&&(s.stencilOp(jt,Je,ui),ht=jt,It=Je,le=ui)},setLocked:function(jt){N=jt},setClear:function(jt){Te!==jt&&(s.clearStencil(jt),Te=jt)},reset:function(){N=!1,at=null,$=null,K=null,ut=null,ht=null,It=null,le=null,Te=null}}}const r=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap;let d={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,S=null,T=null,M=null,P=null,R=null,A=new Ot(0,0,0),E=0,_=!1,y=null,w=null,L=null,D=null,O=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,X=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=X>=2);let J=null,nt={};const ft=s.getParameter(s.SCISSOR_BOX),xt=s.getParameter(s.VIEWPORT),At=new he().fromArray(ft),Y=new he().fromArray(xt);function tt(N,at,$,K){const ut=new Uint8Array(4),ht=s.createTexture();s.bindTexture(N,ht),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<$;It++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(at+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return ht}const st={};st[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),st[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),st[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(s.DEPTH_TEST),o.setFunc(Wn),Bt(!1),zt(Ga),rt(s.CULL_FACE),I(Gi);function rt(N){d[N]!==!0&&(s.enable(N),d[N]=!0)}function bt(N){d[N]!==!1&&(s.disable(N),d[N]=!1)}function wt(N,at){return h[N]!==at?(s.bindFramebuffer(N,at),h[N]=at,N===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=at),N===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=at),!0):!1}function Lt(N,at){let $=p,K=!1;if(N){$=f.get(at),$===void 0&&($=[],f.set(at,$));const ut=N.textures;if($.length!==ut.length||$[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,It=ut.length;ht<It;ht++)$[ht]=s.COLOR_ATTACHMENT0+ht;$.length=ut.length,K=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,K=!0);K&&s.drawBuffers($)}function te(N){return g!==N?(s.useProgram(N),g=N,!0):!1}const Gt={[nn]:s.FUNC_ADD,[id]:s.FUNC_SUBTRACT,[nd]:s.FUNC_REVERSE_SUBTRACT};Gt[sd]=s.MIN,Gt[rd]=s.MAX;const de={[od]:s.ZERO,[ad]:s.ONE,[ld]:s.SRC_COLOR,[_o]:s.SRC_ALPHA,[pd]:s.SRC_ALPHA_SATURATE,[ud]:s.DST_COLOR,[hd]:s.DST_ALPHA,[cd]:s.ONE_MINUS_SRC_COLOR,[yo]:s.ONE_MINUS_SRC_ALPHA,[fd]:s.ONE_MINUS_DST_COLOR,[dd]:s.ONE_MINUS_DST_ALPHA,[md]:s.CONSTANT_COLOR,[gd]:s.ONE_MINUS_CONSTANT_COLOR,[vd]:s.CONSTANT_ALPHA,[_d]:s.ONE_MINUS_CONSTANT_ALPHA};function I(N,at,$,K,ut,ht,It,le,Te,jt){if(N===Gi){v===!0&&(bt(s.BLEND),v=!1);return}if(v===!1&&(rt(s.BLEND),v=!0),N!==ed){if(N!==m||jt!==_){if((u!==nn||M!==nn)&&(s.blendEquation(s.FUNC_ADD),u=nn,M=nn),jt)switch(N){case Bn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wa:s.blendFunc(s.ONE,s.ONE);break;case Va:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Xa:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Bn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wa:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Va:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Xa:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,T=null,P=null,R=null,A.set(0,0,0),E=0,m=N,_=jt}return}ut=ut||at,ht=ht||$,It=It||K,(at!==u||ut!==M)&&(s.blendEquationSeparate(Gt[at],Gt[ut]),u=at,M=ut),($!==S||K!==T||ht!==P||It!==R)&&(s.blendFuncSeparate(de[$],de[K],de[ht],de[It]),S=$,T=K,P=ht,R=It),(le.equals(A)===!1||Te!==E)&&(s.blendColor(le.r,le.g,le.b,Te),A.copy(le),E=Te),m=N,_=!1}function Ge(N,at){N.side===Ze?bt(s.CULL_FACE):rt(s.CULL_FACE);let $=N.side===ke;at&&($=!$),Bt($),N.blending===Bn&&N.transparent===!1?I(Gi):I(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const K=N.stencilWrite;a.setTest(K),K&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(N){y!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),y=N)}function zt(N){N!==Jh?(rt(s.CULL_FACE),N!==w&&(N===Ga?s.cullFace(s.BACK):N===Qh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),w=N}function St(N){N!==L&&(H&&s.lineWidth(N),L=N)}function re(N,at,$){N?(rt(s.POLYGON_OFFSET_FILL),(D!==at||O!==$)&&(s.polygonOffset(at,$),D=at,O=$)):bt(s.POLYGON_OFFSET_FILL)}function Mt(N){N?rt(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function C(N){N===void 0&&(N=s.TEXTURE0+V-1),J!==N&&(s.activeTexture(N),J=N)}function x(N,at,$){$===void 0&&(J===null?$=s.TEXTURE0+V-1:$=J);let K=nt[$];K===void 0&&(K={type:void 0,texture:void 0},nt[$]=K),(K.type!==N||K.texture!==at)&&(J!==$&&(s.activeTexture($),J=$),s.bindTexture(N,at||st[N]),K.type=N,K.texture=at)}function z(){const N=nt[J];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function gt(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(N){At.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),At.copy(N))}function vt(N){Y.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Y.copy(N))}function Ht(N,at){let $=c.get(at);$===void 0&&($=new WeakMap,c.set(at,$));let K=$.get(N);K===void 0&&(K=s.getUniformBlockIndex(at,N.name),$.set(N,K))}function Nt(N,at){const K=c.get(at).get(N);l.get(at)!==K&&(s.uniformBlockBinding(at,K,N.__bindingPointIndex),l.set(at,K))}function ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},J=null,nt={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,S=null,T=null,M=null,P=null,R=null,A=new Ot(0,0,0),E=0,_=!1,y=null,w=null,L=null,D=null,O=null,At.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:bt,bindFramebuffer:wt,drawBuffers:Lt,useProgram:te,setBlending:I,setMaterial:Ge,setFlipSided:Bt,setCullFace:zt,setLineWidth:St,setPolygonOffset:re,setScissorTest:Mt,activeTexture:C,bindTexture:x,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:j,texImage2D:gt,texImage3D:Rt,updateUBOMapping:Ht,uniformBlockBinding:Nt,texStorage2D:Wt,texStorage3D:it,texSubImage2D:q,texSubImage3D:yt,compressedTexSubImage2D:ct,compressedTexSubImage3D:mt,scissor:Ct,viewport:vt,reset:ne}}function E0(s,t,e,i,n,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,d=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,x){return p?new OffscreenCanvas(C,x):_r("canvas")}function v(C,x,z){let Z=1;const j=Mt(C);if((j.width>z||j.height>z)&&(Z=z/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const q=Math.floor(Z*j.width),yt=Math.floor(Z*j.height);h===void 0&&(h=g(q,yt));const ct=x?g(q,yt):h;return ct.width=q,ct.height=yt,ct.getContext("2d").drawImage(C,0,0,q,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+yt+")."),ct}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function m(C){return C.generateMipmaps}function u(C){s.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(C,x,z,Z,j=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=x;if(x===s.RED&&(z===s.FLOAT&&(q=s.R32F),z===s.HALF_FLOAT&&(q=s.R16F),z===s.UNSIGNED_BYTE&&(q=s.R8)),x===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.R8UI),z===s.UNSIGNED_SHORT&&(q=s.R16UI),z===s.UNSIGNED_INT&&(q=s.R32UI),z===s.BYTE&&(q=s.R8I),z===s.SHORT&&(q=s.R16I),z===s.INT&&(q=s.R32I)),x===s.RG&&(z===s.FLOAT&&(q=s.RG32F),z===s.HALF_FLOAT&&(q=s.RG16F),z===s.UNSIGNED_BYTE&&(q=s.RG8)),x===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RG8UI),z===s.UNSIGNED_SHORT&&(q=s.RG16UI),z===s.UNSIGNED_INT&&(q=s.RG32UI),z===s.BYTE&&(q=s.RG8I),z===s.SHORT&&(q=s.RG16I),z===s.INT&&(q=s.RG32I)),x===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGB8UI),z===s.UNSIGNED_SHORT&&(q=s.RGB16UI),z===s.UNSIGNED_INT&&(q=s.RGB32UI),z===s.BYTE&&(q=s.RGB8I),z===s.SHORT&&(q=s.RGB16I),z===s.INT&&(q=s.RGB32I)),x===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),z===s.UNSIGNED_INT&&(q=s.RGBA32UI),z===s.BYTE&&(q=s.RGBA8I),z===s.SHORT&&(q=s.RGBA16I),z===s.INT&&(q=s.RGBA32I)),x===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),x===s.RGBA){const yt=j?gr:qt.getTransfer(Z);z===s.FLOAT&&(q=s.RGBA32F),z===s.HALF_FLOAT&&(q=s.RGBA16F),z===s.UNSIGNED_BYTE&&(q=yt===ee?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function M(C,x){let z;return C?x===null||x===ln||x===$n?z=s.DEPTH24_STENCIL8:x===Mi?z=s.DEPTH32F_STENCIL8:x===_s&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ln||x===$n?z=s.DEPTH_COMPONENT24:x===Mi?z=s.DEPTH_COMPONENT32F:x===_s&&(z=s.DEPTH_COMPONENT16),z}function P(C,x){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==ri&&C.minFilter!==hi?Math.log2(Math.max(x.width,x.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?x.mipmaps.length:1}function R(C){const x=C.target;x.removeEventListener("dispose",R),E(x),x.isVideoTexture&&d.delete(x)}function A(C){const x=C.target;x.removeEventListener("dispose",A),y(x)}function E(C){const x=i.get(C);if(x.__webglInit===void 0)return;const z=C.source,Z=f.get(z);if(Z){const j=Z[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&_(C),Object.keys(Z).length===0&&f.delete(z)}i.remove(C)}function _(C){const x=i.get(C);s.deleteTexture(x.__webglTexture);const z=C.source,Z=f.get(z);delete Z[x.__cacheKey],o.memory.textures--}function y(C){const x=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let j=0;j<x.__webglFramebuffer[Z].length;j++)s.deleteFramebuffer(x.__webglFramebuffer[Z][j]);else s.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)s.deleteFramebuffer(x.__webglFramebuffer[Z]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=C.textures;for(let Z=0,j=z.length;Z<j;Z++){const q=i.get(z[Z]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(z[Z])}i.remove(C)}let w=0;function L(){w=0}function D(){const C=w;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),w+=1,C}function O(C){const x=[];return x.push(C.wrapS),x.push(C.wrapT),x.push(C.wrapR||0),x.push(C.magFilter),x.push(C.minFilter),x.push(C.anisotropy),x.push(C.internalFormat),x.push(C.format),x.push(C.type),x.push(C.generateMipmaps),x.push(C.premultiplyAlpha),x.push(C.flipY),x.push(C.unpackAlignment),x.push(C.colorSpace),x.join()}function V(C,x){const z=i.get(C);if(C.isVideoTexture&&St(C),C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){const Z=C.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,C,x);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+x)}function H(C,x){const z=i.get(C);if(C.version>0&&z.__version!==C.version){Y(z,C,x);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+x)}function X(C,x){const z=i.get(C);if(C.version>0&&z.__version!==C.version){Y(z,C,x);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+x)}function B(C,x){const z=i.get(C);if(C.version>0&&z.__version!==C.version){tt(z,C,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+x)}const J={[Co]:s.REPEAT,[yi]:s.CLAMP_TO_EDGE,[Po]:s.MIRRORED_REPEAT},nt={[ri]:s.NEAREST,[Ad]:s.NEAREST_MIPMAP_NEAREST,[ws]:s.NEAREST_MIPMAP_LINEAR,[hi]:s.LINEAR,[Ur]:s.LINEAR_MIPMAP_NEAREST,[on]:s.LINEAR_MIPMAP_LINEAR},ft={[Dd]:s.NEVER,[kd]:s.ALWAYS,[Ld]:s.LESS,[Uc]:s.LEQUAL,[Id]:s.EQUAL,[Fd]:s.GEQUAL,[Ud]:s.GREATER,[Nd]:s.NOTEQUAL};function xt(C,x){if(x.type===Mi&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===hi||x.magFilter===Ur||x.magFilter===ws||x.magFilter===on||x.minFilter===hi||x.minFilter===Ur||x.minFilter===ws||x.minFilter===on)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,J[x.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,J[x.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,J[x.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,nt[x.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,nt[x.minFilter]),x.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,ft[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ri||x.minFilter!==ws&&x.minFilter!==on||x.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,n.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function At(C,x){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,x.addEventListener("dispose",R));const Z=x.source;let j=f.get(Z);j===void 0&&(j={},f.set(Z,j));const q=O(x);if(q!==C.__cacheKey){j[q]===void 0&&(j[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),j[q].usedTimes++;const yt=j[C.__cacheKey];yt!==void 0&&(j[C.__cacheKey].usedTimes--,yt.usedTimes===0&&_(x)),C.__cacheKey=q,C.__webglTexture=j[q].texture}return z}function Y(C,x,z){let Z=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=s.TEXTURE_3D);const j=At(C,x),q=x.source;e.bindTexture(Z,C.__webglTexture,s.TEXTURE0+z);const yt=i.get(q);if(q.version!==yt.__version||j===!0){e.activeTexture(s.TEXTURE0+z);const ct=qt.getPrimaries(qt.workingColorSpace),mt=x.colorSpace===Bi?null:qt.getPrimaries(x.colorSpace),Wt=x.colorSpace===Bi||ct===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let it=v(x.image,!1,n.maxTextureSize);it=re(x,it);const gt=r.convert(x.format,x.colorSpace),Rt=r.convert(x.type);let Ct=T(x.internalFormat,gt,Rt,x.colorSpace,x.isVideoTexture);xt(Z,x);let vt;const Ht=x.mipmaps,Nt=x.isVideoTexture!==!0,ne=yt.__version===void 0||j===!0,N=q.dataReady,at=P(x,it);if(x.isDepthTexture)Ct=M(x.format===Yn,x.type),ne&&(Nt?e.texStorage2D(s.TEXTURE_2D,1,Ct,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,Ct,it.width,it.height,0,gt,Rt,null));else if(x.isDataTexture)if(Ht.length>0){Nt&&ne&&e.texStorage2D(s.TEXTURE_2D,at,Ct,Ht[0].width,Ht[0].height);for(let $=0,K=Ht.length;$<K;$++)vt=Ht[$],Nt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,vt.width,vt.height,gt,Rt,vt.data):e.texImage2D(s.TEXTURE_2D,$,Ct,vt.width,vt.height,0,gt,Rt,vt.data);x.generateMipmaps=!1}else Nt?(ne&&e.texStorage2D(s.TEXTURE_2D,at,Ct,it.width,it.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,it.width,it.height,gt,Rt,it.data)):e.texImage2D(s.TEXTURE_2D,0,Ct,it.width,it.height,0,gt,Rt,it.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Nt&&ne&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Ct,Ht[0].width,Ht[0].height,it.depth);for(let $=0,K=Ht.length;$<K;$++)if(vt=Ht[$],x.format!==si)if(gt!==null)if(Nt){if(N)if(x.layerUpdates.size>0){const ut=El(vt.width,vt.height,x.format,x.type);for(const ht of x.layerUpdates){const It=vt.data.subarray(ht*ut/vt.data.BYTES_PER_ELEMENT,(ht+1)*ut/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,ht,vt.width,vt.height,1,gt,It)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,vt.width,vt.height,it.depth,gt,vt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Ct,vt.width,vt.height,it.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,vt.width,vt.height,it.depth,gt,Rt,vt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Ct,vt.width,vt.height,it.depth,0,gt,Rt,vt.data)}else{Nt&&ne&&e.texStorage2D(s.TEXTURE_2D,at,Ct,Ht[0].width,Ht[0].height);for(let $=0,K=Ht.length;$<K;$++)vt=Ht[$],x.format!==si?gt!==null?Nt?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,vt.width,vt.height,gt,vt.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Ct,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,vt.width,vt.height,gt,Rt,vt.data):e.texImage2D(s.TEXTURE_2D,$,Ct,vt.width,vt.height,0,gt,Rt,vt.data)}else if(x.isDataArrayTexture)if(Nt){if(ne&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Ct,it.width,it.height,it.depth),N)if(x.layerUpdates.size>0){const $=El(it.width,it.height,x.format,x.type);for(const K of x.layerUpdates){const ut=it.data.subarray(K*$/it.data.BYTES_PER_ELEMENT,(K+1)*$/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,gt,Rt,ut)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,Rt,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,it.width,it.height,it.depth,0,gt,Rt,it.data);else if(x.isData3DTexture)Nt?(ne&&e.texStorage3D(s.TEXTURE_3D,at,Ct,it.width,it.height,it.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,Rt,it.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,it.width,it.height,it.depth,0,gt,Rt,it.data);else if(x.isFramebufferTexture){if(ne)if(Nt)e.texStorage2D(s.TEXTURE_2D,at,Ct,it.width,it.height);else{let $=it.width,K=it.height;for(let ut=0;ut<at;ut++)e.texImage2D(s.TEXTURE_2D,ut,Ct,$,K,0,gt,Rt,null),$>>=1,K>>=1}}else if(Ht.length>0){if(Nt&&ne){const $=Mt(Ht[0]);e.texStorage2D(s.TEXTURE_2D,at,Ct,$.width,$.height)}for(let $=0,K=Ht.length;$<K;$++)vt=Ht[$],Nt?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,gt,Rt,vt):e.texImage2D(s.TEXTURE_2D,$,Ct,gt,Rt,vt);x.generateMipmaps=!1}else if(Nt){if(ne){const $=Mt(it);e.texStorage2D(s.TEXTURE_2D,at,Ct,$.width,$.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,Rt,it)}else e.texImage2D(s.TEXTURE_2D,0,Ct,gt,Rt,it);m(x)&&u(Z),yt.__version=q.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function tt(C,x,z){if(x.image.length!==6)return;const Z=At(C,x),j=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+z);const q=i.get(j);if(j.version!==q.__version||Z===!0){e.activeTexture(s.TEXTURE0+z);const yt=qt.getPrimaries(qt.workingColorSpace),ct=x.colorSpace===Bi?null:qt.getPrimaries(x.colorSpace),mt=x.colorSpace===Bi||yt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Wt=x.isCompressedTexture||x.image[0].isCompressedTexture,it=x.image[0]&&x.image[0].isDataTexture,gt=[];for(let K=0;K<6;K++)!Wt&&!it?gt[K]=v(x.image[K],!0,n.maxCubemapSize):gt[K]=it?x.image[K].image:x.image[K],gt[K]=re(x,gt[K]);const Rt=gt[0],Ct=r.convert(x.format,x.colorSpace),vt=r.convert(x.type),Ht=T(x.internalFormat,Ct,vt,x.colorSpace),Nt=x.isVideoTexture!==!0,ne=q.__version===void 0||Z===!0,N=j.dataReady;let at=P(x,Rt);xt(s.TEXTURE_CUBE_MAP,x);let $;if(Wt){Nt&&ne&&e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Ht,Rt.width,Rt.height);for(let K=0;K<6;K++){$=gt[K].mipmaps;for(let ut=0;ut<$.length;ut++){const ht=$[ut];x.format!==si?Ct!==null?Nt?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut,0,0,ht.width,ht.height,Ct,ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut,Ht,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut,0,0,ht.width,ht.height,Ct,vt,ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut,Ht,ht.width,ht.height,0,Ct,vt,ht.data)}}}else{if($=x.mipmaps,Nt&&ne){$.length>0&&at++;const K=Mt(gt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Ht,K.width,K.height)}for(let K=0;K<6;K++)if(it){Nt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,gt[K].width,gt[K].height,Ct,vt,gt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ht,gt[K].width,gt[K].height,0,Ct,vt,gt[K].data);for(let ut=0;ut<$.length;ut++){const It=$[ut].image[K].image;Nt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut+1,0,0,It.width,It.height,Ct,vt,It.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut+1,Ht,It.width,It.height,0,Ct,vt,It.data)}}else{Nt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ct,vt,gt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ht,Ct,vt,gt[K]);for(let ut=0;ut<$.length;ut++){const ht=$[ut];Nt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut+1,0,0,Ct,vt,ht.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ut+1,Ht,Ct,vt,ht.image[K])}}}m(x)&&u(s.TEXTURE_CUBE_MAP),q.__version=j.version,x.onUpdate&&x.onUpdate(x)}C.__version=x.version}function st(C,x,z,Z,j,q){const yt=r.convert(z.format,z.colorSpace),ct=r.convert(z.type),mt=T(z.internalFormat,yt,ct,z.colorSpace),Wt=i.get(x),it=i.get(z);if(it.__renderTarget=x,!Wt.__hasExternalTextures){const gt=Math.max(1,x.width>>q),Rt=Math.max(1,x.height>>q);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,q,mt,gt,Rt,x.depth,0,yt,ct,null):e.texImage2D(j,q,mt,gt,Rt,0,yt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),zt(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,j,it.__webglTexture,0,Bt(x)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,j,it.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(C,x,z){if(s.bindRenderbuffer(s.RENDERBUFFER,C),x.depthBuffer){const Z=x.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,q=M(x.stencilBuffer,j),yt=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=Bt(x);zt(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,q,x.width,x.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,q,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,q,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,C)}else{const Z=x.textures;for(let j=0;j<Z.length;j++){const q=Z[j],yt=r.convert(q.format,q.colorSpace),ct=r.convert(q.type),mt=T(q.internalFormat,yt,ct,q.colorSpace),Wt=Bt(x);z&&zt(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,mt,x.width,x.height):zt(x)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Wt,mt,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,mt,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function bt(C,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),V(x.depthTexture,0);const j=Z.__webglTexture,q=Bt(x);if(x.depthTexture.format===zn)zt(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(x.depthTexture.format===Yn)zt(x)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function wt(C){const x=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==C.depthTexture){const Z=C.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){const j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=Z}if(C.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");bt(x.__webglFramebuffer,C)}else if(z){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=s.createRenderbuffer(),rt(x.__webglDepthbuffer[Z],C,!1);else{const j=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),rt(x.__webglDepthbuffer,C,!1);else{const Z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,j)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(C,x,z){const Z=i.get(C);x!==void 0&&st(Z.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&wt(C)}function te(C){const x=C.texture,z=i.get(C),Z=i.get(x);C.addEventListener("dispose",A);const j=C.textures,q=C.isWebGLCubeRenderTarget===!0,yt=j.length>1;if(yt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=x.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[ct]=[];for(let mt=0;mt<x.mipmaps.length;mt++)z.__webglFramebuffer[ct][mt]=s.createFramebuffer()}else z.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let ct=0;ct<x.mipmaps.length;ct++)z.__webglFramebuffer[ct]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(yt)for(let ct=0,mt=j.length;ct<mt;ct++){const Wt=i.get(j[ct]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&zt(C)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ct=0;ct<j.length;ct++){const mt=j[ct];z.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[ct]);const Wt=r.convert(mt.format,mt.colorSpace),it=r.convert(mt.type),gt=T(mt.internalFormat,Wt,it,mt.colorSpace,C.isXRRenderTarget===!0),Rt=Bt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt,gt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,z.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),xt(s.TEXTURE_CUBE_MAP,x);for(let ct=0;ct<6;ct++)if(x.mipmaps&&x.mipmaps.length>0)for(let mt=0;mt<x.mipmaps.length;mt++)st(z.__webglFramebuffer[ct][mt],C,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,mt);else st(z.__webglFramebuffer[ct],C,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(x)&&u(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ct=0,mt=j.length;ct<mt;ct++){const Wt=j[ct],it=i.get(Wt);e.bindTexture(s.TEXTURE_2D,it.__webglTexture),xt(s.TEXTURE_2D,Wt),st(z.__webglFramebuffer,C,Wt,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,0),m(Wt)&&u(s.TEXTURE_2D)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,Z.__webglTexture),xt(ct,x),x.mipmaps&&x.mipmaps.length>0)for(let mt=0;mt<x.mipmaps.length;mt++)st(z.__webglFramebuffer[mt],C,x,s.COLOR_ATTACHMENT0,ct,mt);else st(z.__webglFramebuffer,C,x,s.COLOR_ATTACHMENT0,ct,0);m(x)&&u(ct),e.unbindTexture()}C.depthBuffer&&wt(C)}function Gt(C){const x=C.textures;for(let z=0,Z=x.length;z<Z;z++){const j=x[z];if(m(j)){const q=S(C),yt=i.get(j).__webglTexture;e.bindTexture(q,yt),u(q),e.unbindTexture()}}}const de=[],I=[];function Ge(C){if(C.samples>0){if(zt(C)===!1){const x=C.textures,z=C.width,Z=C.height;let j=s.COLOR_BUFFER_BIT;const q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=i.get(C),ct=x.length>1;if(ct)for(let mt=0;mt<x.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let mt=0;mt<x.length;mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);const Wt=i.get(x[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Wt,0)}s.blitFramebuffer(0,0,z,Z,0,0,z,Z,j,s.NEAREST),l===!0&&(de.length=0,I.length=0,de.push(s.COLOR_ATTACHMENT0+mt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(de.push(q),I.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let mt=0;mt<x.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);const Wt=i.get(x[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,Wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const x=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Bt(C){return Math.min(n.maxSamples,C.samples)}function zt(C){const x=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function St(C){const x=o.render.frame;d.get(C)!==x&&(d.set(C,x),C.update())}function re(C,x){const z=C.colorSpace,Z=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==qn&&z!==Bi&&(qt.getTransfer(z)===ee?(Z!==si||j!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function Mt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=H,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=Lt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=zt}function w0(s,t){function e(i,n=Bi){let r;const o=qt.getTransfer(n);if(i===bi)return s.UNSIGNED_BYTE;if(i===va)return s.UNSIGNED_SHORT_4_4_4_4;if(i===_a)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Ec)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Tc)return s.BYTE;if(i===bc)return s.SHORT;if(i===_s)return s.UNSIGNED_SHORT;if(i===ga)return s.INT;if(i===ln)return s.UNSIGNED_INT;if(i===Mi)return s.FLOAT;if(i===Ms)return s.HALF_FLOAT;if(i===wc)return s.ALPHA;if(i===Ac)return s.RGB;if(i===si)return s.RGBA;if(i===Rc)return s.LUMINANCE;if(i===Cc)return s.LUMINANCE_ALPHA;if(i===zn)return s.DEPTH_COMPONENT;if(i===Yn)return s.DEPTH_STENCIL;if(i===Pc)return s.RED;if(i===ya)return s.RED_INTEGER;if(i===Dc)return s.RG;if(i===Ma)return s.RG_INTEGER;if(i===xa)return s.RGBA_INTEGER;if(i===rr||i===or||i===ar||i===lr)if(o===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Do||i===Lo||i===Io||i===Uo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Do)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===No||i===Fo||i===ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===No||i===Fo)return o===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ko)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Oo||i===Bo||i===zo||i===Ho||i===Go||i===Wo||i===Vo||i===Xo||i===$o||i===Yo||i===qo||i===Zo||i===Ko||i===jo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Oo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ho)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Go)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$o)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ko)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===cr||i===Jo||i===Qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===cr)return o===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lc||i===ta||i===ea||i===ia)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===cr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ta)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$n?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const A0={type:"move"};class mo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),u=this._getHandJoint(c,v);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(A0)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ye;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const R0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class P0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new De,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Xi({vertexShader:R0,fragmentShader:C0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new an(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D0 extends dn{constructor(t,e){super();const i=this;let n=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,f=null,p=null,g=null;const v=new P0,m=e.getContextAttributes();let u=null,S=null;const T=[],M=[],P=new dt;let R=null;const A=new qe;A.viewport=new he;const E=new qe;E.viewport=new he;const _=[A,E],y=new Zu;let w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=T[Y];return tt===void 0&&(tt=new mo,T[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=T[Y];return tt===void 0&&(tt=new mo,T[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=T[Y];return tt===void 0&&(tt=new mo,T[Y]=tt),tt.getHandSpace()};function D(Y){const tt=M.indexOf(Y.inputSource);if(tt===-1)return;const st=T[tt];st!==void 0&&(st.update(Y.inputSource,Y.frame,c||o),st.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){n.removeEventListener("select",D),n.removeEventListener("selectstart",D),n.removeEventListener("selectend",D),n.removeEventListener("squeeze",D),n.removeEventListener("squeezestart",D),n.removeEventListener("squeezeend",D),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",V);for(let Y=0;Y<T.length;Y++){const tt=M[Y];tt!==null&&(M[Y]=null,T[Y].disconnect(tt))}w=null,L=null,v.reset(),t.setRenderTarget(u),p=null,f=null,h=null,n=null,S=null,At.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(u=t.getRenderTarget(),n.addEventListener("select",D),n.addEventListener("selectstart",D),n.addEventListener("selectend",D),n.addEventListener("squeeze",D),n.addEventListener("squeezestart",D),n.addEventListener("squeezeend",D),n.addEventListener("end",O),n.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(P),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let st=null,rt=null,bt=null;m.depth&&(bt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Yn:zn,rt=m.stencil?$n:ln);const wt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};h=new XRWebGLBinding(n,e),f=h.createProjectionLayer(wt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new cn(f.textureWidth,f.textureHeight,{format:si,type:bi,depthTexture:new Yc(f.textureWidth,f.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,st),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new cn(p.framebufferWidth,p.framebufferHeight,{format:si,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),At.setContext(n),At.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(Y){for(let tt=0;tt<Y.removed.length;tt++){const st=Y.removed[tt],rt=M.indexOf(st);rt>=0&&(M[rt]=null,T[rt].disconnect(st))}for(let tt=0;tt<Y.added.length;tt++){const st=Y.added[tt];let rt=M.indexOf(st);if(rt===-1){for(let wt=0;wt<T.length;wt++)if(wt>=M.length){M.push(st),rt=wt;break}else if(M[wt]===null){M[wt]=st,rt=wt;break}if(rt===-1)break}const bt=T[rt];bt&&bt.connect(st)}}const H=new U,X=new U;function B(Y,tt,st){H.setFromMatrixPosition(tt.matrixWorld),X.setFromMatrixPosition(st.matrixWorld);const rt=H.distanceTo(X),bt=tt.projectionMatrix.elements,wt=st.projectionMatrix.elements,Lt=bt[14]/(bt[10]-1),te=bt[14]/(bt[10]+1),Gt=(bt[9]+1)/bt[5],de=(bt[9]-1)/bt[5],I=(bt[8]-1)/bt[0],Ge=(wt[8]+1)/wt[0],Bt=Lt*I,zt=Lt*Ge,St=rt/(-I+Ge),re=St*-I;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(re),Y.translateZ(St),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),bt[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const Mt=Lt+St,C=te+St,x=Bt-re,z=zt+(rt-re),Z=Gt*te/C*Mt,j=de*te/C*Mt;Y.projectionMatrix.makePerspective(x,z,Z,j,Mt,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let tt=Y.near,st=Y.far;v.texture!==null&&(v.depthNear>0&&(tt=v.depthNear),v.depthFar>0&&(st=v.depthFar)),y.near=E.near=A.near=tt,y.far=E.far=A.far=st,(w!==y.near||L!==y.far)&&(n.updateRenderState({depthNear:y.near,depthFar:y.far}),w=y.near,L=y.far),A.layers.mask=Y.layers.mask|2,E.layers.mask=Y.layers.mask|4,y.layers.mask=A.layers.mask|E.layers.mask;const rt=Y.parent,bt=y.cameras;J(y,rt);for(let wt=0;wt<bt.length;wt++)J(bt[wt],rt);bt.length===2?B(y,A,E):y.projectionMatrix.copy(A.projectionMatrix),nt(Y,y,rt)};function nt(Y,tt,st){st===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(st.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ys*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let ft=null;function xt(Y,tt){if(d=tt.getViewerPose(c||o),g=tt,d!==null){const st=d.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let rt=!1;st.length!==y.cameras.length&&(y.cameras.length=0,rt=!0);for(let wt=0;wt<st.length;wt++){const Lt=st[wt];let te=null;if(p!==null)te=p.getViewport(Lt);else{const de=h.getViewSubImage(f,Lt);te=de.viewport,wt===0&&(t.setRenderTargetTextures(S,de.colorTexture,f.ignoreDepthValues?void 0:de.depthStencilTexture),t.setRenderTarget(S))}let Gt=_[wt];Gt===void 0&&(Gt=new qe,Gt.layers.enable(wt),Gt.viewport=new he,_[wt]=Gt),Gt.matrix.fromArray(Lt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Lt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(te.x,te.y,te.width,te.height),wt===0&&(y.matrix.copy(Gt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),rt===!0&&y.cameras.push(Gt)}const bt=n.enabledFeatures;if(bt&&bt.includes("depth-sensing")){const wt=h.getDepthInformation(st[0]);wt&&wt.isValid&&wt.texture&&v.init(t,wt,n.renderState)}}for(let st=0;st<T.length;st++){const rt=M[st],bt=T[st];rt!==null&&bt!==void 0&&bt.update(rt,tt,c||o)}ft&&ft(Y,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}const At=new Qc;At.setAnimationLoop(xt),this.setAnimationLoop=function(Y){ft=Y},this.dispose=function(){}}}const Qi=new di,L0=new se;function I0(s,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,Gc(s)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function n(m,u,S,T,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),h(m,u)):u.isMeshPhongMaterial?(r(m,u),d(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,M)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),v(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,S,T):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===ke&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===ke&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const S=t.get(u),T=S.envMap,M=S.envMapRotation;T&&(m.envMap.value=T,Qi.copy(M),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(L0.makeRotationFromEuler(Qi)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,S,T){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*S,m.scale.value=T*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function d(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function h(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,S){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===ke&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){const S=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function U0(s,t,e,i){let n={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,T){const M=T.program;i.uniformBlockBinding(S,M)}function c(S,T){let M=n[S.id];M===void 0&&(g(S),M=d(S),n[S.id]=M,S.addEventListener("dispose",m));const P=T.program;i.updateUBOMapping(S,P);const R=t.render.frame;r[S.id]!==R&&(f(S),r[S.id]=R)}function d(S){const T=h();S.__bindingPointIndex=T;const M=s.createBuffer(),P=S.__size,R=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,P,R),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,M),M}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const T=n[S.id],M=S.uniforms,P=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let R=0,A=M.length;R<A;R++){const E=Array.isArray(M[R])?M[R]:[M[R]];for(let _=0,y=E.length;_<y;_++){const w=E[_];if(p(w,R,_,P)===!0){const L=w.__offset,D=Array.isArray(w.value)?w.value:[w.value];let O=0;for(let V=0;V<D.length;V++){const H=D[V],X=v(H);typeof H=="number"||typeof H=="boolean"?(w.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,L+O,w.__data)):H.isMatrix3?(w.__data[0]=H.elements[0],w.__data[1]=H.elements[1],w.__data[2]=H.elements[2],w.__data[3]=0,w.__data[4]=H.elements[3],w.__data[5]=H.elements[4],w.__data[6]=H.elements[5],w.__data[7]=0,w.__data[8]=H.elements[6],w.__data[9]=H.elements[7],w.__data[10]=H.elements[8],w.__data[11]=0):(H.toArray(w.__data,O),O+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(S,T,M,P){const R=S.value,A=T+"_"+M;if(P[A]===void 0)return typeof R=="number"||typeof R=="boolean"?P[A]=R:P[A]=R.clone(),!0;{const E=P[A];if(typeof R=="number"||typeof R=="boolean"){if(E!==R)return P[A]=R,!0}else if(E.equals(R)===!1)return E.copy(R),!0}return!1}function g(S){const T=S.uniforms;let M=0;const P=16;for(let A=0,E=T.length;A<E;A++){const _=Array.isArray(T[A])?T[A]:[T[A]];for(let y=0,w=_.length;y<w;y++){const L=_[y],D=Array.isArray(L.value)?L.value:[L.value];for(let O=0,V=D.length;O<V;O++){const H=D[O],X=v(H),B=M%P,J=B%X.boundary,nt=B+J;M+=J,nt!==0&&P-nt<X.storage&&(M+=P-nt),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=M,M+=X.storage}}}const R=M%P;return R>0&&(M+=P-R),S.__size=M,S.__cache={},this}function v(S){const T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),T}function m(S){const T=S.target;T.removeEventListener("dispose",m);const M=o.indexOf(T.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(n[T.id]),delete n[T.id],delete r[T.id]}function u(){for(const S in n)s.deleteBuffer(n[S]);o=[],n={},r={}}return{bind:l,update:c,dispose:u}}class N0{constructor(t={}){const{canvas:e=tu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,u=null;const S=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=Wi,this.toneMappingExposure=1;const M=this;let P=!1,R=0,A=0,E=null,_=-1,y=null;const w=new he,L=new he;let D=null;const O=new Ot(0);let V=0,H=e.width,X=e.height,B=1,J=null,nt=null;const ft=new he(0,0,H,X),xt=new he(0,0,H,X);let At=!1;const Y=new ba;let tt=!1,st=!1;this.transmissionResolutionScale=1;const rt=new se,bt=new se,wt=new U,Lt=new he,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function de(){return E===null?B:1}let I=i;function Ge(b,F){return e.getContext(b,F)}try{const b={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ma}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ht,!1),I===null){const F="webgl2";if(I=Ge(F,b),I===null)throw Ge(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Bt,zt,St,re,Mt,C,x,z,Z,j,q,yt,ct,mt,Wt,it,gt,Rt,Ct,vt,Ht,Nt,ne,N;function at(){Bt=new Vm(I),Bt.init(),Nt=new w0(I,Bt),zt=new Om(I,Bt,t,Nt),St=new b0(I,Bt),zt.reverseDepthBuffer&&f&&St.buffers.depth.setReversed(!0),re=new Ym(I),Mt=new d0,C=new E0(I,Bt,St,Mt,zt,Nt,re),x=new zm(M),z=new Wm(M),Z=new Qu(I),ne=new Fm(I,Z),j=new Xm(I,Z,re,ne),q=new Zm(I,j,Z,re),Ct=new qm(I,zt,C),it=new Bm(Mt),yt=new h0(M,x,z,Bt,zt,ne,it),ct=new I0(M,Mt),mt=new f0,Wt=new y0(Bt),Rt=new Nm(M,x,z,St,q,p,l),gt=new S0(M,q,zt),N=new U0(I,re,zt,St),vt=new km(I,Bt,re),Ht=new $m(I,Bt,re),re.programs=yt.programs,M.capabilities=zt,M.extensions=Bt,M.properties=Mt,M.renderLists=mt,M.shadowMap=gt,M.state=St,M.info=re}at();const $=new D0(M,I);this.xr=$,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const b=Bt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Bt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(b){b!==void 0&&(B=b,this.setSize(H,X,!1))},this.getSize=function(b){return b.set(H,X)},this.setSize=function(b,F,G=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=b,X=F,e.width=Math.floor(b*B),e.height=Math.floor(F*B),G===!0&&(e.style.width=b+"px",e.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(H*B,X*B).floor()},this.setDrawingBufferSize=function(b,F,G){H=b,X=F,B=G,e.width=Math.floor(b*G),e.height=Math.floor(F*G),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(w)},this.getViewport=function(b){return b.copy(ft)},this.setViewport=function(b,F,G,W){b.isVector4?ft.set(b.x,b.y,b.z,b.w):ft.set(b,F,G,W),St.viewport(w.copy(ft).multiplyScalar(B).round())},this.getScissor=function(b){return b.copy(xt)},this.setScissor=function(b,F,G,W){b.isVector4?xt.set(b.x,b.y,b.z,b.w):xt.set(b,F,G,W),St.scissor(L.copy(xt).multiplyScalar(B).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(b){St.setScissorTest(At=b)},this.setOpaqueSort=function(b){J=b},this.setTransparentSort=function(b){nt=b},this.getClearColor=function(b){return b.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(b=!0,F=!0,G=!0){let W=0;if(b){let k=!1;if(E!==null){const Q=E.texture.format;k=Q===xa||Q===Ma||Q===ya}if(k){const Q=E.texture.type,lt=Q===bi||Q===ln||Q===_s||Q===$n||Q===va||Q===_a,pt=Rt.getClearColor(),_t=Rt.getClearAlpha(),Pt=pt.r,Dt=pt.g,Tt=pt.b;lt?(g[0]=Pt,g[1]=Dt,g[2]=Tt,g[3]=_t,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Pt,v[1]=Dt,v[2]=Tt,v[3]=_t,I.clearBufferiv(I.COLOR,0,v))}else W|=I.COLOR_BUFFER_BIT}F&&(W|=I.DEPTH_BUFFER_BIT),G&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Rt.dispose(),mt.dispose(),Wt.dispose(),Mt.dispose(),x.dispose(),z.dispose(),q.dispose(),ne.dispose(),N.dispose(),yt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ra),$.removeEventListener("sessionend",Ca),$i.stop()};function K(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const b=re.autoReset,F=gt.enabled,G=gt.autoUpdate,W=gt.needsUpdate,k=gt.type;at(),re.autoReset=b,gt.enabled=F,gt.autoUpdate=G,gt.needsUpdate=W,gt.type=k}function ht(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function It(b){const F=b.target;F.removeEventListener("dispose",It),le(F)}function le(b){Te(b),Mt.remove(b)}function Te(b){const F=Mt.get(b).programs;F!==void 0&&(F.forEach(function(G){yt.releaseProgram(G)}),b.isShaderMaterial&&yt.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,G,W,k,Q){F===null&&(F=te);const lt=k.isMesh&&k.matrixWorld.determinant()<0,pt=rh(b,F,G,W,k);St.setMaterial(W,lt);let _t=G.index,Pt=1;if(W.wireframe===!0){if(_t=j.getWireframeAttribute(G),_t===void 0)return;Pt=2}const Dt=G.drawRange,Tt=G.attributes.position;let Vt=Dt.start*Pt,Zt=(Dt.start+Dt.count)*Pt;Q!==null&&(Vt=Math.max(Vt,Q.start*Pt),Zt=Math.min(Zt,(Q.start+Q.count)*Pt)),_t!==null?(Vt=Math.max(Vt,0),Zt=Math.min(Zt,_t.count)):Tt!=null&&(Vt=Math.max(Vt,0),Zt=Math.min(Zt,Tt.count));const ue=Zt-Vt;if(ue<0||ue===1/0)return;ne.setup(k,W,pt,G,_t);let ce,Yt=vt;if(_t!==null&&(ce=Z.get(_t),Yt=Ht,Yt.setIndex(ce)),k.isMesh)W.wireframe===!0?(St.setLineWidth(W.wireframeLinewidth*de()),Yt.setMode(I.LINES)):Yt.setMode(I.TRIANGLES);else if(k.isLine){let Et=W.linewidth;Et===void 0&&(Et=1),St.setLineWidth(Et*de()),k.isLineSegments?Yt.setMode(I.LINES):k.isLineLoop?Yt.setMode(I.LINE_LOOP):Yt.setMode(I.LINE_STRIP)}else k.isPoints?Yt.setMode(I.POINTS):k.isSprite&&Yt.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Yt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Yt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Et=k._multiDrawStarts,Me=k._multiDrawCounts,Kt=k._multiDrawCount,Qe=_t?Z.get(_t).bytesPerElement:1,fn=Mt.get(W).currentProgram.getUniforms();for(let Oe=0;Oe<Kt;Oe++)fn.setValue(I,"_gl_DrawID",Oe),Yt.render(Et[Oe]/Qe,Me[Oe])}else if(k.isInstancedMesh)Yt.renderInstances(Vt,ue,k.count);else if(G.isInstancedBufferGeometry){const Et=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Me=Math.min(G.instanceCount,Et);Yt.renderInstances(Vt,ue,Me)}else Yt.render(Vt,ue)};function jt(b,F,G){b.transparent===!0&&b.side===Ze&&b.forceSinglePass===!1?(b.side=ke,b.needsUpdate=!0,bs(b,F,G),b.side=Vi,b.needsUpdate=!0,bs(b,F,G),b.side=Ze):bs(b,F,G)}this.compile=function(b,F,G=null){G===null&&(G=b),u=Wt.get(G),u.init(F),T.push(u),G.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),b!==G&&b.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),u.setupLights();const W=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const Q=k.material;if(Q)if(Array.isArray(Q))for(let lt=0;lt<Q.length;lt++){const pt=Q[lt];jt(pt,G,k),W.add(pt)}else jt(Q,G,k),W.add(Q)}),T.pop(),u=null,W},this.compileAsync=function(b,F,G=null){const W=this.compile(b,F,G);return new Promise(k=>{function Q(){if(W.forEach(function(lt){Mt.get(lt).currentProgram.isReady()&&W.delete(lt)}),W.size===0){k(b);return}setTimeout(Q,10)}Bt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Je=null;function ui(b){Je&&Je(b)}function Ra(){$i.stop()}function Ca(){$i.start()}const $i=new Qc;$i.setAnimationLoop(ui),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(b){Je=b,$.setAnimationLoop(b),b===null?$i.stop():$i.start()},$.addEventListener("sessionstart",Ra),$.addEventListener("sessionend",Ca),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,F,E),u=Wt.get(b,T.length),u.init(F),T.push(u),bt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Y.setFromProjectionMatrix(bt),st=this.localClippingEnabled,tt=it.init(this.clippingPlanes,st),m=mt.get(b,S.length),m.init(),S.push(m),$.enabled===!0&&$.isPresenting===!0){const Q=M.xr.getDepthSensingMesh();Q!==null&&Pr(Q,F,-1/0,M.sortObjects)}Pr(b,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(J,nt),Gt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Gt&&Rt.addToRenderList(m,b),this.info.render.frame++,tt===!0&&it.beginShadows();const G=u.state.shadowsArray;gt.render(G,b,F),tt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,k=m.transmissive;if(u.setupLights(),F.isArrayCamera){const Q=F.cameras;if(k.length>0)for(let lt=0,pt=Q.length;lt<pt;lt++){const _t=Q[lt];Da(W,k,b,_t)}Gt&&Rt.render(b);for(let lt=0,pt=Q.length;lt<pt;lt++){const _t=Q[lt];Pa(m,b,_t,_t.viewport)}}else k.length>0&&Da(W,k,b,F),Gt&&Rt.render(b),Pa(m,b,F);E!==null&&A===0&&(C.updateMultisampleRenderTarget(E),C.updateRenderTargetMipmap(E)),b.isScene===!0&&b.onAfterRender(M,b,F),ne.resetDefaultState(),_=-1,y=null,T.pop(),T.length>0?(u=T[T.length-1],tt===!0&&it.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Pr(b,F,G,W){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)u.pushLight(b),b.castShadow&&u.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){W&&Lt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(bt);const lt=q.update(b),pt=b.material;pt.visible&&m.push(b,lt,pt,G,Lt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){const lt=q.update(b),pt=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Lt.copy(b.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Lt.copy(lt.boundingSphere.center)),Lt.applyMatrix4(b.matrixWorld).applyMatrix4(bt)),Array.isArray(pt)){const _t=lt.groups;for(let Pt=0,Dt=_t.length;Pt<Dt;Pt++){const Tt=_t[Pt],Vt=pt[Tt.materialIndex];Vt&&Vt.visible&&m.push(b,lt,Vt,G,Lt.z,Tt)}}else pt.visible&&m.push(b,lt,pt,G,Lt.z,null)}}const Q=b.children;for(let lt=0,pt=Q.length;lt<pt;lt++)Pr(Q[lt],F,G,W)}function Pa(b,F,G,W){const k=b.opaque,Q=b.transmissive,lt=b.transparent;u.setupLightsView(G),tt===!0&&it.setGlobalState(M.clippingPlanes,G),W&&St.viewport(w.copy(W)),k.length>0&&Ts(k,F,G),Q.length>0&&Ts(Q,F,G),lt.length>0&&Ts(lt,F,G),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Da(b,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[W.id]===void 0&&(u.state.transmissionRenderTarget[W.id]=new cn(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?Ms:bi,minFilter:on,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));const Q=u.state.transmissionRenderTarget[W.id],lt=W.viewport||w;Q.setSize(lt.z*M.transmissionResolutionScale,lt.w*M.transmissionResolutionScale);const pt=M.getRenderTarget();M.setRenderTarget(Q),M.getClearColor(O),V=M.getClearAlpha(),V<1&&M.setClearColor(16777215,.5),M.clear(),Gt&&Rt.render(G);const _t=M.toneMapping;M.toneMapping=Wi;const Pt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),u.setupLightsView(W),tt===!0&&it.setGlobalState(M.clippingPlanes,W),Ts(b,G,W),C.updateMultisampleRenderTarget(Q),C.updateRenderTargetMipmap(Q),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let Tt=0,Vt=F.length;Tt<Vt;Tt++){const Zt=F[Tt],ue=Zt.object,ce=Zt.geometry,Yt=Zt.material,Et=Zt.group;if(Yt.side===Ze&&ue.layers.test(W.layers)){const Me=Yt.side;Yt.side=ke,Yt.needsUpdate=!0,La(ue,G,W,ce,Yt,Et),Yt.side=Me,Yt.needsUpdate=!0,Dt=!0}}Dt===!0&&(C.updateMultisampleRenderTarget(Q),C.updateRenderTargetMipmap(Q))}M.setRenderTarget(pt),M.setClearColor(O,V),Pt!==void 0&&(W.viewport=Pt),M.toneMapping=_t}function Ts(b,F,G){const W=F.isScene===!0?F.overrideMaterial:null;for(let k=0,Q=b.length;k<Q;k++){const lt=b[k],pt=lt.object,_t=lt.geometry,Pt=W===null?lt.material:W,Dt=lt.group;pt.layers.test(G.layers)&&La(pt,F,G,_t,Pt,Dt)}}function La(b,F,G,W,k,Q){b.onBeforeRender(M,F,G,W,k,Q),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(M,F,G,W,b,Q),k.transparent===!0&&k.side===Ze&&k.forceSinglePass===!1?(k.side=ke,k.needsUpdate=!0,M.renderBufferDirect(G,F,W,k,b,Q),k.side=Vi,k.needsUpdate=!0,M.renderBufferDirect(G,F,W,k,b,Q),k.side=Ze):M.renderBufferDirect(G,F,W,k,b,Q),b.onAfterRender(M,F,G,W,k,Q)}function bs(b,F,G){F.isScene!==!0&&(F=te);const W=Mt.get(b),k=u.state.lights,Q=u.state.shadowsArray,lt=k.state.version,pt=yt.getParameters(b,k.state,Q,F,G),_t=yt.getProgramCacheKey(pt);let Pt=W.programs;W.environment=b.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(b.isMeshStandardMaterial?z:x).get(b.envMap||W.environment),W.envMapRotation=W.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Pt===void 0&&(b.addEventListener("dispose",It),Pt=new Map,W.programs=Pt);let Dt=Pt.get(_t);if(Dt!==void 0){if(W.currentProgram===Dt&&W.lightsStateVersion===lt)return Ua(b,pt),Dt}else pt.uniforms=yt.getUniforms(b),b.onBeforeCompile(pt,M),Dt=yt.acquireProgram(pt,_t),Pt.set(_t,Dt),W.uniforms=pt.uniforms;const Tt=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Tt.clippingPlanes=it.uniform),Ua(b,pt),W.needsLights=ah(b),W.lightsStateVersion=lt,W.needsLights&&(Tt.ambientLightColor.value=k.state.ambient,Tt.lightProbe.value=k.state.probe,Tt.directionalLights.value=k.state.directional,Tt.directionalLightShadows.value=k.state.directionalShadow,Tt.spotLights.value=k.state.spot,Tt.spotLightShadows.value=k.state.spotShadow,Tt.rectAreaLights.value=k.state.rectArea,Tt.ltc_1.value=k.state.rectAreaLTC1,Tt.ltc_2.value=k.state.rectAreaLTC2,Tt.pointLights.value=k.state.point,Tt.pointLightShadows.value=k.state.pointShadow,Tt.hemisphereLights.value=k.state.hemi,Tt.directionalShadowMap.value=k.state.directionalShadowMap,Tt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Tt.spotShadowMap.value=k.state.spotShadowMap,Tt.spotLightMatrix.value=k.state.spotLightMatrix,Tt.spotLightMap.value=k.state.spotLightMap,Tt.pointShadowMap.value=k.state.pointShadowMap,Tt.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=Dt,W.uniformsList=null,Dt}function Ia(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=hr.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Ua(b,F){const G=Mt.get(b);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function rh(b,F,G,W,k){F.isScene!==!0&&(F=te),C.resetTextureUnits();const Q=F.fog,lt=W.isMeshStandardMaterial?F.environment:null,pt=E===null?M.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:qn,_t=(W.isMeshStandardMaterial?z:x).get(W.envMap||lt),Pt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Dt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Tt=!!G.morphAttributes.position,Vt=!!G.morphAttributes.normal,Zt=!!G.morphAttributes.color;let ue=Wi;W.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ue=M.toneMapping);const ce=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Yt=ce!==void 0?ce.length:0,Et=Mt.get(W),Me=u.state.lights;if(tt===!0&&(st===!0||b!==y)){const Ae=b===y&&W.id===_;it.setState(W,b,Ae)}let Kt=!1;W.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==Me.state.version||Et.outputColorSpace!==pt||k.isBatchedMesh&&Et.batching===!1||!k.isBatchedMesh&&Et.batching===!0||k.isBatchedMesh&&Et.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Et.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Et.instancing===!1||!k.isInstancedMesh&&Et.instancing===!0||k.isSkinnedMesh&&Et.skinning===!1||!k.isSkinnedMesh&&Et.skinning===!0||k.isInstancedMesh&&Et.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Et.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Et.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Et.instancingMorph===!1&&k.morphTexture!==null||Et.envMap!==_t||W.fog===!0&&Et.fog!==Q||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==it.numPlanes||Et.numIntersection!==it.numIntersection)||Et.vertexAlphas!==Pt||Et.vertexTangents!==Dt||Et.morphTargets!==Tt||Et.morphNormals!==Vt||Et.morphColors!==Zt||Et.toneMapping!==ue||Et.morphTargetsCount!==Yt)&&(Kt=!0):(Kt=!0,Et.__version=W.version);let Qe=Et.currentProgram;Kt===!0&&(Qe=bs(W,F,k));let fn=!1,Oe=!1,jn=!1;const oe=Qe.getUniforms(),We=Et.uniforms;if(St.useProgram(Qe.program)&&(fn=!0,Oe=!0,jn=!0),W.id!==_&&(_=W.id,Oe=!0),fn||y!==b){St.buffers.depth.getReversed()?(rt.copy(b.projectionMatrix),iu(rt),nu(rt),oe.setValue(I,"projectionMatrix",rt)):oe.setValue(I,"projectionMatrix",b.projectionMatrix),oe.setValue(I,"viewMatrix",b.matrixWorldInverse);const Le=oe.map.cameraPosition;Le!==void 0&&Le.setValue(I,wt.setFromMatrixPosition(b.matrixWorld)),zt.logarithmicDepthBuffer&&oe.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&oe.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,Oe=!0,jn=!0)}if(k.isSkinnedMesh){oe.setOptional(I,k,"bindMatrix"),oe.setOptional(I,k,"bindMatrixInverse");const Ae=k.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),oe.setValue(I,"boneTexture",Ae.boneTexture,C))}k.isBatchedMesh&&(oe.setOptional(I,k,"batchingTexture"),oe.setValue(I,"batchingTexture",k._matricesTexture,C),oe.setOptional(I,k,"batchingIdTexture"),oe.setValue(I,"batchingIdTexture",k._indirectTexture,C),oe.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&oe.setValue(I,"batchingColorTexture",k._colorsTexture,C));const Ve=G.morphAttributes;if((Ve.position!==void 0||Ve.normal!==void 0||Ve.color!==void 0)&&Ct.update(k,G,Qe),(Oe||Et.receiveShadow!==k.receiveShadow)&&(Et.receiveShadow=k.receiveShadow,oe.setValue(I,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(We.envMap.value=_t,We.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(We.envMapIntensity.value=F.environmentIntensity),Oe&&(oe.setValue(I,"toneMappingExposure",M.toneMappingExposure),Et.needsLights&&oh(We,jn),Q&&W.fog===!0&&ct.refreshFogUniforms(We,Q),ct.refreshMaterialUniforms(We,W,B,X,u.state.transmissionRenderTarget[b.id]),hr.upload(I,Ia(Et),We,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(hr.upload(I,Ia(Et),We,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&oe.setValue(I,"center",k.center),oe.setValue(I,"modelViewMatrix",k.modelViewMatrix),oe.setValue(I,"normalMatrix",k.normalMatrix),oe.setValue(I,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Ae=W.uniformsGroups;for(let Le=0,Dr=Ae.length;Le<Dr;Le++){const Yi=Ae[Le];N.update(Yi,Qe),N.bind(Yi,Qe)}}return Qe}function oh(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function ah(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(b,F,G){Mt.get(b.texture).__webglTexture=F,Mt.get(b.depthTexture).__webglTexture=G;const W=Mt.get(b);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,F){const G=Mt.get(b);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};const lh=I.createFramebuffer();this.setRenderTarget=function(b,F=0,G=0){E=b,R=F,A=G;let W=!0,k=null,Q=!1,lt=!1;if(b){const _t=Mt.get(b);if(_t.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(_t.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(_t.__hasExternalTextures)C.rebindTextures(b,Mt.get(b.texture).__webglTexture,Mt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Tt=b.depthTexture;if(_t.__boundDepthTexture!==Tt){if(Tt!==null&&Mt.has(Tt)&&(b.width!==Tt.image.width||b.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}const Pt=b.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(lt=!0);const Dt=Mt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Dt[F])?k=Dt[F][G]:k=Dt[F],Q=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?k=Mt.get(b).__webglMultisampledFramebuffer:Array.isArray(Dt)?k=Dt[G]:k=Dt,w.copy(b.viewport),L.copy(b.scissor),D=b.scissorTest}else w.copy(ft).multiplyScalar(B).floor(),L.copy(xt).multiplyScalar(B).floor(),D=At;if(G!==0&&(k=lh),St.bindFramebuffer(I.FRAMEBUFFER,k)&&W&&St.drawBuffers(b,k),St.viewport(w),St.scissor(L),St.setScissorTest(D),Q){const _t=Mt.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,_t.__webglTexture,G)}else if(lt){const _t=Mt.get(b.texture),Pt=F;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.__webglTexture,G,Pt)}else if(b!==null&&G!==0){const _t=Mt.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_t.__webglTexture,G)}_=-1},this.readRenderTargetPixels=function(b,F,G,W,k,Q,lt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&lt!==void 0&&(pt=pt[lt]),pt){St.bindFramebuffer(I.FRAMEBUFFER,pt);try{const _t=b.texture,Pt=_t.format,Dt=_t.type;if(!zt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-W&&G>=0&&G<=b.height-k&&I.readPixels(F,G,W,k,Nt.convert(Pt),Nt.convert(Dt),Q)}finally{const _t=E!==null?Mt.get(E).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(b,F,G,W,k,Q,lt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Mt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&lt!==void 0&&(pt=pt[lt]),pt){const _t=b.texture,Pt=_t.format,Dt=_t.type;if(!zt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=b.width-W&&G>=0&&G<=b.height-k){St.bindFramebuffer(I.FRAMEBUFFER,pt);const Tt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Tt),I.bufferData(I.PIXEL_PACK_BUFFER,Q.byteLength,I.STREAM_READ),I.readPixels(F,G,W,k,Nt.convert(Pt),Nt.convert(Dt),0);const Vt=E!==null?Mt.get(E).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,Vt);const Zt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await eu(I,Zt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Tt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Q),I.deleteBuffer(Tt),I.deleteSync(Zt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,F=null,G=0){b.isTexture!==!0&&(Un("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,b=arguments[1]);const W=Math.pow(2,-G),k=Math.floor(b.image.width*W),Q=Math.floor(b.image.height*W),lt=F!==null?F.x:0,pt=F!==null?F.y:0;C.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,lt,pt,k,Q),St.unbindTexture()};const ch=I.createFramebuffer(),hh=I.createFramebuffer();this.copyTextureToTexture=function(b,F,G=null,W=null,k=0,Q=null){b.isTexture!==!0&&(Un("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,b=arguments[1],F=arguments[2],Q=arguments[3]||0,G=null),Q===null&&(k!==0?(Un("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=k,k=0):Q=0);let lt,pt,_t,Pt,Dt,Tt,Vt,Zt,ue;const ce=b.isCompressedTexture?b.mipmaps[Q]:b.image;if(G!==null)lt=G.max.x-G.min.x,pt=G.max.y-G.min.y,_t=G.isBox3?G.max.z-G.min.z:1,Pt=G.min.x,Dt=G.min.y,Tt=G.isBox3?G.min.z:0;else{const Ve=Math.pow(2,-k);lt=Math.floor(ce.width*Ve),pt=Math.floor(ce.height*Ve),b.isDataArrayTexture?_t=ce.depth:b.isData3DTexture?_t=Math.floor(ce.depth*Ve):_t=1,Pt=0,Dt=0,Tt=0}W!==null?(Vt=W.x,Zt=W.y,ue=W.z):(Vt=0,Zt=0,ue=0);const Yt=Nt.convert(F.format),Et=Nt.convert(F.type);let Me;F.isData3DTexture?(C.setTexture3D(F,0),Me=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(C.setTexture2DArray(F,0),Me=I.TEXTURE_2D_ARRAY):(C.setTexture2D(F,0),Me=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const Kt=I.getParameter(I.UNPACK_ROW_LENGTH),Qe=I.getParameter(I.UNPACK_IMAGE_HEIGHT),fn=I.getParameter(I.UNPACK_SKIP_PIXELS),Oe=I.getParameter(I.UNPACK_SKIP_ROWS),jn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ce.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ce.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Dt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Tt);const oe=b.isDataArrayTexture||b.isData3DTexture,We=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){const Ve=Mt.get(b),Ae=Mt.get(F),Le=Mt.get(Ve.__renderTarget),Dr=Mt.get(Ae.__renderTarget);St.bindFramebuffer(I.READ_FRAMEBUFFER,Le.__webglFramebuffer),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,Dr.__webglFramebuffer);for(let Yi=0;Yi<_t;Yi++)oe&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.get(b).__webglTexture,k,Tt+Yi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.get(F).__webglTexture,Q,ue+Yi)),I.blitFramebuffer(Pt,Dt,lt,pt,Vt,Zt,lt,pt,I.DEPTH_BUFFER_BIT,I.NEAREST);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||b.isRenderTargetTexture||Mt.has(b)){const Ve=Mt.get(b),Ae=Mt.get(F);St.bindFramebuffer(I.READ_FRAMEBUFFER,ch),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,hh);for(let Le=0;Le<_t;Le++)oe?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ve.__webglTexture,k,Tt+Le):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ve.__webglTexture,k),We?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ae.__webglTexture,Q,ue+Le):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ae.__webglTexture,Q),k!==0?I.blitFramebuffer(Pt,Dt,lt,pt,Vt,Zt,lt,pt,I.COLOR_BUFFER_BIT,I.NEAREST):We?I.copyTexSubImage3D(Me,Q,Vt,Zt,ue+Le,Pt,Dt,lt,pt):I.copyTexSubImage2D(Me,Q,Vt,Zt,Pt,Dt,lt,pt);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else We?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Me,Q,Vt,Zt,ue,lt,pt,_t,Yt,Et,ce.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Me,Q,Vt,Zt,ue,lt,pt,_t,Yt,ce.data):I.texSubImage3D(Me,Q,Vt,Zt,ue,lt,pt,_t,Yt,Et,ce):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Q,Vt,Zt,lt,pt,Yt,Et,ce.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Q,Vt,Zt,ce.width,ce.height,Yt,ce.data):I.texSubImage2D(I.TEXTURE_2D,Q,Vt,Zt,lt,pt,Yt,Et,ce);I.pixelStorei(I.UNPACK_ROW_LENGTH,Kt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Qe),I.pixelStorei(I.UNPACK_SKIP_PIXELS,fn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Oe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,jn),Q===0&&F.generateMipmaps&&I.generateMipmap(Me),St.unbindTexture()},this.copyTextureToTexture3D=function(b,F,G=null,W=null,k=0){return b.isTexture!==!0&&(Un("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,b=arguments[2],F=arguments[3],k=arguments[4]||0),Un('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,F,G,W,k)},this.initRenderTarget=function(b){Mt.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),St.unbindTexture()},this.resetState=function(){R=0,A=0,E=null,St.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}}const Kl={type:"change"},Aa={type:"start"},sh={type:"end"},Qs=new Rr,jl=new Fi,F0=Math.cos(70*Nc.DEG2RAD),me=new U,Ne=2*Math.PI,ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},go=1e-6;class k0 extends ju{constructor(t,e=null){super(t,e),this.state=ie.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hi.ROTATE,MIDDLE:Hi.DOLLY,RIGHT:Hi.PAN},this.touches={ONE:ci.ROTATE,TWO:ci.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new hn,this._lastTargetPosition=new U,this._quat=new hn().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bl,this._sphericalDelta=new bl,this._scale=1,this._panOffset=new U,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new U,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=B0.bind(this),this._onPointerDown=O0.bind(this),this._onPointerUp=z0.bind(this),this._onContextMenu=Y0.bind(this),this._onMouseWheel=W0.bind(this),this._onKeyDown=V0.bind(this),this._onTouchStart=X0.bind(this),this._onTouchMove=$0.bind(this),this._onMouseDown=H0.bind(this),this._onMouseMove=G0.bind(this),this._interceptControlDown=q0.bind(this),this._interceptControlUp=Z0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Kl),this.update(),this.state=ie.NONE}update(t=null){const e=this.object.position;me.copy(e).sub(this.target),me.applyQuaternion(this._quat),this._spherical.setFromVector3(me),this.autoRotate&&this.state===ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=Ne:i>Math.PI&&(i-=Ne),n<-Math.PI?n+=Ne:n>Math.PI&&(n-=Ne),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(me.setFromSpherical(this._spherical),me.applyQuaternion(this._quatInverse),e.copy(this.target).add(me),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=me.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=me.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Qs.origin.copy(this.object.position),Qs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qs.direction))<F0?this.object.lookAt(this.target):(jl.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qs.intersectPlane(jl,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>go||8*(1-this._lastQuaternion.dot(this.object.quaternion))>go||this._lastTargetPosition.distanceToSquared(this.target)>go?(this.dispatchEvent(Kl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ne/60*this.autoRotateSpeed*t:Ne/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){me.setFromMatrixColumn(e,0),me.multiplyScalar(-t),this._panOffset.add(me)}_panUp(t,e){this.screenSpacePanning===!0?me.setFromMatrixColumn(e,1):(me.setFromMatrixColumn(e,0),me.crossVectors(this.object.up,me)),me.multiplyScalar(t),this._panOffset.add(me)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;me.copy(n).sub(this.target);let r=me.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),n=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=n/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ne*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ne*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ne*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ne*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ne*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ne*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(i,n)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,r=Math.sqrt(i*i+n*n);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),n=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ne*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ne*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,r=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function O0(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function B0(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function z0(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sh),this.state=ie.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function H0(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Hi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ie.DOLLY;break;case Hi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ie.ROTATE}break;case Hi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ie.PAN}break;default:this.state=ie.NONE}this.state!==ie.NONE&&this.dispatchEvent(Aa)}function G0(s){switch(this.state){case ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function W0(s){this.enabled===!1||this.enableZoom===!1||this.state!==ie.NONE||(s.preventDefault(),this.dispatchEvent(Aa),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(sh))}function V0(s){this.enabled!==!1&&this._handleKeyDown(s)}function X0(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case ci.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ie.TOUCH_ROTATE;break;case ci.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ie.TOUCH_PAN;break;default:this.state=ie.NONE}break;case 2:switch(this.touches.TWO){case ci.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ie.TOUCH_DOLLY_PAN;break;case ci.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ie.TOUCH_DOLLY_ROTATE;break;default:this.state=ie.NONE}break;default:this.state=ie.NONE}this.state!==ie.NONE&&this.dispatchEvent(Aa)}function $0(s){switch(this._trackPointer(s),this.state){case ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ie.NONE}}function Y0(s){this.enabled!==!1&&s.preventDefault()}function q0(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Z0(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const xe=40,K0=42,tr=-2.8,er=1024;class j0{container;grid;callbacks;state;geoRenderer=null;renderer=null;scene;camera;controls;terrainGeo;terrainMat;terrainMesh;skirtGeos=null;texCanvas;texCtx;baseReliefCanvas;terrainTexture;contourCache=new Map;lastTextureKey="";lastExaggeration=-1;landmarksGroup;markersGroup;transectGroup;routeGroup;waterGroup;inspectGroup;hoverGroup;measureGroup;transect=null;route=[];markers=[];inspectPoint=null;hoverPoint=null;measureStart=null;measureEnd=null;measureResult=null;emittingMeasure=!1;waterDrops=[];markerHitMeshes=[];dropletGeo;dropletMat;pointerDownPos=null;activePointers=new Set;raycaster=new Ku;resizeObserver;rafId=null;resizeRafId=null;destroyed=!1;constructor(t){this.container=t.container,this.grid=t.grid,this.state={...t.initialState},this.callbacks=t.callbacks,this.texCanvas=document.createElement("canvas"),this.texCanvas.width=er,this.texCanvas.height=er;const e=this.texCanvas.getContext("2d");if(!e)throw new Error("Failed to create 3D texture canvas context");this.texCtx=e,this.baseReliefCanvas=vc(this.grid,.22),this.container.innerHTML="";try{this.initThree()}catch(i){this.renderFallbackMessage(i instanceof Error?i.message:"WebGL unavailable"),this.resizeObserver=new ResizeObserver(()=>{});return}this.resizeObserver=new ResizeObserver(()=>{this.resizeRafId===null&&(this.resizeRafId=requestAnimationFrame(()=>{this.resizeRafId=null,this.resize()}))}),this.resizeObserver.observe(this.container),this.updateTerrainGeometry(),this.rebuildTexture(!0),this.rebuildLandmarks(),this.updateControlsForTool(),this.resize(),this.startLoop()}renderFallbackMessage(t){const e=document.createElement("div");e.style.cssText="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;color:#173B3B;background:#EEF2EF;font-family:Sarabun,sans-serif;",e.innerHTML=`<div style="font-weight:700;font-size:16px;margin-bottom:6px;">ไม่สามารถเปิดมุมมอง 3 มิติ (WebGL) ได้บนอุปกรณ์นี้</div><div style="font-size:13px;color:#566A6A;">กรุณาสลับไปใช้งานมุมมองแผนที่ 2 มิติ (${t})</div>`,this.container.appendChild(e)}initThree(){const t=new N0({antialias:!0,alpha:!1,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.toneMapping=xc,t.toneMappingExposure=1.04;const e=t.domElement;e.className="topo3d-canvas",e.style.width="100%",e.style.height="100%",e.style.display="block",e.style.touchAction="none",e.style.userSelect="none",e.setAttribute("aria-label","แบบจำลองภูมิประเทศ 3 มิติ พื้นที่ศึกษาจังหวัดยะลา"),this.container.appendChild(e),this.renderer=t,this.scene=new wu,this.scene.background=new Ot("#eef3f1"),this.camera=new qe(42,1,.2,320),this.camera.position.set(0,31,41),this.controls=new k0(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.target.set(0,1.8,0),this.controls.minPolarAngle=.14,this.controls.maxPolarAngle=Math.PI*.47,this.controls.minDistance=12,this.controls.maxDistance=95,this.controls.screenSpacePanning=!1,this.controls.touches={ONE:ci.ROTATE,TWO:ci.DOLLY_PAN},this.controls.update();const i=new $u(16317439,8154980,.92);this.scene.add(i);const n=new xl(16775920,1.15);n.position.set(-28,44,-24),this.scene.add(n);const r=new xl(14412542,.32);r.position.set(26,20,28),this.scene.add(r);const o=new $t(new an(xe*1.12,xe*1.12),new Ni({color:"#cbd5e1",transparent:!0,opacity:.45}));o.rotation.x=-Math.PI/2,o.position.y=tr-.04,this.scene.add(o);const a=this.grid.gridSize-1;this.terrainGeo=new an(xe,xe,a,a),this.terrainGeo.rotateX(-Math.PI/2),this.terrainTexture=new vl(this.texCanvas),this.terrainTexture.colorSpace=Fe,this.terrainTexture.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.terrainTexture.wrapS=yi,this.terrainTexture.wrapT=yi,this.terrainMat=new Ue({map:this.terrainTexture,roughness:.86,metalness:.02}),this.terrainMesh=new $t(this.terrainGeo,this.terrainMat),this.scene.add(this.terrainMesh),this.buildSideSkirts(),this.buildNorthIndicator(),this.landmarksGroup=new Ye,this.markersGroup=new Ye,this.transectGroup=new Ye,this.routeGroup=new Ye,this.waterGroup=new Ye,this.inspectGroup=new Ye,this.hoverGroup=new Ye,this.measureGroup=new Ye,this.scene.add(this.landmarksGroup,this.markersGroup,this.transectGroup,this.routeGroup,this.waterGroup,this.inspectGroup,this.hoverGroup,this.measureGroup),this.dropletGeo=new ki(.28,12,10),this.dropletMat=new Ue({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:.5,roughness:.2}),e.addEventListener("pointerdown",this.handlePointerDown),e.addEventListener("pointerup",this.handlePointerUp),e.addEventListener("pointercancel",this.handlePointerCancel)}buildSideSkirts(){const t=this.grid.gridSize,e=()=>{const c=new Float32Array(t*2*3),d=[];for(let f=0;f<t-1;f++){const p=f*2,g=f*2+1,v=(f+1)*2,m=(f+1)*2+1;d.push(p,g,v,v,g,m)}const h=new Se;return h.setAttribute("position",new je(c,3)),h.setIndex(d),h},i=new Ue({color:"#4a403a",roughness:.94,metalness:.04,side:Ze}),n=e(),r=e(),o=e(),a=e();this.skirtGeos={north:n,south:r,west:o,east:a},this.scene.add(new $t(n,i),new $t(r,i),new $t(o,i),new $t(a,i));const l=new $t(new an(xe,xe),new Ue({color:"#332c28",roughness:.98}));l.rotation.x=Math.PI/2,l.position.y=tr,this.scene.add(l)}buildNorthIndicator(){const t=this.createBadgeSprite("N ทิศเหนือ","#173B3B","#ffffff",160,44);t.position.set(0,tr+1.2,-xe*.5-2.4),t.scale.set(5.4,1.5,1),this.scene.add(t)}elevToY(t){const e=Math.max(.5,this.state.verticalExaggeration);return(t-K0)/this.grid.worldSize*xe*1.45*e}worldTo3D(t,e,i=0){const n=(t/this.grid.worldSize-.5)*xe,r=(.5-e/this.grid.worldSize)*xe,o=this.elevToY(ae(t,e))+i;return new U(n,o,r)}threeToWorld(t){const e=(t.x/xe+.5)*this.grid.worldSize,i=(.5-t.z/xe)*this.grid.worldSize;return{x:Math.max(0,Math.min(this.grid.worldSize,e)),y:Math.max(0,Math.min(this.grid.worldSize,i))}}updateTerrainGeometry(){if(!this.renderer||!this.terrainGeo)return;const{gridSize:t,elevations:e}=this.grid,i=this.terrainGeo.attributes.position;for(let n=0;n<t;n++){const r=t-1-n;for(let o=0;o<t;o++){const a=n*t+o,l=e[r*t+o];i.setY(a,this.elevToY(l))}}if(i.needsUpdate=!0,this.terrainGeo.computeVertexNormals(),this.terrainGeo.computeBoundingSphere(),this.skirtGeos){const n=xe*.5,r=(o,a)=>{const l=o.attributes.position;for(let c=0;c<t;c++){const{x:d,z:h,elev:f}=a(c),p=this.elevToY(f);l.setXYZ(c*2,d,p,h),l.setXYZ(c*2+1,d,tr,h)}l.needsUpdate=!0,o.computeVertexNormals()};r(this.skirtGeos.north,o=>({x:(o/(t-1)-.5)*xe,z:-n,elev:e[(t-1)*t+o]})),r(this.skirtGeos.south,o=>({x:(o/(t-1)-.5)*xe,z:n,elev:e[o]})),r(this.skirtGeos.west,o=>({x:-n,z:(.5-o/(t-1))*xe,elev:e[o*t]})),r(this.skirtGeos.east,o=>({x:n,z:(.5-o/(t-1))*xe,elev:e[o*t+(t-1)]}))}this.lastExaggeration=this.state.verticalExaggeration}getContours(t){let e=this.contourCache.get(t);return e||(e=_c(this.grid,t),this.contourCache.set(t,e)),e}getTextureKey(){const t=this.state;return[t.contourInterval,t.showHydrology?1:0,t.showLandforms?1:0,t.showGeology?1:0,Math.round(t.geologyOpacity*100),t.showFaults?1:0,t.showStrikeDip?1:0,t.showLandslideRisk?1:0,this.geoRenderer?1:0].join("|")}rebuildTexture(t=!1){if(!this.renderer)return;const e=this.getTextureKey();if(!t&&e===this.lastTextureKey)return;this.lastTextureKey=e;const i=this.texCtx,n=er,r=er,o=this.grid.worldSize,a=n/o,l=h=>({cx:h.x*a,cy:(o-h.y)*a});i.clearRect(0,0,n,r),i.imageSmoothingEnabled=!0,i.drawImage(this.baseReliefCanvas,0,0,n,r),this.geoRenderer&&(this.state.showGeology||this.state.showLandslideRisk)&&this.geoRenderer.paintGeologyOnTextureCanvas(i,n,r,this.state,this.grid),i.save(),i.strokeStyle="rgba(30, 41, 59, 0.12)",i.lineWidth=1,i.beginPath();for(let h=500;h<o;h+=500){const f=h*a,p=(o-h)*a;i.moveTo(f,0),i.lineTo(f,r),i.moveTo(0,p),i.lineTo(n,p)}i.stroke(),i.restore();const c=this.getContours(this.state.contourInterval),d=this.state.showGeology||this.state.showLandslideRisk;i.save(),i.lineCap="round",i.strokeStyle=d?"rgba(30, 18, 8, 0.56)":"rgba(102, 62, 28, 0.55)",i.lineWidth=1.25,i.beginPath();for(const h of c)if(!h.isIndex)for(const f of h.segments)i.moveTo(f.x1*a,(o-f.y1)*a),i.lineTo(f.x2*a,(o-f.y2)*a);i.stroke(),i.strokeStyle=d?"rgba(20, 12, 6, 0.88)":"rgba(78, 42, 16, 0.86)",i.lineWidth=2.6,i.beginPath();for(const h of c)if(h.isIndex)for(const f of h.segments)i.moveTo(f.x1*a,(o-f.y1)*a),i.lineTo(f.x2*a,(o-f.y2)*a);if(i.stroke(),i.restore(),this.state.showLandforms){i.save(),i.strokeStyle="rgba(146, 54, 34, 0.88)",i.lineWidth=3.2,i.setLineDash([12,9]);for(const h of this.grid.ridges)i.beginPath(),h.points.forEach((f,p)=>{const g=l(f);p===0?i.moveTo(g.cx,g.cy):i.lineTo(g.cx,g.cy)}),i.stroke();i.restore()}if(this.state.showHydrology){i.save(),i.lineCap="round",i.lineJoin="round";for(const h of this.grid.streams){if(h.points.length<2)continue;const f=h.points.map(l);i.beginPath(),f.forEach((p,g)=>g===0?i.moveTo(p.cx,p.cy):i.lineTo(p.cx,p.cy)),i.strokeStyle="rgba(255, 255, 255, 0.88)",i.lineWidth=h.isMain?10:7,i.stroke(),i.strokeStyle=h.isMain?"#0284c7":"#2563eb",i.lineWidth=h.isMain?6:4,i.stroke()}i.restore()}this.geoRenderer&&(this.state.showFaults||this.state.showStrikeDip)&&(i.save(),this.geoRenderer.paintStructuralSymbols(i,n,r,o,this.state,l),i.restore()),this.terrainTexture.needsUpdate=!0}clearGroup(t){for(;t.children.length>0;){const e=t.children[0];t.remove(e),e.traverse(i=>{if(i instanceof $t||i instanceof no){if(i.geometry&&i.geometry!==this.dropletGeo&&i.geometry.dispose(),i.material&&i.material!==this.dropletMat){const n=Array.isArray(i.material)?i.material:[i.material];for(const r of n)r.dispose()}}else i instanceof pl&&(i.material.map&&i.material.map.dispose(),i.material.dispose())})}}createBadgeSprite(t,e,i,n=256,r=64){const o=document.createElement("canvas");o.width=n,o.height=r;const a=o.getContext("2d"),l=r*.36;a.fillStyle=e,a.strokeStyle="#ffffff",a.lineWidth=4,a.beginPath(),a.moveTo(l+2,2),a.arcTo(n-2,2,n-2,r-2,l),a.arcTo(n-2,r-2,2,r-2,l),a.arcTo(2,r-2,2,2,l),a.arcTo(2,2,n-2,2,l),a.closePath(),a.fill(),a.stroke(),a.font=`700 ${Math.round(r*.46)}px 'Sarabun', system-ui, sans-serif`,a.fillStyle=i,a.textAlign="center",a.textBaseline="middle",a.fillText(t,n*.5,r*.52);const c=new vl(o);c.colorSpace=Fe;const d=new Xc({map:c,transparent:!0,depthTest:!1}),h=new pl(d);return h.renderOrder=20,h}rebuildLandmarks(){if(this.renderer&&(this.clearGroup(this.landmarksGroup),!!this.state.showLandmarks))for(const t of this.grid.landmarks){const e=this.worldTo3D(t.x,t.y,.05),i=t.category==="peak"?1.8:1.5,n=t.category==="village"?"#0f766e":t.category==="shelter"?"#1d4ed8":t.category==="peak"?"#92400e":"#0284c7",r=new $t(new sn(.06,.06,i,8),new Ni({color:"#ffffff"}));r.position.set(e.x,e.y+i*.5,e.z),this.landmarksGroup.add(r);const o=new $t(new ki(.28,12,10),new Ue({color:n,roughness:.35}));o.position.set(e.x,e.y+i,e.z),this.landmarksGroup.add(o);const a=this.createBadgeSprite(t.shortLabel,n,"#ffffff",320,56);a.position.set(e.x,e.y+i+.95,e.z),a.scale.set(5.4,.96,1),this.landmarksGroup.add(a)}}rebuildMarkers(){if(this.renderer){this.clearGroup(this.markersGroup),this.markerHitMeshes=[];for(const t of this.markers){const e=this.worldTo3D(t.x,t.y,.08),i=t.selected?2.8:2.2,n=new $t(new sn(.09,.09,i,10),new Ni({color:"#ffffff"}));n.position.set(e.x,e.y+i*.5,e.z),this.markersGroup.add(n);const r=new $t(new ki(t.selected?.62:.48,16,14),new Ue({color:t.color,emissive:t.color,emissiveIntensity:t.selected?.45:.18,roughness:.25}));if(r.position.set(e.x,e.y+i,e.z),this.markersGroup.add(r),this.markerHitMeshes.push({mesh:r,marker:t}),t.selected){const c=new $t(new Sr(.75,1.08,24),new Ni({color:t.color,side:Ze,transparent:!0,opacity:.85}));c.rotation.x=-Math.PI/2,c.position.set(e.x,e.y+.12,e.z),this.markersGroup.add(c)}const o=t.label.trim(),a=t.badge&&!o.startsWith(t.badge)?`${t.badge} ${o}`:o,l=this.createBadgeSprite(a,t.color,"#ffffff",300,58);l.position.set(e.x,e.y+i+1.15,e.z),l.scale.set(5.4,1.05,1),this.markersGroup.add(l)}}}rebuildTransect(){if(!this.renderer||(this.clearGroup(this.transectGroup),!this.transect))return;const{start:t,end:e}=this.transect;if(Math.hypot(e.x-t.x,e.y-t.y)<20)return;const n=96,r=[];for(let d=0;d<=n;d++){const h=d/n,f=t.x+(e.x-t.x)*h,p=t.y+(e.y-t.y)*h;r.push(this.worldTo3D(f,p,.22))}const o=new ra(r),a=new gs(o,n,.14,8,!1),l=new Ue({color:"#7c3aed",emissive:"#6d28d9",emissiveIntensity:.35,roughness:.3});this.transectGroup.add(new $t(a,l));const c=[{pt:t,label:"A"},{pt:e,label:"B"}];for(const d of c){const h=this.worldTo3D(d.pt.x,d.pt.y,.08),f=2.6,p=new $t(new sn(.1,.1,f,10),new Ue({color:"#7c3aed",emissive:"#5b21b6",emissiveIntensity:.3}));p.position.set(h.x,h.y+f*.5,h.z),this.transectGroup.add(p);const g=this.createBadgeSprite(d.label,"#7c3aed","#ffffff",96,96);g.position.set(h.x,h.y+f+.65,h.z),g.scale.set(1.65,1.65,1),this.transectGroup.add(g)}}rebuildRoute(){if(this.renderer&&(this.clearGroup(this.routeGroup),this.route.length!==0)){if(this.route.length>=2)for(let t=0;t<this.route.length-1;t++){const e=this.route[t],i=this.route[t+1],n=Math.hypot(i.x-e.x,i.y-e.y),r=Math.max(4,Math.ceil(n/45));for(let o=0;o<r;o++){const a=o/r,l=(o+1)/r,c=e.x+(i.x-e.x)*a,d=e.y+(i.y-e.y)*a,h=e.x+(i.x-e.x)*l,f=e.y+(i.y-e.y)*l,p=Math.hypot(h-c,f-d)||1,g=ae(c,d),v=ae(h,f),m=Math.atan(Math.abs(v-g)/p)*180/Math.PI,u=Pe((c+h)*.5,(d+f)*.5).slopeDeg,S=Math.max(m,u*.88),T=hs(S),M=this.worldTo3D(c,d,.28),P=this.worldTo3D(h,f,.28),R=new Zc(M,P),A=new $t(new gs(R,2,.16,6,!1),new Ue({color:T,emissive:T,emissiveIntensity:.25,roughness:.35}));this.routeGroup.add(A)}}this.route.forEach((t,e)=>{const i=this.worldTo3D(t.x,t.y,.34),n=e===0,r=e===this.route.length-1&&this.route.length>1,o=n?"#0f766e":r?"#2563eb":"#1e293b",a=new $t(new ki(n||r?.38:.26,12,10),new Ue({color:o,roughness:.3}));a.position.copy(i),this.routeGroup.add(a)})}}rebuildInspect(){if(!this.renderer||(this.clearGroup(this.inspectGroup),!this.inspectPoint))return;const t=this.worldTo3D(this.inspectPoint.x,this.inspectPoint.y,.08),e=2,i=new $t(new Sr(.45,.72,24),new Ni({color:"#0f766e",side:Ze}));i.rotation.x=-Math.PI/2,i.position.set(t.x,t.y+.08,t.z),this.inspectGroup.add(i);const n=new $t(new sn(.07,.07,e,8),new Ni({color:"#2E7770"}));n.position.set(t.x,t.y+e*.5,t.z),this.inspectGroup.add(n);const r=new $t(new ki(.32,14,12),new Ue({color:"#2E7770",emissive:"#173B3B",emissiveIntensity:.35}));r.position.set(t.x,t.y+e,t.z),this.inspectGroup.add(r)}rebuildHover(){if(!this.renderer||(this.clearGroup(this.hoverGroup),!this.hoverPoint))return;const t=this.worldTo3D(this.hoverPoint.x,this.hoverPoint.y,.42),e=new $t(new ki(.42,16,14),new Ue({color:"#f97316",emissive:"#ea580c",emissiveIntensity:.65,roughness:.2}));e.position.copy(t),this.hoverGroup.add(e);const i=new Se().setFromPoints([this.worldTo3D(this.hoverPoint.x,this.hoverPoint.y,.04),t]),n=new no(i,new sa({color:"#f97316"}));this.hoverGroup.add(n)}rebuildMeasure(){if(!this.renderer||(this.clearGroup(this.measureGroup),!this.measureStart))return;const t=(e,i)=>{const n=this.worldTo3D(e.x,e.y,.08),r=2.4,o=new $t(new sn(.09,.09,r,10),new Ue({color:"#173B3B",roughness:.4}));o.position.set(n.x,n.y+r*.5,n.z),this.measureGroup.add(o);const a=this.createBadgeSprite(i,"#173B3B","#FDEBC8",96,96);a.position.set(n.x,n.y+r+.55,n.z),a.scale.set(1.5,1.5,1),this.measureGroup.add(a)};if(t(this.measureStart,"1"),this.measureEnd&&(t(this.measureEnd,"2"),Math.hypot(this.measureEnd.x-this.measureStart.x,this.measureEnd.y-this.measureStart.y)>=10)){const n=[];for(let v=0;v<=64;v++){const m=v/64,u=this.measureStart.x+(this.measureEnd.x-this.measureStart.x)*m,S=this.measureStart.y+(this.measureEnd.y-this.measureStart.y)*m;n.push(this.worldTo3D(u,S,.26))}const r=new ra(n),o=new gs(r,64,.13,8,!1),a=new Ue({color:"#D8A44A",emissive:"#9A580A",emissiveIntensity:.28,roughness:.35});this.measureGroup.add(new $t(o,a));const l=this.measureResult??cs(this.measureStart,this.measureEnd),c=(this.measureStart.x+this.measureEnd.x)*.5,d=(this.measureStart.y+this.measureEnd.y)*.5,h=this.worldTo3D(c,d,2.5),f=l.deltaElevM>=0?"+":"",p=`${Math.round(l.horizontalDistM).toLocaleString("th-TH")} ม. • Δ${f}${Math.round(l.deltaElevM)} ม.`,g=this.createBadgeSprite(p,"#173B3B","#FDEBC8",320,56);g.position.copy(h),g.scale.set(5.4,.96,1),this.measureGroup.add(g)}}rebuildWaterDropGeometries(){if(this.renderer)for(const t of this.waterDrops){const e=t.path.map(i=>this.worldTo3D(i.x,i.y,.16));t.line.geometry.dispose(),t.line.geometry=new Se().setFromPoints(e)}}rebuildAllOverlays(){this.rebuildLandmarks(),this.rebuildMarkers(),this.rebuildTransect(),this.rebuildRoute(),this.rebuildInspect(),this.rebuildHover(),this.rebuildMeasure(),this.rebuildWaterDropGeometries()}updateControlsForTool(){if(!this.renderer||!this.controls)return;const t=this.state.activeTool,e=this.renderer.domElement;t==="pan"?(this.controls.mouseButtons.LEFT=Hi.PAN,this.controls.touches.ONE=ci.PAN,e.style.cursor="grab"):(this.controls.mouseButtons.LEFT=Hi.ROTATE,this.controls.touches.ONE=ci.ROTATE,e.style.cursor=t==="measure"||t==="route"||t==="water_drop"?"crosshair":"default")}sampleDropAtDist(t,e){for(let i=1;i<t.cumDist.length;i++)if(t.cumDist[i]>=e){const n=t.cumDist[i-1],r=t.cumDist[i],o=(e-n)/(r-n||1);return{x:t.path[i-1].x+(t.path[i].x-t.path[i-1].x)*o,y:t.path[i-1].y+(t.path[i].y-t.path[i-1].y)*o}}return t.path[t.path.length-1]}animateWaterDrops(t){for(const i of this.waterDrops){const n=(t-i.startTime)/1e3,r=Math.max(100,i.totalDist),o=i.droplets.length;for(let a=0;a<o;a++){const l=(n*420+a*r/o)%r,c=this.sampleDropAtDist(i,l),d=this.worldTo3D(c.x,c.y,.34);i.droplets[a].position.copy(d)}}}setState(t){const e=Math.abs(t.verticalExaggeration-this.lastExaggeration)>1e-4,i=t.showLandmarks!==this.state.showLandmarks;this.state={...t},this.renderer&&(this.updateControlsForTool(),e?(this.updateTerrainGeometry(),this.rebuildAllOverlays()):i&&this.rebuildLandmarks(),this.rebuildTexture(!1))}setGeoRenderer(t){this.geoRenderer=t,this.rebuildTexture(!0)}setTransect(t){this.transect=t?{start:{...t.start},end:{...t.end}}:null,this.rebuildTransect()}setRoute(t){this.route=t.map(e=>({...e})),this.rebuildRoute()}setMarkers(t){this.markers=t.map(e=>({...e})),this.rebuildMarkers()}setInspectPoint(t){this.inspectPoint=t?{...t}:null,this.rebuildInspect()}setHoverPoint(t){this.hoverPoint=t?{...t}:null,this.rebuildHover()}setMeasure(t){this.emittingMeasure||(t?(this.measureStart={...t.start},this.measureEnd={...t.end},this.measureResult={...t,start:{...t.start},end:{...t.end}}):(this.measureStart=null,this.measureEnd=null,this.measureResult=null),this.rebuildMeasure())}emitMeasure(t){this.emittingMeasure=!0;try{this.callbacks.onMeasureChange?.(t?{...t,start:{...t.start},end:{...t.end}}:null)}finally{this.emittingMeasure=!1}}clearMeasure(){this.measureStart=null,this.measureEnd=null,this.measureResult=null,this.rebuildMeasure()}zoomBy(t){if(!this.renderer||t<=0)return;const e=new U().subVectors(this.camera.position,this.controls.target),i=e.length();if(i<1e-4)return;const n=Nc.clamp(i*t,this.controls.minDistance,this.controls.maxDistance);e.setLength(n),this.camera.position.copy(this.controls.target).add(e),this.controls.update()}zoomIn(){this.zoomBy(.78)}zoomOut(){this.zoomBy(1.28)}addWaterDrop(t){if(!this.renderer)return;const e={x:Math.max(0,Math.min(this.grid.worldSize,t.x)),y:Math.max(0,Math.min(this.grid.worldSize,t.y))},i=performance.now(),n=this.waterDrops[this.waterDrops.length-1];if(n&&i-n.startTime<250&&Math.hypot(n.start.x-e.x,n.start.y-e.y)<12)return;const r=tc(e);if(r.length<2)return;const o=[0];let a=0;for(let g=1;g<r.length;g++)a+=Math.hypot(r[g].x-r[g-1].x,r[g].y-r[g-1].y),o.push(a);if(this.waterDrops.length>=10){const g=this.waterDrops.shift();this.waterGroup.remove(g.line),g.line.geometry.dispose(),g.line.material.dispose();for(const v of g.droplets)this.waterGroup.remove(v)}const l=r.map(g=>this.worldTo3D(g.x,g.y,.16)),c=new Se().setFromPoints(l),d=new sa({color:"#0ea5e9"}),h=new no(c,d);this.waterGroup.add(h);const f=Math.max(1,Math.min(3,Math.floor(a/520)+1)),p=[];for(let g=0;g<f;g++){const v=new $t(this.dropletGeo,this.dropletMat);v.position.copy(l[0]),this.waterGroup.add(v),p.push(v)}this.waterDrops.push({start:e,path:r,cumDist:o,totalDist:a,startTime:i,line:h,droplets:p})}clearWaterDrops(){if(this.renderer){for(const t of this.waterDrops){this.waterGroup.remove(t.line),t.line.geometry.dispose(),t.line.material.dispose();for(const e of t.droplets)this.waterGroup.remove(e)}this.waterDrops=[]}}resetCamera(){this.renderer&&(this.camera.position.set(0,31,41),this.controls.target.set(0,1.8,0),this.controls.update())}resize(){if(this.destroyed||!this.renderer)return;const t=this.container.getBoundingClientRect(),e=Math.floor(t.width),i=Math.floor(t.height);e<4||i<4||(this.camera.aspect=e/i,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,i,!1),this.controls.update(),this.renderer.render(this.scene,this.camera))}destroy(){if(this.destroyed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.resizeRafId!==null&&(cancelAnimationFrame(this.resizeRafId),this.resizeRafId=null),this.resizeObserver.disconnect(),this.renderer){const t=this.renderer.domElement;t.removeEventListener("pointerdown",this.handlePointerDown),t.removeEventListener("pointerup",this.handlePointerUp),t.removeEventListener("pointercancel",this.handlePointerCancel),this.clearWaterDrops(),this.clearGroup(this.landmarksGroup),this.clearGroup(this.markersGroup),this.clearGroup(this.transectGroup),this.clearGroup(this.routeGroup),this.clearGroup(this.inspectGroup),this.clearGroup(this.hoverGroup),this.clearGroup(this.measureGroup),this.terrainGeo.dispose(),this.terrainMat.dispose(),this.terrainTexture.dispose(),this.dropletGeo.dispose(),this.dropletMat.dispose(),this.skirtGeos&&(this.skirtGeos.north.dispose(),this.skirtGeos.south.dispose(),this.skirtGeos.west.dispose(),this.skirtGeos.east.dispose()),this.controls.dispose(),this.renderer.dispose(),t.parentElement===this.container&&this.container.removeChild(t),this.renderer=null}}handlePointerDown=t=>{this.activePointers.add(t.pointerId),this.activePointers.size===1?this.pointerDownPos={id:t.pointerId,x:t.clientX,y:t.clientY,time:performance.now()}:this.pointerDownPos=null};handlePointerCancel=t=>{this.activePointers.delete(t.pointerId),this.pointerDownPos?.id===t.pointerId&&(this.pointerDownPos=null)};handlePointerUp=t=>{this.activePointers.delete(t.pointerId);const e=this.pointerDownPos;if(this.pointerDownPos=null,!e||e.id!==t.pointerId||!this.renderer)return;const i=Math.hypot(t.clientX-e.x,t.clientY-e.y),n=performance.now()-e.time;if(i>=6||n>500)return;const o=this.renderer.domElement.getBoundingClientRect();if(o.width<=0||o.height<=0)return;const a=new dt((t.clientX-o.left)/o.width*2-1,-((t.clientY-o.top)/o.height)*2+1);this.raycaster.setFromCamera(a,this.camera);const l=this.state.activeTool;if(l==="pick_site"&&this.markerHitMeshes.length>0){const h=this.markerHitMeshes.map(p=>p.mesh),f=this.raycaster.intersectObjects(h,!1);if(f.length>0){const p=this.markerHitMeshes.find(g=>g.mesh===f[0].object);if(p){const g={x:p.marker.x,y:p.marker.y};this.setInspectPoint(g),this.callbacks.onPickSite?.(p.marker.id,g);return}}}const c=this.raycaster.intersectObject(this.terrainMesh,!1);if(c.length===0)return;const d=this.threeToWorld(c[0].point);if(l!=="pan"){if(l==="measure"){!this.measureStart||this.measureEnd?(this.measureStart=d,this.measureEnd=null,this.measureResult=null,this.rebuildMeasure(),this.emitMeasure(null)):(this.measureEnd=d,this.measureResult=cs(this.measureStart,this.measureEnd),this.rebuildMeasure(),this.emitMeasure(this.measureResult));return}if(l==="inspect")this.setInspectPoint(d),this.callbacks.onInspectPoint?.(d);else if(l==="water_drop")this.addWaterDrop(d),this.callbacks.onWaterDrop?.(d);else if(l==="pick_site"){let h=null,f=320;for(const p of this.markers){const g=Math.hypot(d.x-p.x,d.y-p.y);g<f&&(f=g,h=p)}if(h){const p={x:h.x,y:h.y};this.setInspectPoint(p),this.callbacks.onPickSite?.(h.id,p)}else this.setInspectPoint(d),this.callbacks.onPickSite?.(null,d)}else if(l==="route"){let h=d,f=260;for(const g of vs){if(g.category!=="village"&&g.category!=="shelter")continue;const v=Math.hypot(d.x-g.x,d.y-g.y);v<f&&(f=v,h={x:g.x,y:g.y})}const p=this.route[this.route.length-1];if(!p||Math.hypot(p.x-h.x,p.y-h.y)>25){const g=[...this.route,h];this.setRoute(g),this.callbacks.onRouteChange?.(g)}}else this.setInspectPoint(d),this.callbacks.onInspectPoint?.(d)}};startLoop(){const t=e=>{if(this.destroyed||!this.renderer||(this.rafId=requestAnimationFrame(t),this.container.offsetParent===null))return;this.waterDrops.length>0&&this.animateWaterDrops(e),this.controls.update();const i=new dt;this.renderer.getSize(i),i.x>0&&i.y>0&&this.renderer.render(this.scene,this.camera)};this.rafId=requestAnimationFrame(t)}}function et(s){const t=document.getElementById(s);if(!t)throw new Error(`Missing required DOM element #${s}`);return t}function J0(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const Jl="yala_map_large_text_v1",Ql={contourInterval:20,showContourLabels:!0,showHydrology:!0,showLandforms:!0,showLandmarks:!0,showGeology:!1,geologyOpacity:.65,showFaults:!0,showStrikeDip:!1,showLandslideRisk:!1,verticalExaggeration:1.8};class Q0{grid=ph();geoOverlay=new zh(Ui);state;currentTransect=zi[0].transect;currentRoute=[];currentSection=null;currentMeasure=null;activeWaterDropCount=0;lastInspectPoint=null;activeChartTab="profile";lastActiveMission="mission1";roleMode="student";presentationMode=!1;prePresentationSidebarCollapsed=!1;syncHoverEnabled=!0;drawerHeightPx=216;desktopSidebarCollapsed=!1;topo2d;topo3d=null;profileChart;geoCrossSection;studentGuide;lessonController;teacherPanel;appShell=et("app");statusAnnouncerEl=et("app-status-announcer");workspaceBody=et("workspace-body");mapColumn=et("map-column");viewportStage=et("viewport-stage");chartDrawer=et("chart-drawer");chartResizeHandle=et("chart-resize-handle");chartHintEl=et("chart-context-hint");liveTelemetryEl=et("live-telemetry");activeToolTextEl=et("active-tool-text");btnToolInlineAction=et("btn-tool-inline-action");badge2dMetaEl=et("badge-2d-meta");badge3dVeEl=et("badge-3d-ve");sidebarEl=et("inspector-sidebar");sidebarScrimEl=et("sidebar-scrim");btnToggleSidebar=et("btn-toggle-sidebar");btnQuickGeo=et("btn-quick-geo");btnFullscreen=et("btn-fullscreen");btnPresentationMode=et("btn-presentation-mode");presentationExitBar=et("presentation-exit-bar");presentationLessonLabelEl=et("presentation-lesson-label");studentPanelWrapEl=et("student-panel-wrap");teacherPanelHostEl=et("teacher-panel-host");pblSidebarTabBtn=document.querySelector('[data-sidebar-tab="pbl"]');geoLegendEl=et("geo-legend-container");pointInspectorEl=et("point-inspector-container");inspectEmptyStateEl=et("inspect-empty-state");measureResultCardEl=et("measure-result-card");measureResultBodyEl=et("measure-result-body");studioDialog=et("studio-dialog");helpDialog=et("help-dialog");confirmDialog=et("confirm-dialog");confirmTitleEl=et("confirm-dialog-title");confirmMessageEl=et("confirm-dialog-message");btnConfirmCancel=et("btn-confirm-cancel");btnConfirmOk=et("btn-confirm-ok");constructor(){const t=window.innerWidth<640,e=window.innerWidth>=640&&window.innerWidth<1024;this.state={viewMode:t?"2d":"split",activeMission:"explore",activeTool:"inspect",...Ql},this.restorePreferences(),(t||e&&window.innerHeight<720)&&(this.chartDrawer.dataset.collapsed="true",et("btn-collapse-chart").setAttribute("aria-expanded","false")),t||e?(this.sidebarEl.inert=!0,this.btnToggleSidebar.setAttribute("aria-expanded","false")):(this.sidebarEl.inert=!1,this.btnToggleSidebar.setAttribute("aria-expanded","true")),this.viewportStage.dataset.viewMode=this.state.viewMode;const i=o=>({onInspectPoint:a=>this.handleInspectPoint(a,!1),onPointerHover:a=>this.handlePointerHover(a),onTransectChange:a=>this.setTransect(a),onRouteChange:a=>this.handleRouteFromMap(a),onWaterDrop:a=>this.handleWaterDrop(a,o),onPickSite:(a,l)=>this.handlePickSite(a,l),onMeasureChange:a=>this.handleMeasureFromMap(a,o)});this.topo2d=new ds({container:et("topo2d-container"),grid:this.grid,initialState:{...this.state},callbacks:i("2d")}),this.topo2d.setGeoRenderer(this.geoOverlay);const n=document.getElementById("loading-2d");n&&(n.hidden=!0);try{this.topo3d=new j0({container:et("topo3d-container"),grid:this.grid,initialState:{...this.state},callbacks:i("3d")}),this.topo3d.setGeoRenderer(this.geoOverlay)}catch(o){console.warn("3D WebGL initialization failed, falling back to 2D:",o),this.topo3d=null,et("webgl-fallback").hidden=!1}finally{const o=document.getElementById("loading-3d");o&&(o.hidden=!0)}this.profileChart=new Xh({container:et("profile-chart-container"),onHoverDist:(o,a)=>this.handleProfileHover(o,a)}),this.geoCrossSection=new Oh(et("geo-cross-section-container"),Ui,o=>this.handleSubsurfaceHover(o));const r={getState:()=>({...this.state}),patchState:o=>this.patchState(o),setMissionMarkers:o=>{this.topo2d.setMarkers(o),this.topo3d?.setMarkers(o)},setTransect:o=>{o&&this.setTransect(o)},setRoute:o=>{this.setRoute(o,!1)},clearWaterDrops:()=>{this.clearAllWaterDrops()},focusPoint:o=>{this.handleInspectPoint(o,!1)},confirmAction:(o,a,l)=>this.confirmAction(o,a,l)};this.studentGuide=new jh(et("tab-panel-pbl"),r,Ui),this.lessonController=new Hh({getState:()=>({...this.state}),patchState:o=>this.patchState(o),setMission:(o,a=!1)=>this.setMission(o,a),setMissionMarkers:o=>{this.topo2d.setMarkers(o),this.topo3d?.setMarkers(o)},setTransect:o=>this.setTransect(o),setRoute:(o,a=!0)=>this.setRoute(o,a),addWaterDrop:o=>{this.activeWaterDropCount+=1,this.topo2d.addWaterDrop(o),this.topo3d?.addWaterDrop(o),this.studentGuide.setWaterDropCount(this.activeWaterDropCount),this.updateActiveToolPill()},clearWaterDrops:()=>this.clearAllWaterDrops(),focusPoint:o=>this.handleInspectPoint(o,!1),setChartTab:(o,a=!0)=>this.setChartTab(o,a),enterPresentationMode:()=>this.setPresentationMode(!0),isPresentationMode:()=>this.presentationMode}),this.teacherPanel=new Ha(this.teacherPanelHostEl,this.lessonController),this.geoLegendEl.innerHTML=this.geoOverlay.renderLegendHTML(null),this.bindUIControls(),this.bindResizeHandle(),this.bindKeyboardNavigation(),this.syncControlsToState(),this.setRoleMode("student",!1),this.setTransect(this.currentTransect),this.updateActiveToolPill(),requestAnimationFrame(()=>{this.resizeAllViews()})}restorePreferences(){try{const t=localStorage.getItem(Jl)==="true";et("toggle-large-text").checked=t,t?document.documentElement.dataset.textScale="large":delete document.documentElement.dataset.textScale}catch{}}confirmAction(t,e,i="ยืนยัน"){return new Promise(n=>{this.confirmTitleEl.textContent=t,this.confirmMessageEl.textContent=e,this.btnConfirmOk.textContent=i;const r=()=>{this.btnConfirmOk.removeEventListener("click",o),this.btnConfirmCancel.removeEventListener("click",a),this.confirmDialog.removeEventListener("cancel",a)},o=()=>{r(),this.confirmDialog.close("ok"),n(!0)},a=l=>{l?.preventDefault(),r(),this.confirmDialog.open&&this.confirmDialog.close("cancel"),n(!1)};this.btnConfirmOk.addEventListener("click",o),this.btnConfirmCancel.addEventListener("click",a),this.confirmDialog.addEventListener("cancel",a),this.confirmDialog.open||this.confirmDialog.showModal(),this.btnConfirmCancel.focus()})}patchState(t){const e=this.state.viewMode;this.state={...this.state,...t},this.topo2d.setState({...this.state}),this.topo3d?.setState({...this.state}),this.syncControlsToState(),this.updateActiveToolPill(),this.studentGuide.syncState(this.state),this.teacherPanel.syncState(this.state,this.presentationMode),t.viewMode&&t.viewMode!==e&&(this.viewportStage.dataset.viewMode=this.state.viewMode,requestAnimationFrame(()=>{this.topo2d.resize(),this.topo3d?.resize()}))}announceStatus(t){this.statusAnnouncerEl.textContent="",requestAnimationFrame(()=>{this.statusAnnouncerEl.textContent=t})}setRoleMode(t,e=!0){const i=this.roleMode!==t;this.roleMode=t,this.appShell.dataset.role=t,document.querySelectorAll("[data-role-switch]").forEach(n=>{const r=n.dataset.roleSwitch===t;n.classList.toggle("is-active",r),n.setAttribute("aria-pressed",String(r))}),this.btnPresentationMode.hidden=t!=="teacher",this.studentPanelWrapEl.hidden=t==="teacher",this.teacherPanelHostEl.hidden=t!=="teacher",this.pblSidebarTabBtn&&(this.pblSidebarTabBtn.textContent=t==="teacher"?"คู่มือครู":"บทเรียน"),t!=="teacher"&&this.presentationMode&&this.setPresentationMode(!1),this.teacherPanel.syncState(this.state,this.presentationMode),i&&e&&this.announceStatus(t==="teacher"?"สลับเป็นโหมดครูผู้สอนแล้ว":"สลับเป็นโหมดนักเรียนแล้ว")}setPresentationMode(t){t&&this.roleMode!=="teacher"&&this.setRoleMode("teacher",!1),this.presentationMode!==t&&(t&&(this.prePresentationSidebarCollapsed=this.desktopSidebarCollapsed),this.presentationMode=t,this.appShell.dataset.presentation=String(t),this.presentationExitBar.hidden=!t,this.btnPresentationMode.setAttribute("aria-pressed",String(t)),this.updatePresentationLabel(),t?(this.sidebarEl.classList.remove("is-drawer-open"),this.sidebarScrimEl.hidden=!0,this.sidebarEl.inert=!0,this.btnToggleSidebar.setAttribute("aria-expanded","false"),this.announceStatus("เข้าสู่โหมดนำเสนอสำหรับโปรเจกเตอร์ กดปุ่มออกจากโหมดนำเสนอหรือปุ่ม Escape เพื่อกลับ"),requestAnimationFrame(()=>{et("btn-exit-presentation").focus()})):(this.isDesktopLayout()?this.setSidebarOpen(!this.prePresentationSidebarCollapsed):this.setSidebarOpen(!1),this.announceStatus("ออกจากโหมดนำเสนอแล้ว"),this.roleMode==="teacher"&&requestAnimationFrame(()=>{this.btnPresentationMode.focus()})),this.teacherPanel.syncState(this.state,this.presentationMode),requestAnimationFrame(()=>this.resizeAllViews()),window.setTimeout(()=>this.resizeAllViews(),200))}updatePresentationLabel(){this.presentationLessonLabelEl.textContent=`โหมดนำเสนอ • ${Ha.getLessonSummaryTitle(this.state.activeMission)}`}setPrimaryNavActive(t){document.querySelectorAll("[data-nav]").forEach(e=>{const i=e.dataset.nav===t;e.classList.toggle("is-active",i),e.setAttribute("aria-selected",String(i))})}setMission(t,e=!1){t!=="explore"&&(this.lastActiveMission=t),document.querySelectorAll("[data-mission]").forEach(i=>{const n=i.dataset.mission===t;i.classList.toggle("is-active",n),i.setAttribute("aria-selected",String(n))}),this.setPrimaryNavActive(t==="explore"?"explore":"missions"),this.setSidebarTab("pbl"),t==="mission3"?this.setChartTab("subsurface",window.innerWidth>=640):this.setChartTab("profile",!1),this.studentGuide.setMission(t,e),this.teacherPanel.syncState(this.state,this.presentationMode),this.updatePresentationLabel(),this.resizeAllViews()}setTransect(t){if(this.currentTransect={start:{...t.start},end:{...t.end}},this.topo2d.setTransect(this.currentTransect),this.topo3d?.setTransect(this.currentTransect),this.currentSection=Ui.sampleSubsurfaceCrossSection(this.currentTransect.start,this.currentTransect.end,120),this.geoCrossSection.update(this.currentSection,null),!(this.state.activeMission==="mission1"&&this.currentRoute.length>=2)){const e=Na(this.currentTransect.start,this.currentTransect.end,120);this.profileChart.update(e,"ภาพตัดขวางภูมิประเทศตามแนว A → B"),this.chartHintEl.textContent="แนวตัดขวาง A–B (ลากจุด A หรือ B บนแผนที่ 2D เพื่อเปลี่ยนแนว)"}}setRoute(t,e=!0){if(this.currentRoute=t.map(i=>({x:i.x,y:i.y})),this.topo2d.setRoute(this.currentRoute),this.topo3d?.setRoute(this.currentRoute),this.currentRoute.length>=2){const i=Ii(this.currentRoute);this.profileChart.update(i.samples,`โปรไฟล์ความสูงและความลาดชันเส้นทางอพยพ (${Math.round(i.totalDistM).toLocaleString("th-TH")} ม.)`),this.chartHintEl.textContent="กำลังแสดงความลาดชันตามเส้นทางอพยพ (สีแดง = ชัน > 22°)"}else{const i=Na(this.currentTransect.start,this.currentTransect.end,120);this.profileChart.update(i,"ภาพตัดขวางภูมิประเทศตามแนว A → B"),this.chartHintEl.textContent="แนวตัดขวาง A–B (ลากจุด A หรือ B บนแผนที่ 2D เพื่อเปลี่ยนแนว)"}e&&this.studentGuide.onRouteUpdated(this.currentRoute),this.updateActiveToolPill()}handleRouteFromMap(t){this.setRoute(t,!0)}handleWaterDrop(t,e){this.activeWaterDropCount+=1,e==="2d"?this.topo3d?.addWaterDrop(t):this.topo2d.addWaterDrop(t),this.handleInspectPoint(t,!1),this.studentGuide.setWaterDropCount(this.activeWaterDropCount),this.studentGuide.onWaterDropped(t),this.updateActiveToolPill()}clearAllWaterDrops(){this.activeWaterDropCount=0,this.topo2d.clearWaterDrops(),this.topo3d?.clearWaterDrops(),this.studentGuide.setWaterDropCount(0),this.updateActiveToolPill()}handlePickSite(t,e){this.handleInspectPoint(e,!1),this.studentGuide.onSitePicked(t,e)}handleMeasureFromMap(t,e){this.currentMeasure=t,e==="2d"?this.topo3d?.setMeasure(t):this.topo2d.setMeasure(t),this.renderMeasureCard(),this.updateActiveToolPill()}clearMeasure(){this.currentMeasure=null,this.topo2d.clearMeasure(),this.topo3d?.clearMeasure(),this.renderMeasureCard(),this.updateActiveToolPill()}renderMeasureCard(){const t=this.currentMeasure;if(!t){this.measureResultCardEl.hidden=!0,this.measureResultBodyEl.innerHTML="";return}this.measureResultCardEl.hidden=!1;const e=t.deltaElevM>=0?"+":"";this.measureResultBodyEl.innerHTML=`
      <div class="metric-box">
        <span class="metric-label">ระยะราบ (Horizontal)</span>
        <span class="metric-value">${Math.round(t.horizontalDistM).toLocaleString("th-TH")} ม.</span>
      </div>
      <div class="metric-box">
        <span class="metric-label">ระยะลาดจริง (Slope)</span>
        <span class="metric-value">${Math.round(t.slopeDistM).toLocaleString("th-TH")} ม.</span>
      </div>
      <div class="metric-box">
        <span class="metric-label">มุมทิศ (Bearing)</span>
        <span class="metric-value">${Math.round(t.bearingDeg)}° ${J0(t.bearingCardinal)}</span>
      </div>
      <div class="metric-box">
        <span class="metric-label">ต่างระดับ / ความชัน</span>
        <span class="metric-value">${e}${Math.round(t.deltaElevM)} ม. (${t.slopeDeg.toFixed(1)}°)</span>
      </div>
    `}formatTelemetry(t){const e=Pe(t.x,t.y),i=Ui.getGeologyAtPoint(t.x,t.y);return`E ${Math.round(t.x).toLocaleString("th-TH")} N ${Math.round(t.y).toLocaleString("th-TH")} ม. • สูง ${Math.round(e.elevation)} ม. • ชัน ${e.slopeDeg.toFixed(1)}° • ${i.rockUnit.dmrCode} (${i.landslide.labelThai})`}handlePointerHover(t){t?this.liveTelemetryEl.textContent=this.formatTelemetry(t):this.lastInspectPoint?this.liveTelemetryEl.textContent=this.formatTelemetry(this.lastInspectPoint):this.liveTelemetryEl.textContent="แตะหรือเลื่อนเมาส์บนแผนที่เพื่ออ่านพิกัด ความสูง และชั้นหิน"}handleInspectPoint(t,e=!1){this.lastInspectPoint={x:t.x,y:t.y},this.topo2d.setInspectPoint(this.lastInspectPoint),this.topo3d?.setInspectPoint(this.lastInspectPoint);const i=Ui.getGeologyAtPoint(t.x,t.y);this.liveTelemetryEl.textContent=this.formatTelemetry(t),this.inspectEmptyStateEl.hidden=!0,this.pointInspectorEl.hidden=!1,this.pointInspectorEl.innerHTML=this.geoOverlay.renderPointInspectorHTML(t.x,t.y),this.geoLegendEl.innerHTML=this.geoOverlay.renderLegendHTML(i.rockUnit.id),this.studentGuide.onPointInspected(t),e&&this.setSidebarTab("inspect")}updateActiveToolPill(){const t=this.state.activeTool;let e="",i=null;if(t==="inspect")e="สำรวจจุด: แตะแผนที่เพื่ออ่านความสูง ความชัน และชั้นหิน";else if(t==="pan")e="เลื่อนแผนที่: ลากเพื่อเลื่อนมุมมอง หรือใช้ 2 นิ้ว/ล้อเมาส์ซูม";else if(t==="measure")if(this.currentMeasure){const n=this.currentMeasure,r=n.deltaElevM>=0?"+":"";e=`วัดระยะ: ${Math.round(n.horizontalDistM).toLocaleString("th-TH")} ม. • ทิศ ${Math.round(n.bearingDeg)}° ${n.bearingCardinal} • Δ${r}${Math.round(n.deltaElevM)} ม. (${n.slopePct.toFixed(0)}%)`,i="ล้างเส้นวัด"}else e="วัดระยะทาง: แตะจุดเริ่มต้น M1 แล้วแตะจุดปลายทาง M2";else t==="transect"?e="ตัดขวาง A–B: ลากจุด A หรือ B บนแผนที่ 2D เพื่อเปลี่ยนแนวตัดขวาง":t==="route"?(e=this.currentRoute.length>0?`วาดเส้นทาง: วางแล้ว ${this.currentRoute.length} จุด (แตะเพิ่มจุดต่อบนแผนที่ 2D)`:"วาดเส้นทาง: แตะหลายจุดบนแผนที่ 2D เพื่อวางเส้นทางอพยพ",this.currentRoute.length>=1&&(i="ล้างเส้นทาง")):t==="pick_site"?e="เลือกตำแหน่ง: แตะหมุดตัวเลือก (W1–W4 หรือ Z1–Z4) บนแผนที่":t==="water_drop"&&(e=this.activeWaterDropCount>0?`หยดน้ำ: ปล่อยแล้ว ${this.activeWaterDropCount} หยด (แตะยอดเขา/ลาดเขาเพิ่มได้)`:"หยดน้ำ: แตะยอดเขาหรือลาดเขาเพื่อจำลองทิศทางน้ำไหล",this.activeWaterDropCount>0&&(i="ล้างหยดน้ำ"));this.activeToolTextEl.textContent=e,i?(this.btnToolInlineAction.textContent=i,this.btnToolInlineAction.hidden=!1):this.btnToolInlineAction.hidden=!0}handleProfileHover(t,e){if(!this.syncHoverEnabled)return;if(t===null||!e){this.topo2d.setHoverPoint(null),this.topo3d?.setHoverPoint(null),this.currentSection&&this.geoCrossSection.update(this.currentSection,null);return}const i={x:e.x,y:e.y};this.topo2d.setHoverPoint(i),this.topo3d?.setHoverPoint(i),this.currentSection&&!(this.state.activeMission==="mission1"&&this.currentRoute.length>=2)&&this.geoCrossSection.update(this.currentSection,t)}handleSubsurfaceHover(t){if(!this.syncHoverEnabled)return;if(t===null||!this.currentSection||this.currentSection.columns.length===0){this.topo2d.setHoverPoint(null),this.topo3d?.setHoverPoint(null),this.profileChart.setHighlightDist(null);return}let e=this.currentSection.columns[0],i=Math.abs(e.distM-t);for(const r of this.currentSection.columns){const o=Math.abs(r.distM-t);o<i&&(i=o,e=r)}const n={x:e.x,y:e.y};this.topo2d.setHoverPoint(n),this.topo3d?.setHoverPoint(n),this.state.activeMission==="mission1"&&this.currentRoute.length>=2||this.profileChart.setHighlightDist(t)}setChartTab(t,e=!0){this.activeChartTab=t,document.querySelectorAll("[data-chart-tab]").forEach(i=>{const n=i.dataset.chartTab===t;i.classList.toggle("is-active",n),i.setAttribute("aria-selected",String(n))}),et("profile-chart-container").classList.toggle("is-active",t==="profile"),et("geo-cross-section-container").classList.toggle("is-active",t==="subsurface"),e&&this.chartDrawer.dataset.collapsed==="true"&&this.toggleChartDrawer(!1),requestAnimationFrame(()=>{this.chartDrawer.dataset.collapsed!=="true"&&(t==="profile"?this.profileChart.resize():this.geoCrossSection.resize())})}toggleChartDrawer(t){const e=t??this.chartDrawer.dataset.collapsed!=="true";this.chartDrawer.dataset.collapsed=String(e),et("btn-collapse-chart").setAttribute("aria-expanded",String(!e)),requestAnimationFrame(()=>{this.resizeAllViews()})}applyDrawerHeight(t){const e=Math.min(420,Math.max(180,Math.round(window.innerHeight*.52))),i=Math.max(150,Math.min(e,Math.round(t)));this.drawerHeightPx=i,this.chartDrawer.style.setProperty("--drawer-height",`${i}px`),this.chartResizeHandle.setAttribute("aria-valuemax",String(e)),this.chartResizeHandle.setAttribute("aria-valuenow",String(i))}setSidebarTab(t){document.querySelectorAll("[data-sidebar-tab]").forEach(e=>{const i=e.dataset.sidebarTab===t;e.classList.toggle("is-active",i),e.setAttribute("aria-selected",String(i))}),et("tab-panel-layers").classList.toggle("is-active",t==="layers"),et("tab-panel-inspect").classList.toggle("is-active",t==="inspect"),et("sidebar-panel-pbl").classList.toggle("is-active",t==="pbl"),et("tab-panel-settings").classList.toggle("is-active",t==="settings")}isDesktopLayout(){return window.innerWidth>=1024}setSidebarOpen(t){this.isDesktopLayout()&&!this.presentationMode?(this.desktopSidebarCollapsed=!t,this.workspaceBody.dataset.sidebarCollapsed=String(this.desktopSidebarCollapsed),this.sidebarEl.inert=this.desktopSidebarCollapsed,this.btnToggleSidebar.setAttribute("aria-expanded",String(t)),this.sidebarEl.classList.remove("is-drawer-open"),this.sidebarScrimEl.hidden=!0,requestAnimationFrame(()=>this.resizeAllViews()),window.setTimeout(()=>this.resizeAllViews(),200)):(this.sidebarEl.inert=!t,this.sidebarEl.classList.toggle("is-drawer-open",t),this.sidebarScrimEl.hidden=!t,this.btnToggleSidebar.setAttribute("aria-expanded",String(t)))}toggleSidebar(){if(this.isDesktopLayout()&&!this.presentationMode)this.setSidebarOpen(this.desktopSidebarCollapsed);else{const t=this.sidebarEl.classList.contains("is-drawer-open");this.setSidebarOpen(!t)}}syncControlsToState(){document.querySelectorAll("[data-view]").forEach(t=>{const e=t.dataset.view===this.state.viewMode;t.classList.toggle("is-active",e),t.setAttribute("aria-pressed",String(e))}),this.viewportStage.dataset.viewMode=this.state.viewMode,document.querySelectorAll("[data-tool]").forEach(t=>{const e=t.dataset.tool===this.state.activeTool;t.classList.toggle("is-active",e),t.setAttribute("aria-pressed",String(e))}),document.querySelectorAll("[data-contour]").forEach(t=>{const e=Number(t.dataset.contour)===this.state.contourInterval;t.classList.toggle("is-active",e),t.setAttribute("aria-pressed",String(e))}),et("toggle-contour-labels").checked=this.state.showContourLabels,et("toggle-hydrology").checked=this.state.showHydrology,et("toggle-landforms").checked=this.state.showLandforms,et("toggle-landmarks").checked=this.state.showLandmarks,et("toggle-geology").checked=this.state.showGeology,et("toggle-faults").checked=this.state.showFaults,et("toggle-strike-dip").checked=this.state.showStrikeDip,et("toggle-landslide-risk").checked=this.state.showLandslideRisk,this.btnQuickGeo.setAttribute("aria-pressed",String(this.state.showGeology)),et("slider-ve").value=String(this.state.verticalExaggeration),et("output-ve").textContent=`${this.state.verticalExaggeration.toFixed(1)}×`,this.badge3dVeEl.textContent=`3D • ${this.state.verticalExaggeration.toFixed(1)}×`,et("slider-geo-opacity").value=String(this.state.geologyOpacity),et("output-geo-opacity").textContent=`${Math.round(this.state.geologyOpacity*100)}%`,this.badge2dMetaEl.textContent=`2D • ${this.state.contourInterval} ม.`}zoomActiveViews(t){const e=this.state.viewMode;(e==="2d"||e==="split")&&(t==="in"?this.topo2d.zoomIn():this.topo2d.zoomOut()),(e==="3d"||e==="split")&&(t==="in"?this.topo3d?.zoomIn():this.topo3d?.zoomOut())}resetAllViews(){this.topo2d.resetView(),this.topo3d?.resetCamera()}async toggleFullscreen(){try{document.fullscreenElement?document.exitFullscreen&&await document.exitFullscreen():this.mapColumn.requestFullscreen&&await this.mapColumn.requestFullscreen()}catch{}}applyStudioPreset(t){this.studioDialog.close();const e=window.innerWidth<640?"2d":"split";if(t==="contour")this.setMission("explore"),this.patchState({viewMode:e,activeTool:"transect",showGeology:!1,showLandslideRisk:!1,showContourLabels:!0,contourInterval:20}),this.setTransect(zi[0].transect),this.setChartTab("profile",!0),this.handleInspectPoint({x:1120,y:3120},!1);else if(t==="vrule"){this.setMission("explore"),this.patchState({viewMode:e,activeTool:"water_drop",showGeology:!1,showHydrology:!0,showContourLabels:!0}),this.clearAllWaterDrops();const i={x:1700,y:2920},n={x:2220,y:3050};this.topo2d.addWaterDrop(i),this.topo3d?.addWaterDrop(i),this.topo2d.addWaterDrop(n),this.topo3d?.addWaterDrop(n),this.activeWaterDropCount=2,this.studentGuide.setWaterDropCount(2),this.handleInspectPoint({x:2070,y:2450},!1),this.updateActiveToolPill()}else t==="geology"&&(this.setMission("explore"),this.patchState({viewMode:e,activeTool:"inspect",showGeology:!0,geologyOpacity:.7,showFaults:!0,showStrikeDip:!0}),this.setTransect(zi[1].transect),this.setChartTab("subsurface",!0),this.handleInspectPoint({x:2650,y:2400},!1),this.isDesktopLayout()&&(this.setSidebarOpen(!0),this.setSidebarTab("layers")));this.isDesktopLayout()||this.setSidebarOpen(!1),this.resizeAllViews()}installSafariDialogBackdropFallback(t){t.addEventListener("click",e=>{if(e.target!==t)return;const i=t.getBoundingClientRect();(e.clientX<i.left||e.clientX>i.right||e.clientY<i.top||e.clientY>i.bottom)&&(t===this.confirmDialog?this.btnConfirmCancel.click():t.close())})}resizeAllViews(){this.topo2d.resize(),this.topo3d?.resize(),this.chartDrawer.dataset.collapsed!=="true"&&(this.activeChartTab==="profile"?this.profileChart.resize():this.geoCrossSection.resize())}bindResizeHandle(){let t=!1,e=0,i=this.drawerHeightPx,n=null;const r=()=>{n===null&&(n=requestAnimationFrame(()=>{n=null,this.resizeAllViews()}))};this.chartResizeHandle.addEventListener("pointerdown",a=>{this.chartDrawer.dataset.collapsed!=="true"&&(t=!0,e=a.clientY,i=this.chartDrawer.getBoundingClientRect().height,this.chartDrawer.classList.add("is-resizing"),this.chartResizeHandle.setPointerCapture(a.pointerId),a.preventDefault())}),this.chartResizeHandle.addEventListener("pointermove",a=>{if(!t)return;const l=e-a.clientY;this.applyDrawerHeight(i+l),r()});const o=a=>{if(t){t=!1,this.chartDrawer.classList.remove("is-resizing");try{this.chartResizeHandle.releasePointerCapture(a.pointerId)}catch{}this.resizeAllViews()}};this.chartResizeHandle.addEventListener("pointerup",o),this.chartResizeHandle.addEventListener("pointercancel",o),this.chartResizeHandle.addEventListener("keydown",a=>{const l=a.shiftKey?64:24,c=Math.min(420,Math.max(180,Math.round(window.innerHeight*.52))),d=Math.round(this.chartDrawer.getBoundingClientRect().height)||this.drawerHeightPx;a.key==="ArrowUp"?(a.preventDefault(),this.applyDrawerHeight(d+l),r()):a.key==="ArrowDown"?(a.preventDefault(),this.applyDrawerHeight(d-l),r()):a.key==="Home"?(a.preventDefault(),this.applyDrawerHeight(150),r()):a.key==="End"?(a.preventDefault(),this.applyDrawerHeight(c),r()):(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),this.toggleChartDrawer())})}bindKeyboardNavigation(){document.querySelectorAll('[role="tablist"]').forEach(e=>{e.addEventListener("keydown",i=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(i.key))return;const n=Array.from(e.querySelectorAll('[role="tab"]'));if(n.length===0)return;const r=n.indexOf(document.activeElement);if(r===-1)return;i.preventDefault();let o=r;i.key==="ArrowRight"?o=(r+1)%n.length:i.key==="ArrowLeft"?o=(r-1+n.length)%n.length:i.key==="Home"?o=0:i.key==="End"&&(o=n.length-1),n[o].focus(),n[o].click()})});const t={1:"inspect",2:"pan",3:"measure",4:"transect",5:"route",6:"pick_site",7:"water_drop"};window.addEventListener("keydown",e=>{if(e.key==="Escape"){if(this.sidebarEl.classList.contains("is-drawer-open")){this.setSidebarOpen(!1);return}if(this.presentationMode&&!document.querySelector("dialog[open]")){this.setPresentationMode(!1);return}if(this.currentMeasure&&!document.querySelector("dialog[open]")){this.clearMeasure();return}}const i=e.target;i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"||i.tagName==="SELECT"||i.isContentEditable)||document.querySelector("dialog[open]")||e.metaKey||e.ctrlKey||e.altKey||(t[e.key]?(e.preventDefault(),this.patchState({activeTool:t[e.key]})):e.key==="+"||e.key==="="?(e.preventDefault(),this.zoomActiveViews("in")):e.key==="-"||e.key==="_"?(e.preventDefault(),this.zoomActiveViews("out")):e.key==="0"?(e.preventDefault(),this.resetAllViews()):e.key==="g"||e.key==="G"?(e.preventDefault(),this.patchState({showGeology:!this.state.showGeology})):(e.key==="p"||e.key==="P")&&this.roleMode==="teacher"&&(e.preventDefault(),this.setPresentationMode(!this.presentationMode)))})}bindUIControls(){document.querySelectorAll("[data-role-switch]").forEach(e=>{e.addEventListener("click",()=>{const i=e.dataset.roleSwitch;this.setRoleMode(i)})}),this.btnPresentationMode.addEventListener("click",()=>{this.setPresentationMode(!this.presentationMode)}),et("btn-exit-presentation").addEventListener("click",()=>{this.setPresentationMode(!1)}),et("btn-presentation-panel").addEventListener("click",()=>{const e=this.sidebarEl.classList.contains("is-drawer-open");this.setSidebarTab("pbl"),this.setSidebarOpen(!e)}),document.querySelectorAll("[data-nav]").forEach(e=>{e.addEventListener("click",()=>{const i=e.dataset.nav;i==="explore"?(this.setMission("explore"),this.isDesktopLayout()||this.setSidebarOpen(!1)):i==="studio"?this.studioDialog.open||this.studioDialog.showModal():i==="missions"&&(this.setSidebarOpen(!0),this.setSidebarTab("pbl"),this.state.activeMission==="explore"?this.setMission(this.lastActiveMission):this.setPrimaryNavActive("missions"))})}),document.querySelectorAll("[data-studio-preset]").forEach(e=>{e.addEventListener("click",()=>{const i=e.dataset.studioPreset;this.applyStudioPreset(i)})}),document.querySelectorAll("[data-mission]").forEach(e=>{e.addEventListener("click",()=>{const i=e.dataset.mission;this.setMission(i)})}),document.querySelectorAll("[data-view]").forEach(e=>{e.addEventListener("click",()=>{const i=e.dataset.view;this.patchState({viewMode:i})})}),et("btn-fallback-2d").addEventListener("click",()=>{this.patchState({viewMode:"2d"})}),document.querySelectorAll("[data-tool]").forEach(e=>{e.addEventListener("click",()=>{const i=e.dataset.tool;this.patchState({activeTool:i})})}),this.btnToolInlineAction.addEventListener("click",async()=>{const e=this.state.activeTool;e==="measure"?this.clearMeasure():e==="route"&&this.currentRoute.length>=1?await this.confirmAction("ยืนยันการล้างเส้นทางอพยพ",`คุณต้องการล้างเส้นทางที่วาดไว้ทั้งหมด (${this.currentRoute.length} จุด) ออกจากแผนที่ใช่หรือไม่?`,"ล้างเส้นทาง")&&this.setRoute([],!0):e==="water_drop"&&this.activeWaterDropCount>0&&await this.confirmAction("ยืนยันการล้างหยดน้ำจำลอง","คุณต้องการล้างเส้นทางหยดน้ำทั้งหมดออกจากแผนที่ 2D และ 3D ใช่หรือไม่?","ล้างหยดน้ำ")&&this.clearAllWaterDrops()}),et("btn-clear-measure-card").addEventListener("click",()=>{this.clearMeasure()}),this.btnQuickGeo.addEventListener("click",()=>{this.patchState({showGeology:!this.state.showGeology})}),et("btn-zoom-in").addEventListener("click",()=>{this.zoomActiveViews("in")}),et("btn-zoom-out").addEventListener("click",()=>{this.zoomActiveViews("out")}),et("btn-reset-view").addEventListener("click",()=>{this.resetAllViews()}),!document.fullscreenEnabled&&!this.mapColumn.requestFullscreen?this.btnFullscreen.hidden=!0:(this.btnFullscreen.addEventListener("click",()=>{this.toggleFullscreen()}),document.addEventListener("fullscreenchange",()=>{const e=!!document.fullscreenElement;this.btnFullscreen.setAttribute("aria-pressed",String(e)),requestAnimationFrame(()=>this.resizeAllViews())})),document.querySelectorAll("[data-chart-tab]").forEach(e=>{e.addEventListener("click",()=>{const i=e.dataset.chartTab;this.setChartTab(i,!0)})}),et("btn-collapse-chart").addEventListener("click",()=>{this.toggleChartDrawer()}),document.querySelectorAll("[data-sidebar-tab]").forEach(e=>{e.addEventListener("click",()=>{const i=e.dataset.sidebarTab;this.setSidebarTab(i)})}),this.btnToggleSidebar.addEventListener("click",()=>{this.toggleSidebar()}),et("btn-close-sidebar").addEventListener("click",()=>{this.setSidebarOpen(!1),this.presentationMode?et("btn-presentation-panel").focus():this.btnToggleSidebar.focus()}),this.sidebarScrimEl.addEventListener("click",()=>{this.setSidebarOpen(!1)}),document.querySelectorAll("[data-contour]").forEach(e=>{e.addEventListener("click",()=>{const i=Number(e.dataset.contour);this.patchState({contourInterval:i})})}),et("toggle-contour-labels").addEventListener("change",e=>{this.patchState({showContourLabels:e.target.checked})}),et("toggle-hydrology").addEventListener("change",e=>{this.patchState({showHydrology:e.target.checked})}),et("toggle-landforms").addEventListener("change",e=>{this.patchState({showLandforms:e.target.checked})}),et("toggle-landmarks").addEventListener("change",e=>{this.patchState({showLandmarks:e.target.checked})}),et("toggle-geology").addEventListener("change",e=>{this.patchState({showGeology:e.target.checked})}),et("toggle-faults").addEventListener("change",e=>{this.patchState({showFaults:e.target.checked})}),et("toggle-strike-dip").addEventListener("change",e=>{this.patchState({showStrikeDip:e.target.checked})}),et("toggle-landslide-risk").addEventListener("change",e=>{this.patchState({showLandslideRisk:e.target.checked})}),et("slider-ve").addEventListener("input",e=>{const i=Number(e.target.value);this.patchState({verticalExaggeration:i})}),et("slider-geo-opacity").addEventListener("input",e=>{const i=Number(e.target.value);this.patchState({geologyOpacity:i})}),et("toggle-large-text").addEventListener("change",e=>{const i=e.target.checked;i?document.documentElement.dataset.textScale="large":delete document.documentElement.dataset.textScale;try{localStorage.setItem(Jl,String(i))}catch{}requestAnimationFrame(()=>this.resizeAllViews())}),et("toggle-sync-hover").addEventListener("change",e=>{this.syncHoverEnabled=e.target.checked,this.syncHoverEnabled||(this.topo2d.setHoverPoint(null),this.topo3d?.setHoverPoint(null))}),et("btn-settings-reset-view").addEventListener("click",()=>{this.resetAllViews()}),et("btn-settings-reset-layers").addEventListener("click",async()=>{await this.confirmAction("คืนค่าชั้นข้อมูลเริ่มต้น","คุณต้องการรีเซ็ตการตั้งค่าชั้นข้อมูลภูมิประเทศ ธรณีวิทยา ช่วงชั้นความสูง และความสูงเกินจริง 3D กลับเป็นค่าเริ่มต้นใช่หรือไม่?","คืนค่าเริ่มต้น")&&(this.patchState({...Ql}),this.clearMeasure())}),this.installSafariDialogBackdropFallback(this.studioDialog),this.installSafariDialogBackdropFallback(this.helpDialog),this.installSafariDialogBackdropFallback(this.confirmDialog),et("btn-open-help").addEventListener("click",()=>{this.helpDialog.open||this.helpDialog.showModal()});let t=null;window.addEventListener("resize",()=>{if(this.isDesktopLayout()&&!this.presentationMode)this.sidebarEl.classList.contains("is-drawer-open")&&(this.sidebarEl.classList.remove("is-drawer-open"),this.sidebarScrimEl.hidden=!0),this.sidebarEl.inert=this.desktopSidebarCollapsed,this.btnToggleSidebar.setAttribute("aria-expanded",String(!this.desktopSidebarCollapsed));else{const e=this.sidebarEl.classList.contains("is-drawer-open");this.sidebarEl.inert=!e,this.btnToggleSidebar.setAttribute("aria-expanded",String(e))}t!==null&&window.clearTimeout(t),t=window.setTimeout(()=>{this.resizeAllViews()},80)})}}document.addEventListener("DOMContentLoaded",()=>{new Q0});
