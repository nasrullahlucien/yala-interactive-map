(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Jt=4e3,We=161,Ki=Jt/(We-1),Ii=[{x:2180,y:3980},{x:2140,y:3500},{x:2110,y:3e3},{x:2070,y:2450},{x:2080,y:1950},{x:2220,y:1450},{x:2380,y:950},{x:2500,y:450},{x:2580,y:0}],yr=[{x:1180,y:3450},{x:1460,y:3060},{x:1740,y:2740},{x:2070,y:2450}],xr=[{x:3060,y:2560},{x:2740,y:2300},{x:2420,y:2100},{x:2080,y:1950}],oh=[{id:"main-stream",nameThai:"คลองบาเจาะ (ลำน้ำสายหลัก)",isMain:!0,points:Ii},{id:"west-trib",nameThai:"ห้วยน้ำใส (ลำน้ำสาขาตะวันตก)",isMain:!1,points:yr},{id:"east-trib",nameThai:"ห้วยผาหินปูน (ลำน้ำสาขาตะวันออก)",isMain:!1,points:xr}],ah=[{id:"nw-ridge",nameThai:"สันเขาสันกาลาคีรี (ตะวันตกเฉียงเหนือ)",points:[{x:420,y:3720},{x:860,y:3320},{x:1080,y:2780},{x:920,y:2200},{x:1160,y:1620}]},{id:"ne-ridge",nameThai:"สันเขาผาหินปูนถ้ำคีรี (ตะวันออกเฉียงเหนือ)",points:[{x:3650,y:3650},{x:3250,y:3220},{x:3020,y:2820}]}],cs=[{id:"village-start",nameThai:"หมู่บ้านคลองบาเจาะ (จุดเริ่มต้นอพยพ)",shortLabel:"หมู่บ้านคลองบาเจาะ",x:2150,y:1120,category:"village",descriptionThai:"ชุมชนริมลุ่มน้ำคลองบาเจาะ พื้นที่ต่ำเสี่ยงน้ำป่าไหลหลากในฤดูฝน"},{id:"shelter-goal",nameThai:"จุดปลอดภัยเนินโรงเรียนบนสันเขา",shortLabel:"จุดปลอดภัย (เป้าหมาย)",x:920,y:2200,category:"shelter",descriptionThai:"ลานอเนกประสงค์บนเนินสูง ระดับความสูง ~220 ม. พ้นแนวน้ำหลาก"},{id:"peak-sankalakhiri",nameThai:"ยอดเขาบาเจาะ-สันกาลาคีรี",shortLabel:"ยอดเขาบาเจาะ",x:840,y:3320,category:"peak",descriptionThai:"ยอดเขาหินแกรนิตสูงที่สุดในพื้นที่ ความสูงประมาณ 445 ม. เหนือระดับน้ำทะเล"},{id:"peak-karst",nameThai:"ผาหินปูนถ้ำคีรี",shortLabel:"ผาหินปูนถ้ำคีรี",x:3260,y:3220,category:"peak",descriptionThai:"ภูเขาหินปูนยุคเพอร์เมียน ลักษณะผาชันและภูมิประเทศแบบคาร์สต์"},{id:"confluence",nameThai:"จุดบรรจบลำน้ำ (คลองบาเจาะ–ห้วยน้ำใส)",shortLabel:"จุดบรรจบลำน้ำ",x:2070,y:2450,category:"stream",descriptionThai:"บริเวณหุบเขาแคบรูปตัว V ที่ลำน้ำสาขาไหลมาบรรจบคลองสายหลัก"}];function In(s,t,e){let n=1/0,i=0;const r=[];for(let l=0;l<e.length-1;l++){const c=e[l+1].x-e[l].x,d=e[l+1].y-e[l].y,h=Math.hypot(c,d);r.push(h),i+=h}let o=0,a=0;for(let l=0;l<e.length-1;l++){const c=e[l].x,d=e[l].y,h=e[l+1].x,f=e[l+1].y,p=h-c,g=f-d,_=p*p+g*g;let m=_>0?((s-c)*p+(t-d)*g)/_:0;m=Math.max(0,Math.min(1,m));const u=c+m*p,b=d+m*g,T=(s-u)*(s-u)+(t-b)*(t-b);T<n&&(n=T,a=o+m*r[l]),o+=r[l]}return{dist:Math.sqrt(n),tNorm:i>0?a/i:0}}function sn(s,t,e,n,i,r,o,a=0){const l=s-e,c=t-n,d=Math.cos(a),h=Math.sin(a),f=l*d+c*h,p=-l*h+c*d;return o*Math.exp(-.5*(f*f/(i*i)+p*p/(r*r)))}function lh(s,t,e){const n=Math.max(e-Math.abs(s-t),0)/e;return Math.min(s,t)-n*n*e*.25}function de(s,t){const e=Math.max(0,Math.min(Jt,s)),n=Math.max(0,Math.min(Jt,t));let i=76+n/Jt*104;i+=sn(e,n,840,3320,560,520,255,-.35),i+=sn(e,n,420,3680,400,350,72,.2),i+=sn(e,n,1520,1740,130,250,148,-.72),i+=sn(e,n,880,2200,420,420,40,.15),i+=sn(e,n,1100,1480,440,320,32,-.35),i+=sn(e,n,520,1820,460,480,40,.1);const r=Math.hypot((e-3260)/390,(n-3220)/370);i+=155/(1+Math.pow(r,2.8)),i+=sn(e,n,3260,3220,175,170,32,0),i+=sn(e,n,3320,1420,540,480,102,.45),i+=sn(e,n,2950,2120,340,300,52,-.2),i+=sn(e,n,1680,820,500,440,14,0),i+=3.5*Math.sin(e*.0042+.4)*Math.cos(n*.0038-.3)+1.8*Math.sin((e+n)*.0065);const o=In(e,n,Ii),a=45+107*Math.pow(1-o.tNorm,1.15),l=.28-.19*o.tNorm,c=.0018*(1-.55*o.tNorm),d=a+l*(Math.sqrt(o.dist*o.dist+256)-16)+c*o.dist*o.dist,h=In(2070,2450,Ii).tNorm,f=45+107*Math.pow(1-h,1.15),p=In(2080,1950,Ii).tNorm,g=45+107*Math.pow(1-p,1.15),_=In(e,n,yr),m=f+(248-f)*Math.pow(1-_.tNorm,1.65),u=.32-.06*_.tNorm,b=m+u*(Math.sqrt(_.dist*_.dist+196)-14)+.0026*_.dist*_.dist,T=In(e,n,xr),x=g+(192-g)*Math.pow(1-T.tNorm,1.65),P=.3-.06*T.tNorm,C=x+P*(Math.sqrt(T.dist*T.dist+196)-14)+.0026*T.dist*T.dist,A=Math.min(d,b,C),E=lh(i,A,16);return Math.max(42,E)}function we(s,t){const e=Math.max(0,Math.min(Jt,s)),n=Math.max(0,Math.min(Jt,t)),i=12,r=de(e,n),o=de(Math.max(0,e-i),n),a=de(Math.min(Jt,e+i),n),l=de(e,Math.max(0,n-i)),c=de(e,Math.min(Jt,n+i)),d=Math.min(Jt,e+i)-Math.max(0,e-i),h=Math.min(Jt,n+i)-Math.max(0,n-i),f=(a-o)/(d||1),p=(c-l)/(h||1),g=Math.hypot(f,p),_=Math.atan(g)*180/Math.PI,m=g*100,b=(Math.atan2(-f,-p)*180/Math.PI+360)%360,T=(a-2*r+o)/(i*i),x=(c-2*r+l)/(i*i),P=T+x,C=In(e,n,Ii).dist,A=In(e,n,yr).dist,E=In(e,n,xr).dist,v=Math.min(A,E);let y,w;return r>325&&P<-25e-5?(y="peak",w="ยอดเขา / สันเขาสูง"):C<175&&r<85&&_<7?(y="floodplain",w="ที่ราบลุ่มน้ำท่วมถึง"):C<130||v<95||P>55e-5?(y="valley",w="หุบเขา / ร่องน้ำ (แนวเส้นรูปตัว V)"):P<-38e-5&&r>155?(y="ridge",w="สันเขา / แนวสันปันน้ำ"):_>=20?(y="steep_slope",w="ลาดเขาชัน (เส้นชั้นความสูงถี่)"):(y="gentle_slope",w="ลาดเขาเอียงน้อย / เนินเชิงเขา"),{x:e,y:n,elevation:r,slopeDeg:_,slopePct:m,aspectDeg:b,gradientX:f,gradientY:p,landform:y,landformThai:w,distToMainStream:C,distToTributary:v}}let gs=null;function ch(){if(gs)return gs;const s=new Float32Array(We*We),t=new Float32Array(We*We);let e=1/0,n=-1/0;for(let i=0;i<We;i++){const r=i*Ki;for(let o=0;o<We;o++){const a=o*Ki,l=i*We+o,c=de(a,r);s[l]=c,c<e&&(e=c),c>n&&(n=c)}}for(let i=0;i<We;i++){const r=i*Ki;for(let o=0;o<We;o++){const a=o*Ki,l=i*We+o;t[l]=we(a,r).slopeDeg}}return gs={worldSize:Jt,gridSize:We,cellSize:Ki,minElevation:e,maxElevation:n,elevations:s,slopesDeg:t,streams:oh,ridges:ah,landmarks:cs},gs}function Pa(s,t,e=120){const n=Math.hypot(t.x-s.x,t.y-s.y);if(n<1)return[];const i=[];for(let r=0;r<=e;r++){const o=r/e,a=s.x+(t.x-s.x)*o,l=s.y+(t.y-s.y)*o,c=we(a,l);i.push({distM:o*n,x:a,y:l,elevation:c.elevation,slopeDeg:c.slopeDeg,slopePct:c.slopePct})}return i}function Kl(s,t=220,e=28){const n=[{x:s.x,y:s.y}];let i=s.x,r=s.y;for(let o=0;o<t;o++){const a=we(i,r),l=Math.hypot(a.gradientX,a.gradientY);if(l<.002)break;const c=i-a.gradientX/l*e,d=r-a.gradientY/l*e;if(c<=5||c>=Jt-5||d<=5||d>=Jt-5){n.push({x:Math.max(0,Math.min(Jt,c)),y:Math.max(0,Math.min(Jt,d))});break}if(de(c,d)>=a.elevation-.02){if(de(i,Math.max(0,r-e))<a.elevation){r=Math.max(0,r-e),n.push({x:i,y:r});continue}break}i=c,r=d,n.push({x:i,y:r})}return n}function Rn(s){const t=cs.find(g=>g.id==="village-start"),e=cs.find(g=>g.id==="shelter-goal");if(s.length<2)return{points:s,totalDistM:0,elevationGainM:0,elevationLossM:0,maxSlopeDeg:0,avgSlopeDeg:0,steepSegmentPct:0,reachesShelter:!1,startsNearVillage:s.length===1&&Math.hypot(s[0].x-t.x,s[0].y-t.y)<=280,samples:[]};const n=[];let i=0,r=0,o=0,a=0,l=0,c=0;for(let g=0;g<s.length-1;g++){const _=s[g],m=s[g+1],u=Math.hypot(m.x-_.x,m.y-_.y),b=Math.max(4,Math.ceil(u/30));for(let T=0;T<b;T++){const x=T/b,P=(T+1)/b,C=_.x+(m.x-_.x)*x,A=_.y+(m.y-_.y)*x,E=_.x+(m.x-_.x)*P,v=_.y+(m.y-_.y)*P,y=Math.hypot(E-C,v-A),w=de(C,A),L=de(E,v),D=L-w;D>0?r+=D:o+=-D;const O=Math.atan(Math.abs(D)/(y||1))*180/Math.PI,W=we((C+E)*.5,(A+v)*.5).slopeDeg,H=Math.max(O,W*.88);H>a&&(a=H),H>22&&(l+=y),c+=H*y,g===0&&T===0&&n.push({distM:0,x:C,y:A,elevation:w,slopeDeg:H,slopePct:Math.tan(H*Math.PI/180)*100}),i+=y,n.push({distM:i,x:E,y:v,elevation:L,slopeDeg:H,slopePct:Math.tan(H*Math.PI/180)*100})}}const d=s[0],h=s[s.length-1],f=Math.hypot(d.x-t.x,d.y-t.y)<=280,p=Math.hypot(h.x-e.x,h.y-e.y)<=280;return{points:s,totalDistM:i,elevationGainM:r,elevationLossM:o,maxSlopeDeg:a,avgSlopeDeg:i>0?c/i:0,steepSegmentPct:i>0?l/i*100:0,reachesShelter:p,startsNearVillage:f,samples:n}}const Ri=[{id:"Qa",dmrCode:"Qa",nameThai:"ตะกอนน้ำพา (Alluvium)",nameEng:"Quaternary Alluvium",groupThai:"ตะกอนยุคควอเทอร์นารี (Q — โทนสีเหลืองอ่อน สสวท. หน้า 79)",ageThai:"ยุคควอเทอร์นารี (~2.6 ล้านปี–ปัจจุบัน)",ageMa:"0–2.6 Ma",category:"ตะกอนร่วน",color:"#F7E98E",strokeColor:"#9E8B24",pattern:"alluvium",lithologyThai:"กรวด ทราย ทรายแป้ง และดินเหนียวไม่เชื่อมประสาน สะสมตัวตามร่องน้ำและที่ราบลุ่มน้ำท่วมถึง วางตัวปิดทับชั้นหินเดิมแบบไม่ต่อเนื่อง",engineeringPropsThai:"ตะกอนร่วนอัดตัวหลวม กำลังรับน้ำหนักปานกลางถึงต่ำ ระดับน้ำใต้ดินตื้น ซึมน้ำได้ดี หนาประมาณ 10–20 ม.",weatheringNoteThai:"เป็นตะกอนร่วนที่พัดพามาทับถมใหม่ตามลำน้ำ ไม่ใช่ดินผุพังอยู่กับที่ มีโอกาสเกิดตลิ่งทรุดและน้ำป่าไหลหลากในร่องน้ำต่ำ",landUseNoteThai:"เหมาะสำหรับเกษตรกรรมและสวนผลไม้ แต่บริเวณที่ลุ่มต่ำริมลำน้ำเสี่ยงน้ำท่วมฉับพลัน ควรตั้งชุมชนบนเนินตะพักที่พ้นระดับน้ำหลาก",baseRiskScore:1.2,stratOrder:5},{id:"Trgr",dmrCode:"Trgr",nameThai:"หินแกรนิตยุคไทรแอสซิก (Granite)",nameEng:"Triassic Granite (Sankalakhiri Belt)",groupThai:"หินอัคนีแทรกซอนแนวเทือกเขาสันกาลาคีรี (Tr — โทนสีม่วง สสวท. หน้า 79)",ageThai:"ยุคไทรแอสซิก (~210–230 ล้านปี)",ageMa:"210–230 Ma",category:"หินอัคนีแทรกซอน",color:"#A982CA",strokeColor:"#5B397A",pattern:"granite",lithologyThai:"หินแกรนิตเนื้อหยาบถึงเนื้อดอก (แร่ควอตซ์ เฟลด์สปาร์ ไบโอไทต์) ใช้โทนสีม่วงยุคไทรแอสซิกตามมาตรฐาน สสวท. หน้า 79 พร้อมสัญลักษณ์ + แสดงหินแกรนิตแทรกซอนตัดผ่านชั้นหินเดิม (กฎการตัดผ่าน)",engineeringPropsThai:"หินสดแข็งแรงมาก แต่เมื่อผุพังทางเคมีในเขตฝนตกชุกภาคใต้จะกลายเป็นชั้นดินทรายผุ (Regolith) หนา 2.5–6 ม. ที่อุ้มน้ำและเลื่อนไถลได้ง่าย",weatheringNoteThai:"แร่เฟลด์สปาร์ผุพังเป็นดินเหนียวปนทรายร่วน เมื่อฝนตกหนัก (>100 มม./วัน) แรงดันน้ำในช่องว่างดินจะทำให้เกิดดินโคลนถล่มอย่างรวดเร็วบนลาดชัน >22°",landUseNoteThai:"เขตป่าต้นน้ำและพื้นที่เสี่ยงภัยดินถล่มระดับสูงมากตามเกณฑ์กรมทรัพยากรธรณี ห้ามตั้งชุมชนหรือตัดถนนตัดลาดเขาชัน",baseRiskScore:4.8,stratOrder:4},{id:"P",dmrCode:"P",nameThai:"หินปูนกลุ่มหินราชบุรี (Limestone)",nameEng:"Permian Limestone (Ratburi Group)",groupThai:"กลุ่มหินราชบุรี (P — โทนสีส้ม สสวท. หน้า 79)",ageThai:"ยุคเพอร์เมียน (~252–299 ล้านปี)",ageMa:"252–299 Ma",category:"หินตะกอน",color:"#F29C4B",strokeColor:"#A65514",pattern:"limestone",lithologyThai:"หินปูนสีเทาถึงเทาเข้มเนื้อแน่น ชั้นหนาถึงเนื้อสมานแน่น วางตัวอยู่บนสุดของลำดับชั้นหินพาลีโอโซอิกในแนวรอยคดโค้งประทุนหงาย แสดงภูมิประเทศแบบคาร์สต์ (ผาชัน ถ้ำ และหลุมยุบ)",engineeringPropsThai:"เนื้อหินแข็งแต่มีรอยแตกตั้งฉากและโพรงละลายใต้ดิน เสี่ยงภัยหินร่วง (Rockfall) บริเวณเชิงผาชัน และหลุมยุบ (Sinkhole)",weatheringNoteThai:"ถูกน้ำฝนละลายทางเคมีเกิดโพรงและรอยแตกกว้าง ชั้นดินปกคลุมบาง (0.3–1.2 ม.) ก้อนหินตามหน้าผาหลุดร่วงได้ง่ายเมื่อมีฝนหนักหรือแรงสั่นสะเทือน",landUseNoteThai:"แหล่งทรัพยากรหินปูนและวัสดุก่อสร้างเด่นใน จ.ยะลา (รวมถึงศักยภาพแหล่งเรียนรู้ธรณีวิทยาคาร์สต์) — ไม่เหมาะตั้งชุมชนชิดเชิงผาเพราะเสี่ยงหินร่วงและหลุมยุบ แต่สามารถจัดการเป็นเขตทรัพยากรหินได้หากกำหนดแนวกันชนปลอดภัย",baseRiskScore:3.4,stratOrder:3},{id:"CP",dmrCode:"CP",nameThai:"หินโคลน หินดินดาน และหินทราย",nameEng:"Carboniferous–Permian Clastic Sedimentary (Kaeng Krachan Group)",groupThai:"กลุ่มหินแก่งกระจาน (C/CP — โทนสีเทาอมฟ้า สสวท. หน้า 79)",ageThai:"ยุคคาร์บอนิเฟอรัส–เพอร์เมียน (~299–359 ล้านปี)",ageMa:"299–359 Ma",category:"หินตะกอน",color:"#8FA9BE",strokeColor:"#486278",pattern:"clastic",lithologyThai:"หินโคลนปนกรวด หินดินดาน หินทรายแป้ง และหินทรายเนื้อละเอียด วางตัวสลับชั้นและถูกแรงบีบอัดเกิดรอยคดโค้งสลับระหว่างประทุนคว่ำกับประทุนหงาย",engineeringPropsThai:"ชั้นหินเปราะและแตกหักง่ายตามระนาบชั้นหิน โดยเฉพาะเมื่อพาดผ่านแนวรอยเลื่อนจะเกิดโซนหินบดแตก (Fault Breccia) ที่กำลังรับแรงเฉือนต่ำมาก",weatheringNoteThai:"ผุพังได้ง่ายเป็นดินเหนียวปนทรายแป้งหนา 1.5–4 ม. ระบายน้ำได้ช้า มีความเสี่ยงดินไหลและฐานรากทรุดตัวสูงในเขตแนวรอยเลื่อนและลาดชัน",landUseNoteThai:"เหมาะสำหรับเกษตรกรรมไม้ยืนต้นบนลาดเอียงน้อย แต่ไม่เหมาะตั้งชุมชนบนลาดชันหรือพื้นที่พาดผ่านแนวรอยเลื่อน",baseRiskScore:3.5,stratOrder:2},{id:"SD",dmrCode:"SD",nameThai:"หินฟิลไลต์และหินควอร์ตไซต์",nameEng:"Silurian–Devonian Metamorphic Basement",groupThai:"กลุ่มหินแปรยุคไซลูเรียน–ดีโวเนียน (S/D — โทนสีชมพูอมเทา สสวท. หน้า 79)",ageThai:"ยุคไซลูเรียน–ดีโวเนียน (~359–444 ล้านปี)",ageMa:"359–444 Ma",category:"หินแปร",color:"#CFA5B0",strokeColor:"#7C515E",pattern:"metamorphic",lithologyThai:"หินฟิลไลต์สลับหินควอร์ตไซต์และหินชนวน เป็นชั้นหินฐานอายุเก่าแก่ที่สุดในพื้นที่ วางตัวอยู่ใต้กลุ่มหินแก่งกระจาน (กฎการลำดับชั้นหิน) และโผล่ตามแกนรอยคดโค้งประทุนคว่ำ",engineeringPropsThai:"หินฐานรองรับเนื้อแน่น มีความมั่นคงของฐานรากดีและแรงต้านทานการเลื่อนไถลสูงในบริเวณเนินตะพักลาดเอียงน้อย",weatheringNoteThai:"ผุพังระดับปานกลาง เกิดชั้นดินหนาปานกลาง (0.8–2.0 ม.) มีเสถียรภาพดีเมื่ออยู่บนพื้นที่ความชันต่ำ (<10°) และห่างจากแนวรอยเลื่อน",landUseNoteThai:"บริเวณเนินตะพักลาดเอียงน้อยทางตะวันตกเฉียงใต้ (พ้นแนวน้ำท่วมและไกลแนวรอยเลื่อน) มีความเหมาะสมสูงที่สุดสำหรับตั้งชุมชนและอาคารสาธารณะ",baseRiskScore:1.9,stratOrder:1}],jl={Qa:Ri[0],Trgr:Ri[1],P:Ri[2],CP:Ri[3],SD:Ri[4]},Ui=2650,Ni=2400,hh=60,dh=150,Jl=70,Ql=58,rr=160,or=-1e3,ar=1350,Da=350,Mr=hh*Math.PI/180,Zs=Math.sin(Mr),Ks=Math.cos(Mr),lr=Math.cos(Mr),cr=-Math.sin(Mr),sa=Math.tan(Jl*Math.PI/180);function tc(){return de(Ui,Ni)}const ec=55,ra=Math.sin(ec*Math.PI/180),oa=Math.cos(ec*Math.PI/180),uh=oa,fh=-ra,nc=2e3,ic=2e3,aa=Math.tan(7.5*Math.PI/180),la=95,ph=2400,zi=2*Math.PI/ph,sc=Math.asin(-aa/(zi*la)),rc=-360,ca=rc-sc/zi,mh=Math.PI-sc,gh=ca+mh/zi,_h=185,vh=470;function oc(s,t){return(s-nc)*ra+(t-ic)*oa}function yh(s){return-aa*s+la*Math.cos(zi*(s-ca))}function xh(s){return-aa-zi*la*Math.sin(zi*(s-ca))}function Mh(s,t){const e=xh(oc(s,t)),n=Math.max(1,Math.round(Math.atan(Math.abs(e))*180/Math.PI)),i=e<=0?55:235;return{strikeDeg:(i-90+360)%360,dipDeg:n,dipDirectionDeg:i}}function js(s,t,e){let n=1/0;for(let i=0;i<e.length-1;i++){const r=e[i].x,o=e[i].y,a=e[i+1].x-r,l=e[i+1].y-o,c=a*a+l*l;let d=c>0?((s-r)*a+(t-o)*l)/c:0;d<0?d=0:d>1&&(d=1);const h=r+d*a,f=o+d*l,p=(s-h)*(s-h)+(t-f)*(t-f);p<n&&(n=p)}return Math.sqrt(n)}function fo(s,t,e){const n=tc();return(s-Ui)*lr+(t-Ni)*cr-(n-e)/sa}function ac(s,t){return(s-Ui)*Zs+(t-Ni)*Ks}function Sh(s,t,e){if(fo(s,t,e)<0)return 0;const i=ac(s,t);let r=1;return i<or?r=Math.max(0,1+(i-or)/Da):i>ar&&(r=Math.max(0,1-(i-ar)/Da)),Ql*r}function bh(s,t){const e=Math.max(0,s-720)/1060,n=Math.max(0,3360-t)/1020,i=e*e+n*n;return 1020*Math.exp(-1.15*i)-220-85*i}function Th(s,t,e,n,i){const r=Math.max(0,Math.min(1,(1500-t)/1200)),o=240+r*145,a=94+(1-r)*42;let l=0;if(n<o&&e<a){const c=1-Math.pow(n/o,2),d=Math.min(1,(a-e)/26);l=Math.max(l,20*c*d)}if(i<90&&e<105){const c=1-Math.pow(i/90,2),d=Math.min(1,(105-e)/24);l=Math.max(l,10*c*d)}return l}function Eh(){const s=tc(),t=[],e=125;for(let n=or;n<=ar;n+=e){let i=0,r=Ui+n*Zs,o=Ni+n*Ks;for(let a=0;a<3;a++){r=Ui+n*Zs+i*lr,o=Ni+n*Ks+i*cr;const l=Math.max(0,Math.min(Jt,r)),c=Math.max(0,Math.min(Jt,o)),d=de(l,c);i=(s-d)/sa}r=Ui+n*Zs+i*lr,o=Ni+n*Ks+i*cr,r>=40&&r<=Jt-40&&o>=40&&o<=Jt-40&&t.push({x:Math.round(r*10)/10,y:Math.round(o*10)/10})}return t}function La(s,t,e,n=180){const i=nc+s*ra,r=ic+s*oa,o=[];for(let a=t;a<=e;a+=n){const l=i+a*uh,c=r+a*fh;l>=120&&l<=Jt-120&&c>=120&&c<=Jt-120&&o.push({x:Math.round(l*10)/10,y:Math.round(c*10)/10})}return o}const ha=[{id:"fault-bacho-marui",nameThai:"แนวรอยเลื่อนย่อยบาเจาะ–คลองมะรุ่ย (จำลอง)",faultTypeThai:"รอยเลื่อนปกติ (Normal Fault) เอียงเท 70° ไปทางทิศตะวันออกเฉียงใต้ (SE)",points:Eh(),dipDirectionDeg:dh,dipAngleDeg:Jl,verticalThrowM:Ql,descriptionThai:"แนวรอยเลื่อนปกติพาดผ่านแนวตะวันออกเฉียงเหนือ–ตะวันตกเฉียงใต้ ทำให้มวลหินฝั่งตะวันออกเฉียงใต้ (Hanging Wall) เลื่อนตัวลงประมาณ 58 เมตร เกิดแนวหินแตกบดที่เสี่ยงดินถล่มและฐานรากไม่มั่นคง"}],wh=[{id:"fold-anticline-sw",nameThai:"แนวแกนรอยคดโค้งประทุนคว่ำเนินบาเจาะ",foldType:"anticline",foldTypeThai:"รอยคดโค้งประทุนคว่ำ (Anticline) — ชั้นหินโค้งโก่งขึ้น ปีกเอียงเทออกจากแนวแกน",points:La(rc,-540,1260,180),descriptionThai:"โครงสร้างรอยคดโค้งประทุนคว่ำแนวตะวันตกเฉียงเหนือ–ตะวันออกเฉียงใต้ ทำให้ชั้นหินแปรอายุมากที่สุด (SD) โค้งโก่งโผล่บริเวณแกนกลาง และปีกทั้งสองฝั่งเอียงเทออกจากแนวแกน"},{id:"fold-syncline-ne",nameThai:"แนวแกนรอยคดโค้งประทุนหงายถ้ำคีรี",foldType:"syncline",foldTypeThai:"รอยคดโค้งประทุนหงาย (Syncline) — ชั้นหินโค้งหงายลง ปีกเอียงเทเข้าหาแนวแกน",points:La(gh,-900,1080,180),descriptionThai:"โครงสร้างรอยคดโค้งประทุนหงายแนวตะวันตกเฉียงเหนือ–ตะวันออกเฉียงใต้ รองรับหินปูนกลุ่มหินราชบุรี (P) ยุคเพอร์เมียนบริเวณแกนกลาง โดยปีกชั้นหินทั้งสองฝั่งเอียงเทเข้าหาแนวแกน"}];function Qn(s,t,e,n,i,r){const o=Th(s,t,n,i,r);if(o>.5&&e>=n-o)return"Qa";if(e<=bh(s,t))return"Trgr";const a=oc(s,t),l=yh(a),c=Sh(s,t,e),d=_h+l-c,h=vh+l-c;return e>=h?"P":e>=d?"CP":"SD"}function lc(s,t,e){const n=Math.max(0,Math.min(Jt,s)),i=Math.max(0,Math.min(Jt,t)),r=de(n,i),o=js(n,i,Ii),a=Math.min(js(n,i,yr),js(n,i,xr));return Qn(n,i,e,r,o,a)}function cc(s,t){const e=Math.max(0,Math.min(Jt,s)),n=Math.max(0,Math.min(Jt,t));return lc(e,n,de(e,n))}function Sn(s,t,e){const n=Mh(t,e),i=cc(t,e);return{id:s,x:t,y:e,strikeDeg:n.strikeDeg,dipDeg:n.dipDeg,dipDirectionDeg:n.dipDirectionDeg,rockUnit:i}}const Ah=[Sn("sd-1",1360,1340),Sn("sd-2",980,1820),Sn("sd-3",1860,1980),Sn("sd-4",2740,1780),Sn("sd-5",3320,1420),Sn("sd-6",2460,3040),Sn("sd-7",3340,3260),Sn("sd-8",3680,2420)];function hc(s,t){let e=1/0;for(const n of ha){const i=js(s,t,n.points);i<e&&(e=i)}return e}function dc(s,t,e){let n=0;switch(s){case"Trgr":n=5.6-Math.min(2.6,t*.075);break;case"CP":n=3.4-Math.min(1.4,t*.045);break;case"SD":n=1.6-Math.min(.7,t*.025);break;case"P":n=.9-Math.min(.55,t*.02);break;case"Qa":n=0;break}return e&&s!=="Qa"&&(n+=1.2),Math.max(0,Math.round(n*10)/10)}function Ch(s,t,e,n,i,r,o){let a=0;t<=8?a=t/8*10:t<=15?a=10+(t-8)/7*11:t<=22?a=21+(t-15)/7*12:a=Math.min(44,33+(t-22)/14*11);let l=0;const c=[];if(s.id==="Trgr")l=14+Math.min(34,t/22*28)+(o>=3?6:2),c.push(`หินแกรนิต (Trgr) ผุพังเป็นดินทรายร่วนหนา ~${o.toFixed(1)} ม. อุ้มน้ำแล้วเลื่อนไถลง่าย`);else if(s.id==="CP")l=16+Math.min(20,t/24*18),c.push(`กลุ่มหินแก่งกระจาน (CP) หินโคลน/หินดินดานผุพังและแตกหักง่าย (ดินผุ ~${o.toFixed(1)} ม.)`);else if(s.id==="P"){const m=t>=16&&e>=210;l=11+(m?23:Math.min(14,t*.7)),m?c.push("หินปูนกลุ่มหินราชบุรี (P) หน้าผาชันและภูมิประเทศคาร์สต์ เสี่ยงหินร่วง (Rockfall) และหลุมยุบ (Sinkhole)"):c.push("หินปูนกลุ่มหินราชบุรี (P) มีโอกาสเกิดโพรงละลายคาร์สต์และหลุมยุบใต้ดิน แต่เป็นแหล่งทรัพยากรหินปูนสำคัญ")}else s.id==="SD"?(l=7+Math.min(18,t/26*16),t<10?c.push("หินแปรฟิลไลต์–ควอร์ตไซต์ (SD) เป็นหินฐานเนื้อแน่นและลาดเอียงต่ำ เสถียรภาพฐานรากดี"):c.push(`หินแปร (SD) บนลาดเอียง ${t.toFixed(1)}° มีความเสี่ยงดินไถลตามแนวชั้นแปรสภาพ`)):(l=6+Math.min(10,t*.8),n<200&&e<98?c.push("ตะกอนน้ำพา (Qa) ในที่ราบลุ่มริมคลอง — เสี่ยงดินถล่มต่ำ แต่เสี่ยงน้ำป่าไหลหลากและตลิ่งพังสูง"):c.push("ตะกอนน้ำพา (Qa) พื้นที่ราบลาดเอียงน้อย ความเสี่ยงดินถล่มต่ำ"));t>=22?c.push(`ความลาดชันสูง (${t.toFixed(1)}° > 22°) เส้นชั้นความสูงชิดถี่ แรงโน้มถ่วงดึงมวลดินลงลาดสูง`):t>=14?c.push(`ความลาดชันปานกลางถึงค่อนข้างชัน (${t.toFixed(1)}°) ควรเฝ้าระวังการกัดเซาะ`):c.push(`ความลาดชันต่ำ (${t.toFixed(1)}° < 10°) พื้นที่ค่อนข้างราบเรียบ`);let d=0;r?(d=32+(1-i/rr)*10,c.push(`อยู่ภายในโซนแนวรอยเลื่อน (ห่าง ${Math.round(i)} ม.) ชั้นหินบดแตกและรับแรงเฉือนต่ำ`)):i<320?(d=(1-(i-rr)/160)*12,c.push(`อยู่ใกล้แนวรอยเลื่อน (${Math.round(i)} ม.) ควรตรวจสอบรอยแตกรองรับฐานราก`)):c.push(`ห่างจากแนวรอยเลื่อน (${Math.round(i)} ม.) ปลอดภัยจากโซนหินบดแตก`);const h=Math.round(Math.max(5,Math.min(98,a+l+d)));let f,p,g,_;return h>=76?(f="very_high",p="สูงมาก",g="#dc2626",_="ห้ามตั้งชุมชนหรือก่อสร้างถาวร! พื้นที่มีความเสี่ยงดินโคลนถล่มระดับสูงมากตามเกณฑ์กรมทรัพยากรธรณี ควรอนุรักษ์เป็นป่าต้นน้ำและติดตั้งระบบเตือนภัย"):h>=55?(f="high",p="สูง",g="#ea580c",_=s.id==="P"?"ไม่เหมาะตั้งชุมชนชิดเชิงผา! เสี่ยงหินร่วงและหลุมยุบคาร์สต์ แต่มีศักยภาพเป็นแหล่งทรัพยากรหินปูน/วัสดุก่อสร้างเด่นใน จ.ยะลา หรือแหล่งเรียนรู้ธรณีวิทยาเมื่อกำหนดแนวกันชนปลอดภัย":r?"ไม่เหมาะตั้งชุมชน! อยู่ในเขตหินแตกหักของแนวรอยเลื่อนและชั้นหินเปราะ เสี่ยงดินถล่มและฐานรากทรุดตัว":"หลีกเลี่ยงการตั้งชุมชนและการเปิดหน้าดิน หากจำเป็นต้องใช้พื้นที่ต้องมีมาตรการวิศวกรรมป้องกันลาดพัง"):h>=32?(f="moderate",p="ปานกลาง",g="#d97706",_="ใช้ประโยชน์ด้านเกษตรกรรมได้ แต่หากก่อสร้างอาคารควรสำรวจชั้นดิน/ฐานรากและวางระบบระบายน้ำป้องกันการกัดเซาะ"):(f="low",p="ต่ำ",g="#16a34a",_=s.id==="Qa"&&n<200&&e<98?"ความเสี่ยงดินถล่มต่ำ แต่เนื่องจากอยู่ใกล้ร่องน้ำคลองบาเจาะและระดับต่ำ ควรระวังน้ำป่าไหลหลาก (เหมาะทำเกษตรมากกว่าตั้งชุมชน)":"เหมาะสมที่สุดสำหรับตั้งชุมชนและอาคารสาธารณะ! ความลาดชันต่ำ หินฐานมั่นคง ห่างจากแนวรอยเลื่อน และพ้นแนวน้ำป่าไหลหลาก"),{level:f,labelThai:p,score:h,color:g,factorsThai:c,recommendationThai:_}}function Rh(s,t){const e=Math.max(0,Math.min(Jt,s)),n=Math.max(0,Math.min(Jt,t)),i=we(e,n),r=Qn(e,n,i.elevation,i.elevation,i.distToMainStream,i.distToTributary),o=jl[r],a=hc(e,n),l=a<rr,c=dc(r,i.slopeDeg,l),d=Ch(o,i.slopeDeg,i.elevation,i.distToMainStream,a,l,c);return{rockUnit:o,distToFaultM:a,inFaultZone:l,regolithDepthM:c,landslide:d}}function Ph(s,t,e=120){const n=Math.hypot(t.x-s.x,t.y-s.y),i=-120;if(n<1)return{start:s,end:t,totalDistM:0,minZ:i,maxZ:500,columns:[],faultIntersections:[]};const r=[];let o=100;const a=5;for(let p=0;p<=e;p++){const g=p/e,_=Math.max(0,Math.min(Jt,s.x+(t.x-s.x)*g)),m=Math.max(0,Math.min(Jt,s.y+(t.y-s.y)*g)),u=we(_,m),b=u.elevation;b>o&&(o=b);const x=hc(_,m)<rr,P=Qn(_,m,b,b,u.distToMainStream,u.distToTributary),C=[];let A=i,E=Qn(_,m,i,b,u.distToMainStream,u.distToTributary);for(let v=i+a;v<b;v+=a){const y=Qn(_,m,v,b,u.distToMainStream,u.distToTributary);if(y!==E){let w=v-a,L=v;for(let O=0;O<5;O++){const W=.5*(w+L);Qn(_,m,W,b,u.distToMainStream,u.distToTributary)===E?w=W:L=W}const D=.5*(w+L);C.push({zBottom:A,zTop:D,rockUnit:E}),A=D,E=y}}if(P!==E){let v=Math.max(A,b-a),y=b;for(let L=0;L<5;L++){const D=.5*(v+y);Qn(_,m,D,b,u.distToMainStream,u.distToTributary)===E?v=D:y=D}const w=.5*(v+y);w>A+.2&&C.push({zBottom:A,zTop:w,rockUnit:E}),C.push({zBottom:w,zTop:b,rockUnit:P})}else C.push({zBottom:A,zTop:b,rockUnit:E});if((P==="Trgr"||P==="CP")&&C.length>0){const v=dc(P,u.slopeDeg,x),y=C[C.length-1],w=Math.min(v,(y.zTop-y.zBottom)*.45);if(w>=1.2){const L=y.zTop-w;y.zTop=L,C.push({zBottom:L,zTop:b,rockUnit:P,isRegolith:!0})}}r.push({distM:g*n,x:_,y:m,surfaceElev:b,slopeDeg:u.slopeDeg,surfaceRock:P,inFaultZone:x,layers:C})}const l=[],c=(t.x-s.x)/n,d=(t.y-s.y)/n,h=c*lr+d*cr;for(let p=0;p<r.length-1;p++){const g=r[p],_=r[p+1],m=fo(g.x,g.y,g.surfaceElev),u=fo(_.x,_.y,_.surfaceElev);if(m<=0&&u>=0||m>=0&&u<=0){const b=Math.abs(m)+Math.abs(u),T=b>1e-6?Math.abs(m)/b:.5,x=g.x+(_.x-g.x)*T,P=g.y+(_.y-g.y)*T,C=ac(x,P);if(C>=or-80&&C<=ar+80){const A=g.distM+(_.distM-g.distM)*T,E=de(x,P),y=Math.atan(h*sa)*180/Math.PI;l.push({distM:A,surfaceZ:E,bottomZ:i,dipApparentDeg:y,faultNameThai:ha[0].nameThai});break}}}const f=Math.max(460,Math.ceil((o+45)/50)*50);return{start:s,end:t,totalDistM:n,minZ:i,maxZ:f,columns:r,faultIntersections:l}}const ti={getRockCatalog(){return Ri},getRockUnitById(s){return jl[s]},getRockUnitAt:lc,getSurfaceRockUnit:cc,getGeologyAtPoint:Rh,getFaultLines(){return ha},getFoldAxes(){return wh},getStrikeDipSymbols(){return Ah},sampleSubsurfaceCrossSection:Ph},hr=[{id:"valley-cross",labelThai:"ตัดขวางยอดเขาบาเจาะ – คลองบาเจาะ – ผาหินปูน",transect:{start:{x:650,y:3180},end:{x:3420,y:2980}}},{id:"fault-cross",labelThai:"ตัดขวางเนินตะพัก SW – รอยคดโค้ง/รอยเลื่อน – ผาหินปูน NE",transect:{start:{x:1450,y:820},end:{x:3320,y:3180}}}],Ia={explore:{id:"explore",badgeThai:"โหมดสำรวจอิสระ • สสวท. บทที่ 6 (มาตราส่วนจำลอง 1:50,000)",titleThai:"สำรวจลุ่มน้ำคลองบาเจาะ 2 มิติ ↔ 3 มิติ และชั้นหินธรณีวิทยา",durationThai:"ปูพื้นฐานก่อนทำภารกิจ",nrcComponentThai:"กรอบ NRC (2006): เชื่อมโยงมโนทัศน์เชิงพื้นที่ + เครื่องมือแทนข้อมูล 2D/3D",scenarioThai:"พื้นที่จำลองลุ่มน้ำคลองบาเจาะ จังหวัดยะลา มาตราส่วนจำลอง 1:50,000 (อ้างอิงคู่มือครู สสวท. ม.4 เล่ม 2 บทที่ 6) ใช้ฝึกอ่านเส้นชั้นความสูง หุบเขา สันเขา โครงสร้างรอยเลื่อน–รอยคดโค้ง และหน่วยหินโทนสีมาตรฐาน สสวท. หน้า 79 ก่อนเข้าสู่ภารกิจทั้ง 3 แผน",stepsThai:["หมุนแบบจำลอง 3 มิติเทียบกับความถี่ของเส้นชั้นความสูงบนแผนที่ 2 มิติ",'ใช้เครื่องมือ "ลากตัดขวาง A–B" เพื่อสังเกตกราฟภาคตัดขวางภูมิประเทศและภาพตัดขวางชั้นหินใต้ดิน','ทดลองใช้ "หยดน้ำ" บนสันเขาและลาดเขาเพื่อดูทิศทางการไหลตั้งฉากกับเส้นชั้นความสูง','เปิด "ชั้นข้อมูลธรณีวิทยา" และ "รอยเลื่อนและรอยคดโค้ง" เพื่อสำรวจโทนสีมาตรฐาน สสวท. หน้า 79'],defaultTransect:hr[0].transect},mission1:{id:"mission1",badgeThai:"ภารกิจที่ 1 (2 คาบ) • หัวข้อ 6.2 + 6.4 ภูมิประเทศ • ใบกิจกรรม E₁",titleThai:"วางแผนเส้นทางอพยพปลอดภัยในพื้นที่คลองบาเจาะ จ.ยะลา",durationThai:"2 คาบเรียน",nrcComponentThai:"องค์ประกอบที่ 1 (NRC, 2006): การแปลความหมายและเชื่อมโยงมิติ (2D → 3D)",scenarioThai:'เกิดฝนตกหนักและน้ำป่าไหลหลากในลุ่มน้ำคลองบาเจาะ ชุมชนต้องวางแผนเส้นทางอพยพ/เส้นทางสำรวจจาก "หมู่บ้านคลองบาเจาะ (2150, 1120)" ไปยัง "จุดปลอดภัยเนินโรงเรียนบนสันเขา (920, 2200)" บนแผนที่ภูมิประเทศมาตราส่วนจำลอง 1:50,000 โดยเปรียบเทียบเส้นทาง A, B, C เพื่อเลือกเส้นทางที่ลาดชันน้อยและปลอดภัยที่สุด (หลีกเลี่ยงทางชัน > 22°)',stepsThai:["กดเปรียบเทียบเส้นทาง A (ตัดผาชัน), เส้นทาง C (ทางเลือกกึ่งกลาง) และเส้นทาง B (อ้อมสันเนินลาดน้อย) บนแผนที่ 2D/3D และกราฟภาคตัดขวาง",'ใช้เครื่องมือ "วาดเส้นทาง" แตะออกแบบเส้นทางอพยพของกลุ่มคุณเองจากหมู่บ้านถึงจุดปลอดภัย',"เปรียบเทียบระยะทางกับความชันสูงสุด (เกณฑ์ปลอดภัย ≤ 22° / เหมาะสมมาก ≤ 15°) แล้วตอบคำถามและสรุปลงใบกิจกรรมที่ 1 (E₁)"],defaultTransect:{start:{x:2150,y:1120},end:{x:920,y:2200}}},mission2:{id:"mission2",badgeThai:"ภารกิจที่ 2 (2 คาบ) • หัวข้อ 6.2 + 6.3 • ใบกิจกรรม E₁",titleThai:"เลือกจุดสร้างฝายชะลอน้ำและสำรวจธรณีวิทยาพื้นที่ต้นน้ำ",durationThai:"2 คาบเรียน",nrcComponentThai:"องค์ประกอบที่ 2 (NRC, 2006): การวิเคราะห์ความสัมพันธ์เชิงพื้นที่ (ร่องน้ำ–ทิศทางน้ำ–สัญลักษณ์ธรณีวิทยา)",scenarioThai:"ชุมชนสวนยางพาราและสวนผลไม้คลองบาเจาะ จ.ยะลา ต้องการเลือกตำแหน่งสร้างฝายชะลอน้ำต้นน้ำ 1 จุด จาก 4 ตัวเลือก (W1–W4) ควบคู่กับการเปิดชั้นข้อมูลแผนที่ธรณีวิทยา (โทนสีมาตรฐาน สสวท. หน้า 79) เพื่อแปลความหมายรหัสอายุหิน ชนิดหิน และโครงสร้างรอยเลื่อน–รอยคดโค้งในพื้นที่ต้นน้ำ",stepsThai:['ใช้เครื่องมือ "หยดน้ำ" บนยอดเขาและลาดเขาหลายจุดเพื่อสังเกตทิศทางน้ำไหลเทียบกับเส้นชั้นความสูงรูปตัว V แล้วเลือกจุดสร้างฝายที่เหมาะที่สุด (W1–W4)','กดปุ่มเปิด "ชั้นข้อมูลธรณีวิทยา + รอยเลื่อน/รอยคดโค้ง" เพื่อสำรวจชนิดหิน รหัสอายุหิน และโครงสร้างธรณีวิทยาในพื้นที่ต้นน้ำ','ตอบคำถามกฎรูปตัว V ทำ "ตารางแปลสัญลักษณ์แผนที่ธรณีวิทยา (สสวท. หน้า 79)" และบันทึกเหตุผลลงใบกิจกรรมที่ 2 (E₁)'],defaultTransect:{start:{x:1120,y:2450},end:{x:3020,y:2450}}},mission3:{id:"mission3",badgeThai:"ภารกิจที่ 3 (2 คาบ) • หัวข้อ 6.4 บูรณาการ • ใบกิจกรรม E₁",titleThai:"ประเมินพื้นที่ตั้งชุมชน จุดเสี่ยงดินถล่ม และแหล่งทรัพยากรหิน จ.ยะลา",durationThai:"2 คาบเรียน",nrcComponentThai:"องค์ประกอบที่ 3 (NRC, 2006): การให้เหตุผลเชิงพื้นที่เพื่อแก้ปัญหา (ภูมิประเทศ + ธรณีวิทยา + ทรัพยากร)",scenarioThai:"องค์กรปกครองส่วนท้องถิ่นใน จ.ยะลา ต้องวางแผนการใช้ประโยชน์ที่ดินอย่างยั่งยืน โดยซ้อนทับแผนที่ภูมิประเทศ (1:50,000) กับแผนที่ธรณีวิทยา (โทนสี สสวท. หน้า 79) แนวรอยเลื่อน–รอยคดโค้ง และภาพตัดขวางชั้นหินใต้ดิน เพื่อประเมินเขต Z1–Z4 ทั้งด้านการเลือกพื้นที่ตั้งชุมชนใหม่ที่ปลอดภัย การเฝ้าระวังดินถล่ม และการวางแผนใช้ประโยชน์แหล่งทรัพยากรหินปูนของจังหวัดยะลา",stepsThai:["สังเกตภาพตัดขวางชั้นหินใต้ดิน (A–A') แนวรอยคดโค้งประทุนคว่ำ/ประทุนหงาย และแนวรอยเลื่อนควบคู่กับแผนที่ 2D/3D","แตะเปรียบเทียบเขต Z1, Z2, Z3 และ Z4 เพื่อตรวจสอบชนิดหิน โทนสี/อายุหิน ความลาดชัน ระยะห่างรอยเลื่อน และศักยภาพแหล่งทรัพยากรหิน","เลือกเขตตั้งชุมชนที่ปลอดภัยที่สุด ตอบคำถามวิเคราะห์ธรณีวิทยาและคำถามวางแผนแหล่งทรัพยากรหิน แล้วสรุปลงใบกิจกรรมที่ 3 (E₁)"],defaultTransect:{start:{x:1150,y:3100},end:{x:3320,y:2700}}}},_s={direct:{id:"direct",labelThai:"เส้นทางตรง A (ตัดผาชัน >35°)",shortDescThai:"ระยะทางสั้นที่สุด (~1,651 ม.) แต่ตัดตรงข้ามแนวเส้นชั้นความสูงถี่มาก ชันถึง ~35.7° อันตรายสูง",points:[{x:2150,y:1120},{x:1780,y:1500},{x:1440,y:1880},{x:920,y:2200}]},moderate:{id:"moderate",labelThai:"เส้นทางกึ่งกลาง C (ลาดปานกลาง ~19°)",shortDescThai:"ระยะทางปานกลาง (~1,898 ม.) เลี่ยงยอดผาชันสุดได้ แต่ยังมีช่วงลาดเอียง 15–22° ต้องใช้ความระมัดระวัง",points:[{x:2150,y:1120},{x:1780,y:1e3},{x:1360,y:1350},{x:1170,y:1820},{x:920,y:2200}]},gentle:{id:"gentle",labelThai:"เส้นทางอ้อมสันเนิน B (ลาดน้อย ~6.4°)",shortDescThai:"ระยะทางยาวกว่า (~2,399 ม.) แต่อ้อมตามสันเนินตะวันตกเฉียงใต้ที่เส้นชั้นความสูงห่าง ปลอดภัยที่สุด",points:[{x:2150,y:1120},{x:1840,y:860},{x:1380,y:980},{x:1020,y:1320},{x:760,y:1720},{x:760,y:2040},{x:920,y:2200}]}},Ua={promptThai:"ตรวจสอบความเข้าใจ (2D → 3D): เมื่อเปรียบเทียบเส้นทาง A, B และ C ข้อใดอธิบายความสัมพันธ์ระหว่างเส้นชั้นความสูงกับความปลอดภัยในการอพยพได้ถูกต้องที่สุด?",choices:[{id:"m1-a",labelThai:"ก. เส้นทาง A ปลอดภัยที่สุดเพราะสั้นที่สุด แม้จะตัดผ่านบริเวณเส้นชั้นความสูงชิดกันมาก (>35°)",isCorrect:!1,feedbackThai:"ยังไม่ถูกต้อง — เส้นชั้นความสูงที่ชิด/ถี่มากหมายถึงหน้าผาหรือทางลาดชันจัด (>22°) ซึ่งอันตรายมากต่อการอพยพและเสี่ยงลื่นไถล"},{id:"m1-b",labelThai:"ข. เส้นทาง B ปลอดภัยที่สุดเพราะเดินเลียบแนวเส้นชั้นความสูงห่าง (ชันสูงสุด ~6.4°) ขณะที่ C ชันปานกลาง (~19°) และ A ชันอันตราย (~35.7°)",isCorrect:!0,feedbackThai:"ถูกต้องยอดเยี่ยม! การอ่านความถี่เส้นชั้นความสูงและภาคตัดขวางช่วยชั่งน้ำหนักระยะทางกับความลาดชันได้ชัดเจน (B ลาดน้อยปลอดภัยที่สุดสำหรับนักเรียนและผู้สูงอายุ)"},{id:"m1-c",labelThai:"ค. เส้นทาง C ชันมากกว่าเส้นทาง A เพราะมีระยะทางยาวกว่า",isCorrect:!1,feedbackThai:"คลาดเคลื่อน — ระยะทางยาวกว่าไม่ได้แปลว่าชันกว่า หากอ้อมไปตามบริเวณที่เส้นชั้นความสูงห่างกัน ความลาดชันจะลดลงมาก"},{id:"m1-d",labelThai:"ง. เส้นชั้นความสูงบนแผนที่ 1:50,000 บอกได้เฉพาะทิศทาง ไม่สามารถใช้ประเมินความลาดชันได้",isCorrect:!1,feedbackThai:"คลาดเคลื่อน — ระยะห่างระหว่างเส้นชั้นความสูงเป็นตัวบ่งชี้ความลาดชันโดยตรง (เส้นถี่ = ลาดชันมาก, เส้นห่าง = ลาดชันน้อย)"}]},Kn=[{id:"W1",labelThai:"จุด W1: หุบเขาแคบจุดบรรจบคลองบาเจาะ–ห้วยน้ำใส",shortLabel:"W1 จุดบรรจบลำน้ำ",x:2070,y:2450,markerColor:"#0f766e",verdict:"optimal",verdictBadgeThai:"เหมาะสมที่สุด",landformSummaryThai:"หุบเขาแคบรูปตัว V • จุดบรรจบ 2 ลำน้ำ • เหนือหมู่บ้านและพื้นที่เกษตร",diagnosticFeedbackThai:"ถูกต้องและเหมาะสมที่สุด! จุด W1 อยู่ในหุบเขาแคบที่เส้นชั้นความสูงโค้งรูปตัว V ชี้ขึ้นไปทางต้นน้ำ (ทิศเหนือ/ตะวันตกเฉียงเหนือ) ช่วยยึดหัวฝายกับผนังหุบเขาได้ดี รับน้ำจากพื้นที่รับน้ำกว้างทั้งคลองบาเจาะและห้วยน้ำใส และอยู่ระดับสูงกว่าชุมชนจึงส่งน้ำลงสู่สวนเกษตรได้สะดวก"},{id:"W2",labelThai:"จุด W2: ยอดเขาและสันเขาบาเจาะ",shortLabel:"W2 ยอดเขาบาเจาะ",x:840,y:3320,markerColor:"#b91c1c",verdict:"incorrect",verdictBadgeThai:"ไม่เหมาะสม",landformSummaryThai:"ยอดเขา/แนวสันปันน้ำ (~442 ม.) • น้ำไหลแยกออกทุกทิศทาง",diagnosticFeedbackThai:"ยังไม่เหมาะสม — จุด W2 อยู่บนยอดเขาและสันปันน้ำ (เส้นชั้นความสูงปิดเป็นวงซ้อนกัน) เมื่อทดลองหยดน้ำจะเห็นว่าน้ำไหลกระจายออกลงทุกทิศทาง จึงไม่มีพื้นที่รับน้ำต้นน้ำสำหรับกักเก็บในฝาย"},{id:"W3",labelThai:"จุด W3: ที่ราบลุ่มตอนล่างใต้หมู่บ้าน",shortLabel:"W3 ที่ราบลุ่มตอนล่าง",x:2500,y:450,markerColor:"#d97706",verdict:"suboptimal",verdictBadgeThai:"เหมาะน้อย",landformSummaryThai:"ที่ราบลุ่มกว้างขวาง • เส้นชั้นความสูงห่าง • อยู่ต่ำกว่าหมู่บ้าน",diagnosticFeedbackThai:"ยังไม่เหมาะสมที่สุด — จุด W3 อยู่ในที่ราบลุ่มน้ำท่วมถึงตอนล่างซึ่งหุบเขากว้างมาก ต้องสร้างสันฝายยาวและสิ้นเปลืองงบประมาณ อีกทั้งอยู่ต่ำกว่าหมู่บ้านคลองบาเจาะ จึงไม่สามารถชะลอน้ำหลากก่อนถึงชุมชนหรือส่งน้ำตามแรงโน้มถ่วงขึ้นไปใช้ได้"},{id:"W4",labelThai:"จุด W4: หุบเขาแคบห้วยน้ำใสตอนบน",shortLabel:"W4 ห้วยน้ำใสตอนบน",x:1650,y:2840,markerColor:"#2563eb",verdict:"partial",verdictBadgeThai:"พอใช้ได้ (รองลงมา)",landformSummaryThai:"หุบเขาแคบลำน้ำสาขาตะวันตก • พื้นที่รับน้ำจำกัดเฉพาะห้วยน้ำใส",diagnosticFeedbackThai:"พอใช้ได้ แต่ยังไม่คุ้มค่าเท่า W1 — จุด W4 มีลักษณะหุบเขาแคบรูปตัว V สร้างฝายได้จริง แต่อยู่เฉพาะบนลำน้ำสาขาห้วยน้ำใส จึงรับปริมาณน้ำได้น้อยกว่าและไม่สามารถชะลอน้ำหลากจากคลองบาเจาะสายหลักได้ ลองเปรียบเทียบกับจุดบรรจบลำน้ำ W1"}],Na={promptThai:"ตรวจสอบกฎรูปตัว V (Rule of V's): เมื่อเส้นชั้นความสูงตัดผ่านหุบเขาหรือร่องน้ำ ปลายแหลมของรูปตัว V ชี้ไปในทิศใด?",choices:[{id:"m2-a",labelThai:"ก. ชี้ไปทางต้นน้ำ (ทิศที่ระดับความสูงมากกว่า) ส่วนน้ำไหลไปทางด้านเปิดของตัว V",isCorrect:!0,feedbackThai:"ถูกต้องแม่นยำ! ปลายแหลมของเส้นชั้นความสูงรูปตัว V จะชี้ขึ้นสู่ที่สูง (ต้นน้ำ) เสมอ ดังนั้นน้ำจึงไหลจากปลายแหลมลงสู่ด้านเปิดของตัว V"},{id:"m2-b",labelThai:"ข. ชี้ไปทางปลายน้ำ (ทิศที่ระดับความสูงต่ำกว่า) เหมือนหัวลูกศรบอกทิศน้ำไหล",isCorrect:!1,feedbackThai:'ระวังความเข้าใจคลาดเคลื่อนที่พบบ่อย! ปลายแหลมของเส้นชั้นความสูงรูปตัว V ไม่ได้ชี้ตามน้ำ แต่ชี้ "ทวนน้ำ" ขึ้นสู่ที่สูง ลองใช้เครื่องมือหยดน้ำตรวจสอบบนแผนที่ 2D'},{id:"m2-c",labelThai:"ค. ชี้ขนานกับทิศเหนือ–ใต้เสมอ โดยไม่ขึ้นกับระดับความสูงของหุบเขา",isCorrect:!1,feedbackThai:"ยังไม่ถูกต้อง — ทิศของตัว V ขึ้นอยู่กับทิศต้นน้ำของแต่ละลำน้ำ เช่น ห้วยน้ำใสชี้ไปทางตะวันตกเฉียงเหนือ ส่วนห้วยผาหินปูนชี้ไปทางตะวันออกเฉียงเหนือ"},{id:"m2-d",labelThai:"ง. เส้นรูปตัว V ใช้ระบุยอดเขาสูงเท่านั้น ไม่เกี่ยวข้องกับร่องน้ำ",isCorrect:!1,feedbackThai:"ยังไม่ถูกต้อง — ยอดเขาจะแสดงเป็นวงปิดซ้อนกัน ส่วนเส้นโค้งรูปตัว V ที่มีปลายแหลมชี้ขึ้นที่สูงคือลักษณะเด่นของหุบเขาและร่องน้ำ"}]},Fa=[{id:"opt-qa",labelThai:"ยุคควอเทอร์นารี — ตะกอนน้ำพา ที่ราบลุ่มลำน้ำ (เกษตรกรรม/ชุมชน)"},{id:"opt-trgr",labelThai:"ยุคไทรแอสซิก — หินแกรนิตแทรกซอน (+) แนวเทือกเขาภาคใต้"},{id:"opt-p",labelThai:"ยุคเพอร์เมียน — หินปูนกลุ่มหินราชบุรี (ภูมิประเทศคาสต์/แหล่งหิน)"},{id:"opt-cp",labelThai:"ยุคคาร์บอนิเฟอรัส–เพอร์เมียน — หินดินดาน หินทราย หินโคลน"},{id:"opt-sd",labelThai:"ยุคไซลูเรียน–ดีโวเนียน — หินแปรฟิลไลต์และหินควอร์ตไซต์"},{id:"opt-struct",labelThai:"โครงสร้างธรณีวิทยา — แนวรอยเลื่อนและแนวรอยคดโค้งประทุนคว่ำ/หงาย"}],vs=[{id:"qa",codeLabel:"Q / Qa",ipstColorNameThai:"สีเหลืองอ่อน (สสวท. หน้า 79)",swatchBg:"#F7E98E",swatchBorder:"#9E8B24",correctOptionId:"opt-qa",hintThai:"ตะกอนอายุน้อยสุดสะสมตามแนวคลองบาเจาะและที่ราบลุ่มตอนล่าง"},{id:"trgr",codeLabel:"Tr / Trgr (+)",ipstColorNameThai:"สีม่วง + สัญลักษณ์ + (สสวท. หน้า 79)",swatchBg:"#A982CA",swatchBorder:"#5B397A",correctOptionId:"opt-trgr",hintThai:"หินอัคนีแทรกซอนยุคไทรแอสซิกบริเวณเทือกเขาบาเจาะ–สันกาลาคีรี"},{id:"p",codeLabel:"P",ipstColorNameThai:"สีส้ม (สสวท. หน้า 79)",swatchBg:"#F29C4B",swatchBorder:"#A65514",correctOptionId:"opt-p",hintThai:"ภูเขาหินปูนผาชันด้านตะวันออกเฉียงเหนือ (ผาหินปูนถ้ำคีรี)"},{id:"cp",codeLabel:"C / CP",ipstColorNameThai:"สีเทาอมฟ้า (สสวท. หน้า 79)",swatchBg:"#8FA9BE",swatchBorder:"#486278",correctOptionId:"opt-cp",hintThai:"กลุ่มหินตะกอนเนื้อประสมบริเวณเนินเขาตอนกลางและตะวันออก"},{id:"sd",codeLabel:"S / D (SD)",ipstColorNameThai:"สีชมพูอมเทา (สสวท. หน้า 79)",swatchBg:"#CFA5B0",swatchBorder:"#7C515E",correctOptionId:"opt-sd",hintThai:"หน่วยหินฐานอายุแก่สุด โผล่บริเวณเนินตะพักด้านตะวันตกเฉียงใต้"},{id:"struct",codeLabel:"U/D & ←|→",ipstColorNameThai:"เส้นรอยเลื่อน & แนวแกนรอยคดโค้ง",swatchBg:"#FEE2E2",swatchBorder:"#991B1B",correctOptionId:"opt-struct",hintThai:"แสดงการเคลื่อนเลื่อนของชั้นหินและการโก่งโค้งเป็นประทุนคว่ำ/ประทุนหงาย"}],jn=[{id:"Z1",labelThai:"เขต ก (Z1): ไหล่เขาหินแกรนิตชันด้านตะวันตกเฉียงเหนือ",shortLabel:"Z1 ไหล่เขาแกรนิต",x:1250,y:3050,markerColor:"#7e22ce",isOptimal:!1,verdictBadgeThai:"เสี่ยงสูงมาก (ควรอนุรักษ์ป่าต้นน้ำ)",expectedHazardThai:"หินแกรนิตยุคไทรแอสซิก (Trgr สีม่วง) ผุพังเป็นดินทรายหนา + ลาดชันสูง (> 22°)",resourceNoteThai:"เหมาะอนุรักษ์เป็นพื้นที่ป่าต้นน้ำ–กันชนดินถล่ม ห้ามตั้งชุมชน",diagnosticFeedbackThai:"ไม่เหมาะตั้งชุมชน! เขต ก (Z1) อยู่บนลาดเขาชันของมวลหินแกรนิตยุคไทรแอสซิก (Trgr โทนสีม่วง สสวท. หน้า 79) ซึ่งผุพังเป็นชั้นดินทรายหนา เมื่อฝนตกหนักน้ำซึมสะสมทำให้เกิดดินถล่มได้ง่ายมาก ควรกำหนดเป็นเขตป่าต้นน้ำและเขตเฝ้าระวังภัยพิบัติ"},{id:"Z2",labelThai:"เขต ข (Z2): พื้นที่แนวรอยเลื่อนและหินโคลน/ดินดาน",shortLabel:"Z2 แนวรอยเลื่อน CP",x:2650,y:2400,markerColor:"#486278",isOptimal:!1,verdictBadgeThai:"เสี่ยงสูง (แนวรอยเลื่อน)",expectedHazardThai:"พาดผ่านแนวรอยเลื่อน + หินดินดาน/ทราย/โคลน (CP สีเทาอมฟ้า) แตกหักง่าย",resourceNoteThai:"ไม่เหมาะก่อสร้างอาคารขนาดใหญ่และไม่เหมาะทำเหมืองหินเพราะหินแตกร้าว",diagnosticFeedbackThai:"ไม่เหมาะตั้งชุมชน! เขต ข (Z2) ตั้งอยู่บนแนวรอยเลื่อนย่อยบาเจาะ–คลองมะรุ่ย และรองรับด้วยหินดินดาน/หินทราย/หินโคลน (CP โทนสีเทาอมฟ้า สสวท. หน้า 79) ที่แตกร้าวและผุพังตามแนวรอยเลื่อน ส่งผลให้ชั้นดินไม่มั่นคงและเสี่ยงดินถล่มสูง"},{id:"Z3",labelThai:"เขต ค (Z3): เชิงผาหินปูนถ้ำคีรีด้านตะวันออกเฉียงเหนือ",shortLabel:"Z3 เชิงผาหินปูน P",x:3100,y:2950,markerColor:"#c25914",isOptimal:!1,verdictBadgeThai:"เสี่ยงหินร่วง • ศักยภาพแหล่งทรัพยากรหินปูน",expectedHazardThai:"เชิงผาหินปูนยุคเพอร์เมียน (P สีส้ม) ชันจัด เสี่ยงหินร่วงและโพรงคาร์สต์",resourceNoteThai:"แหล่งทรัพยากรหินปูน/วัสดุก่อสร้างเด่นใน จ.ยะลา (ต้องมีแนวกันชนปลอดภัย)",diagnosticFeedbackThai:"ไม่เหมาะตั้งชุมชนชิดหน้าผา แต่มีคุณค่าด้านทรัพยากรธรณี! เขต ค (Z3) เป็นหินปูนยุคเพอร์เมียน (P โทนสีส้ม สสวท. หน้า 79) ที่มีความชันสูงและมีโพรงละลายแบบคาร์สต์จึงเสี่ยงหินร่วง/หลุมยุบต่อบ้านเรือน แต่เป็นแหล่งทรัพยากรหินปูนและวัสดุก่อสร้างที่โดดเด่นของ จ.ยะลา (หรือพัฒนาเป็นแหล่งธรณีท่องเที่ยวโดยจัดแนวกันชนปลอดภัย)"},{id:"Z4",labelThai:"เขต ง (Z4): เนินตะพักลำน้ำด้านตะวันตกเฉียงใต้",shortLabel:"Z4 เนินตะพักปลอดภัย",x:1750,y:800,markerColor:"#15803d",isOptimal:!0,verdictBadgeThai:"ปลอดภัยและเหมาะสมตั้งชุมชนที่สุด",expectedHazardThai:"ลาดเอียงน้อย (< 10°) • ห่างรอยเลื่อน • ฐานหินแปร (SD สีชมพูอมเทา) มั่นคง • พ้นน้ำท่วม",resourceNoteThai:"เหมาะที่สุดสำหรับขยายชุมชน โรงเรียน และโครงสร้างพื้นฐาน",diagnosticFeedbackThai:"ถูกต้องและเหมาะสมตั้งชุมชนที่สุด! เขต ง (Z4) ตั้งอยู่บนเนินตะพักลำน้ำด้านตะวันตกเฉียงใต้ที่ลาดเอียงน้อย (< 10°) ห่างไกลแนวรอยเลื่อน พ้นแนวร่องน้ำท่วมหลัก และรองรับด้วยหินแปรยุคไซลูเรียน–ดีโวเนียน (SD โทนสีชมพูอมเทา สสวท. หน้า 79) ที่แข็งแรงมั่นคง"}],ka={promptThai:"คำถามที่ 1 (การตั้งชุมชน & โครงสร้างชั้นหิน): จากภาพตัดขวางชั้นหินคดโค้ง/รอยเลื่อนและแผนที่ธรณีวิทยา ข้อใดสรุปถูกต้องที่สุด?",choices:[{id:"m3-a",labelThai:"ก. หินแกรนิต (Trgr สีม่วง) มีอายุแก่ที่สุดเพราะอยู่สูงที่สุดบนยอดเขาบาเจาะ",isCorrect:!1,feedbackThai:'ยังไม่ถูกต้อง — สังเกตภาพตัดขวางชั้นหินใต้ดิน: หินแกรนิต (Trgr ยุคไทรแอสซิก) แทรกซอน "ตัดผ่าน" ชั้นหินพาลีโอโซอิก (SD, CP) ตามกฎการตัดผ่าน จึงมีอายุน้อยกว่าชั้นหินที่ถูกตัด'},{id:"m3-b",labelThai:"ข. เขต ง (Z4) เหมาะตั้งชุมชนที่สุดเพราะลาดเอียงน้อย ห่างไกลรอยเลื่อน และรองรับด้วยหินแปร SD ที่มั่นคง ขณะที่ SD แก่กว่า CP และ P ตามกฎการลำดับชั้นหิน",isCorrect:!0,feedbackThai:"ถูกต้องครบถ้วน! การวางแผนตั้งชุมชนต้องบูรณาการความลาดชัน ชนิดหิน ระยะห่างแนวรอยเลื่อน และโครงสร้างชั้นหินใต้ดิน (SD ล่างสุดแก่สุด → CP → P ด้านบนอ่อนสุด)"},{id:"m3-c",labelThai:"ค. เขต ข (Z2) เหมาะตั้งชุมชนที่สุดเพราะแนวรอยเลื่อนช่วยลดความเสี่ยงดินถล่ม",isCorrect:!1,feedbackThai:"คลาดเคลื่อน — แนวรอยเลื่อนทำให้หินดินดาน/หินโคลน (CP) แตกร้าวและลดความแข็งแรง เมื่อฝนตกหนักจะยิ่งเสี่ยงดินถล่มและโครงสร้างทรุดตัว"},{id:"m3-d",labelThai:"ง. แนวรอยคดโค้ง (Fold) บนแผนที่ธรณีวิทยาหมายถึงแนวเส้นชั้นความสูงของลำน้ำ",isCorrect:!1,feedbackThai:"คลาดเคลื่อน — แนวรอยคดโค้ง (ประทุนคว่ำ/ประทุนหงาย) คือโครงสร้างการโก่งตัวของชั้นหินใต้ดินจากแรงบีบอัดทางธรณีวิทยา ไม่ใช่เส้นชั้นความสูง"}]},Oa={promptThai:'คำถามที่ 2 (การวางแผนแหล่งทรัพยากรหิน จ.ยะลา • หัวข้อ 6.4): หากท้องถิ่นต้องการวางแผนใช้ประโยชน์ "แหล่งทรัพยากรหินปูน/วัสดุก่อสร้าง" อย่างปลอดภัยโดยไม่กระทบชุมชน ควรวางแผนเขตใด?',choices:[{id:"m3r-a",labelThai:"ก. เขต ค (Z3) บริเวณหินปูนยุคเพอร์เมียน (P สีส้ม) โดยจัดแนวกันชนห่างจากชุมชนและควบคุมภัยหินร่วง/หลุมยุบ",isCorrect:!0,feedbackThai:"ถูกต้องแม่นยำ! หินปูนยุคเพอร์เมียน (P โทนสีส้ม สสวท. หน้า 79) เป็นแหล่งทรัพยากรหินปูนและวัสดุก่อสร้างสำคัญของ จ.ยะลา ไม่เหมาะสร้างบ้านชิดหน้าผา แต่สามารถบริหารจัดการเป็นแหล่งทรัพยากรหินหรือธรณีท่องเที่ยวโดยเว้นแนวกันชนปลอดภัยจากชุมชนที่เขต Z4"},{id:"m3r-b",labelThai:"ข. เขต ง (Z4) เพราะเป็นพื้นที่ราบเหมาะเปิดเหมืองหินปูนกลางย่านชุมชนใหม่",isCorrect:!1,feedbackThai:"ไม่เหมาะสม — เขต ง (Z4) เป็นหินแปร SD (สีชมพูอมเทา) ไม่ใช่แหล่งหินปูน และเป็นพื้นที่เหมาะสมที่สุดสำหรับตั้งชุมชนและโรงเรียน จึงไม่ควรทำเหมืองหินทับพื้นที่ชุมชน"},{id:"m3r-c",labelThai:"ค. เขต ข (Z2) เพราะหินดินดานในแนวรอยเลื่อนเป็นแหล่งหินปูนคุณภาพสูงที่สุด",isCorrect:!1,feedbackThai:"คลาดเคลื่อน — เขต ข (Z2) เป็นหินดินดาน/หินโคลน (CP สีเทาอมฟ้า) ที่แตกร้าวตามแนวรอยเลื่อน ไม่ใช่แหล่งหินปูนและไม่มั่นคงต่อการทำเหมือง"},{id:"m3r-d",labelThai:"ง. เขต ก (Z1) เพราะชั้นดินทรายผุพังบนลาดชันหินแกรนิตเป็นแหล่งหินปูนธรรมชาติ",isCorrect:!1,feedbackThai:"คลาดเคลื่อน — เขต ก (Z1) เป็นหินแกรนิต (Trgr สีม่วง) ที่ลาดชันสูงและผุพังเสี่ยงดินถล่มสูงมาก ควรอนุรักษ์เป็นพื้นที่ป่าต้นน้ำ"}]};function Vn(s,t=null){return s==="mission1"?[{id:"village-start",label:"จุดเริ่ม: หมู่บ้านคลองบาเจาะ",x:2150,y:1120,color:"#b45309",badge:"เริ่ม"},{id:"shelter-goal",label:"เป้าหมาย: จุดปลอดภัยเนินโรงเรียน",x:920,y:2200,color:"#15803d",badge:"เป้าหมาย"}]:s==="mission2"?Kn.map(e=>({id:e.id,label:e.shortLabel,x:e.x,y:e.y,color:e.markerColor,selected:t===e.id,badge:e.id})):s==="mission3"?jn.map(e=>({id:e.id,label:e.shortLabel,x:e.x,y:e.y,color:e.markerColor,selected:t===e.id,badge:e.id})):[]}function Dh(s,t){const e=document.createElement("canvas"),n=24;e.width=n,e.height=n;const i=e.getContext("2d");if(!i)return t.color;switch(i.fillStyle=t.color,i.fillRect(0,0,n,n),i.strokeStyle=t.strokeColor,i.fillStyle=t.strokeColor,i.lineCap="round",t.pattern){case"granite":{i.globalAlpha=.42,i.lineWidth=1.3;const r=[[6,6],[18,10],[10,19],[20,21]];for(const[o,a]of r)i.beginPath(),i.moveTo(o-3,a),i.lineTo(o+3,a),i.moveTo(o,a-3),i.lineTo(o,a+3),i.stroke();break}case"limestone":{i.globalAlpha=.4,i.lineWidth=1.05,i.beginPath(),i.moveTo(0,8),i.lineTo(n,8),i.moveTo(0,16),i.lineTo(n,16),i.moveTo(0,24),i.lineTo(n,24),i.moveTo(8,0),i.lineTo(8,8),i.moveTo(20,8),i.lineTo(20,16),i.moveTo(12,16),i.lineTo(12,24),i.stroke();break}case"clastic":{i.globalAlpha=.42,i.lineWidth=1.15,i.beginPath(),i.moveTo(2,6),i.lineTo(10,6),i.moveTo(14,14),i.lineTo(22,14),i.moveTo(4,21),i.lineTo(13,21),i.stroke(),i.beginPath(),i.arc(17,6,1.1,0,Math.PI*2),i.arc(7,14,1.1,0,Math.PI*2),i.arc(19,21,1.1,0,Math.PI*2),i.fill();break}case"metamorphic":{i.globalAlpha=.38,i.lineWidth=1.2;for(const r of[6,14,22])i.beginPath(),i.moveTo(0,r),i.quadraticCurveTo(6,r-2.6,12,r),i.quadraticCurveTo(18,r+2.6,24,r),i.stroke();break}case"alluvium":{i.globalAlpha=.45;const r=[[4,5,1.4],[14,4,1],[21,9,1.5],[8,13,1.1],[17,16,1.5],[5,21,1.3],[19,22,1]];for(const[o,a,l]of r)i.beginPath(),i.arc(o,a,l,0,Math.PI*2),i.fill();break}}return s.createPattern(e,"repeat")??t.color}function Lh(s){const t=document.createElement("canvas");t.width=10,t.height=10;const e=t.getContext("2d");return e?(e.fillStyle="rgba(180, 83, 9, 0.38)",e.fillRect(0,0,10,10),e.strokeStyle="#78350f",e.lineWidth=1.3,e.beginPath(),e.moveTo(0,10),e.lineTo(10,0),e.moveTo(-5,5),e.lineTo(5,-5),e.moveTo(5,15),e.lineTo(15,5),e.stroke(),s.createPattern(t,"repeat")??"#92400e"):"#92400e"}class Ih{container;geology;onHoverDist;wrapper;headerBar;canvasWrap;canvas;tooltip;ctx;resizeObserver;section=null;highlightDistM=null;pointerDistM=null;pointerZ=null;patterns={};regolithPattern=null;lastPlotRect={left:52,top:20,right:300,bottom:160,width:248,height:140};width=600;height=220;constructor(t,e,n){this.container=t,this.geology=e??ti,this.onHoverDist=n,this.wrapper=document.createElement("div"),this.wrapper.className="geo-xsec-root",this.wrapper.style.cssText='display:flex;flex-direction:column;width:100%;height:100%;min-height:170px;position:relative;font-family:"Sarabun",sans-serif;background:#ffffff;overflow:hidden;',this.headerBar=document.createElement("div"),this.headerBar.className="geo-xsec-header",this.headerBar.style.cssText="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 12px;padding:4px 10px;border-bottom:1px solid #e2e8f0;background:#f8fafc;font-size:0.75rem;color:#334155;flex-shrink:0;",this.canvasWrap=document.createElement("div"),this.canvasWrap.style.cssText="position:relative;flex:1;min-height:84px;width:100%;overflow:hidden;",this.canvas=document.createElement("canvas"),this.canvas.style.cssText="display:block;width:100%;height:100%;touch-action:none;cursor:crosshair;",this.canvas.setAttribute("aria-label","ภาพตัดขวางโครงสร้างชั้นหินใต้ดิน A ถึง A แดช"),this.tooltip=document.createElement("div"),this.tooltip.className="geo-xsec-tooltip",this.tooltip.style.cssText="position:absolute;pointer-events:none;z-index:10;display:none;max-width:255px;padding:7px 9px;border-radius:8px;background:rgba(15,23,42,0.93);color:#f8fafc;font-size:0.74rem;line-height:1.38;box-shadow:0 6px 18px rgba(15,23,42,0.28);border:1px solid rgba(148,163,184,0.35);",this.canvasWrap.appendChild(this.canvas),this.canvasWrap.appendChild(this.tooltip),this.wrapper.appendChild(this.headerBar),this.wrapper.appendChild(this.canvasWrap),this.container.innerHTML="",this.container.appendChild(this.wrapper),this.ctx=this.canvas.getContext("2d"),this.initPatterns(),this.canvas.addEventListener("pointerdown",this.handlePointerMove),this.canvas.addEventListener("pointermove",this.handlePointerMove),this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.canvas.addEventListener("pointercancel",this.handlePointerLeave),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(this.canvasWrap),this.resize()}initPatterns(){if(this.ctx){for(const t of this.geology.getRockCatalog())this.patterns[t.id]=Dh(this.ctx,t);this.regolithPattern=Lh(this.ctx)}}update(t,e){this.section=t,e!==void 0&&(this.highlightDistM=e),this.updateHeaderBar(),this.render()}resize(){const t=this.canvasWrap.getBoundingClientRect(),e=Math.max(200,Math.floor(t.width)),n=Math.max(84,Math.floor(t.height));if(e===this.width&&n===this.height&&this.canvas.width>0){this.render();return}this.width=e,this.height=n;const i=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(e*i),this.canvas.height=Math.round(n*i),this.ctx&&this.ctx.setTransform(i,0,0,i,0,0),this.render()}destroy(){this.resizeObserver.disconnect(),this.canvas.removeEventListener("pointerdown",this.handlePointerMove),this.canvas.removeEventListener("pointermove",this.handlePointerMove),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.removeEventListener("pointercancel",this.handlePointerLeave),this.container.innerHTML=""}updateHeaderBar(){if(!this.section||this.section.columns.length<2){this.headerBar.innerHTML=`<strong style="color:#0f172a;">ภาพตัดขวางโครงสร้างชั้นหินใต้ดิน (A → A')</strong><span>ลากเส้นตัดขวาง A → B บนแผนที่เพื่อดูโครงสร้างชั้นหินใต้ดิน</span>`;return}const t=new Set;let e=!1;for(const a of this.section.columns)for(const l of a.layers)t.add(l.rockUnit),l.isRegolith&&(e=!0);const i=[...this.geology.getRockCatalog()].filter(a=>t.has(a.id)).sort((a,l)=>l.stratOrder-a.stratOrder).map(a=>`<span style="display:inline-flex;align-items:center;gap:4px;"><i style="width:11px;height:11px;border-radius:2px;background:${a.color};border:1px solid ${a.strokeColor};display:inline-block;"></i><strong>${a.dmrCode}</strong></span>`).join(""),r=e?'<span style="display:inline-flex;align-items:center;gap:4px;"><i style="width:11px;height:11px;border-radius:2px;background:repeating-linear-gradient(-45deg,#b45309,#b45309 2px,#fef3c7 2px,#fef3c7 4px);border:1px solid #78350f;display:inline-block;"></i>ดินผุ (Regolith)</span>':"",o=this.section.faultIntersections.length>0?'<span style="display:inline-flex;align-items:center;gap:4px;color:#991b1b;font-weight:700;">— รอยเลื่อน (↑/↓)</span>':"";this.headerBar.innerHTML=`
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong style="color:#0f172a;">ภาพตัดขวางชั้นหินใต้ดิน A → A'</strong>
        <span style="padding:1px 6px;border-radius:999px;background:#e2e8f0;color:#1e293b;font-weight:600;font-variant-numeric:tabular-nums;">${Math.round(this.section.totalDistM).toLocaleString()} ม.</span>
        <span style="color:#475569;">ชั้นหินคดโค้ง (SD → CP → P) | ตัดผ่าน: Trgr &amp; รอยเลื่อน (สี สสวท. หน้า 79)</span>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        ${i}
        ${r}
        ${o}
      </div>
    `}getPlotRect(){const t=this.height<150,e=t?48:54,n=Math.max(e+60,this.width-18),i=t?15:18,r=t?22:26,o=Math.max(i+42,this.height-r);return{left:e,top:i,right:n,bottom:o,width:n-e,height:o-i}}distToX(t,e,n){return n.left+t/(e||1)*n.width}elevToY(t,e,n,i){const r=(t-e)/(n-e||1);return i.bottom-r*i.height}handlePointerMove=t=>{if(!this.section||this.section.columns.length<2)return;const e=this.canvas.getBoundingClientRect(),n=t.clientX-e.left,i=t.clientY-e.top,r=this.lastPlotRect;if(n<r.left||n>r.right||i<r.top||i>r.bottom){this.handlePointerLeave();return}const o=(n-r.left)/r.width,a=Math.max(0,Math.min(this.section.totalDistM,o*this.section.totalDistM)),l=(r.bottom-i)/r.height,c=this.section.minZ+l*(this.section.maxZ-this.section.minZ);this.pointerDistM=a,this.pointerZ=c,this.onHoverDist?.(a),this.updateTooltip(n,i,a,c),this.render()};handlePointerLeave=()=>{this.pointerDistM=null,this.pointerZ=null,this.tooltip.style.display="none",this.onHoverDist?.(null),this.render()};findNearestColumn(t){if(!this.section||this.section.columns.length===0)return null;const e=this.section.columns,n=t/(this.section.totalDistM||1),i=Math.max(0,Math.min(e.length-1,Math.round(n*(e.length-1))));return e[i]}updateTooltip(t,e,n,i){const r=this.findNearestColumn(n);if(!r||!this.section){this.tooltip.style.display="none";return}const o=i<=r.surfaceElev;let a=r.surfaceRock,l=!1;if(o){for(const u of r.layers)if(i>=u.zBottom-.5&&i<=u.zTop+.5){a=u.rockUnit,l=!!u.isRegolith;break}}const c=this.geology.getRockUnitById(a),d=Math.max(0,r.surfaceElev-i),h=o?l?`<div style="color:#fcd34d;font-weight:700;">ชั้นดินผุพัง (Weathered Regolith) บน ${c.dmrCode}</div>`:`<div style="color:#cbd5e1;">ระดับที่ชี้: <strong>${Math.round(i)} ม.</strong> (ลึก ${Math.round(d)} ม. ใต้ผิวดิน)</div>`:`<div style="color:#93c5fd;">เหนือผิวดิน (ผิวดินอยู่ที่ ${r.surfaceElev.toFixed(1)} ม.)</div>`,f=r.inFaultZone?'<div style="margin-top:3px;color:#fca5a5;font-weight:700;">⚠ โซนแนวรอยเลื่อน (หินแตกบด)</div>':"";this.tooltip.innerHTML=`
      <div style="display:flex;align-items:center;gap:6px;margin-bottom:3px;">
        <span style="padding:1px 6px;border-radius:4px;background:${c.color};color:#0f172a;font-weight:700;font-size:0.72rem;">${c.dmrCode}</span>
        <strong>${c.nameThai}</strong>
      </div>
      <div style="color:#cbd5e1;font-size:0.7rem;margin-bottom:3px;">${c.ageThai}</div>
      <div>ระยะจาก A: <strong>${Math.round(n)} ม.</strong> • ผิวดิน <strong>${r.surfaceElev.toFixed(1)} ม.</strong> (ชัน ${r.slopeDeg.toFixed(1)}°)</div>
      ${h}
      ${f}
    `,this.tooltip.style.display="block";const p=this.tooltip.offsetWidth||220,g=this.tooltip.offsetHeight||86,_=t+14+p>this.width?Math.max(6,t-p-14):t+14,m=Math.max(6,Math.min(this.height-g-6,e-g*.5));this.tooltip.style.left=`${_}px`,this.tooltip.style.top=`${m}px`}render(){const t=this.ctx;if(!t)return;const e=this.width,n=this.height;t.clearRect(0,0,e,n);const i=this.getPlotRect();if(this.lastPlotRect=i,t.fillStyle="#ffffff",t.fillRect(0,0,e,n),!this.section||this.section.columns.length<2){t.fillStyle="#64748b",t.font='600 13px "Sarabun", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("ลากเส้นตัดขวาง A → B บนแผนที่ 2D เพื่อแสดงภาพตัดขวางชั้นหินใต้ดิน",e/2,n/2);return}const r=this.section,o=r.columns,a=r.minZ,l=r.maxZ,c=r.totalDistM,d=t.createLinearGradient(0,i.top,0,i.bottom);d.addColorStop(0,"#f0f9ff"),d.addColorStop(.65,"#f8fafc"),d.addColorStop(1,"#f1f5f9"),t.fillStyle=d,t.fillRect(i.left,i.top,i.width,i.height),t.save(),t.font='600 10.5px "Sarabun", sans-serif',t.textAlign="right",t.textBaseline="middle";const h=l-a>650?150:100,f=Math.ceil(a/h)*h;for(let E=f;E<=l;E+=h){const v=this.elevToY(E,a,l,i);t.strokeStyle=E===0?"#0284c7":"#e2e8f0",t.lineWidth=E===0?1.1:.8,t.setLineDash(E===0?[5,4]:[]),t.beginPath(),t.moveTo(i.left,v),t.lineTo(i.right,v),t.stroke(),t.setLineDash([]),t.fillStyle=E===0?"#0369a1":"#475569",t.fillText(`${E} ม.`,i.left-6,v)}t.restore(),t.save(),t.beginPath(),t.rect(i.left,i.top,i.width,i.height),t.clip();const p={},g=5,_=(l-a)/(i.height||1);for(let E=0;E<o.length-1;E++){const v=o[E],y=o[E+1],w=this.distToX(v.distM,c,i),L=this.distToX(y.distM,c,i)+.7;for(const D of v.layers){const O=y.layers.find(At=>At.rockUnit===D.rockUnit&&!!At.isRegolith==!!D.isRegolith);let W=D.zTop,H=D.zBottom,X=O?O.zTop:D.zTop,B=O?O.zBottom:D.zBottom;if(D.isRegolith){const At=g*_;H=Math.min(H,W-At),B=Math.min(B,X-At)}const J=this.elevToY(W,a,l,i),nt=this.elevToY(H,a,l,i),ut=this.elevToY(X,a,l,i),Mt=this.elevToY(B,a,l,i);if(t.beginPath(),t.moveTo(w,J),t.lineTo(L,ut),t.lineTo(L,Mt),t.lineTo(w,nt),t.closePath(),D.isRegolith?t.fillStyle=this.regolithPattern??"#b45309":t.fillStyle=this.patterns[D.rockUnit]??this.geology.getRockUnitById(D.rockUnit).color,t.fill(),!D.isRegolith&&E>4&&E<o.length-6){const At=Math.abs(nt-J),Y=1-Math.abs(E/o.length-.5)*.2,tt=At*Y,it=p[D.rockUnit];(!it||tt>it.score)&&(p[D.rockUnit]={score:tt,cx:(w+L)*.5,cy:(J+nt)*.5,yTop:Math.min(J,nt),yBot:Math.max(J,nt)})}}}t.strokeStyle="rgba(15, 23, 42, 0.52)",t.lineWidth=1.1;for(let E=0;E<o.length-1;E++){const v=o[E],y=o[E+1],w=this.distToX(v.distM,c,i),L=this.distToX(y.distM,c,i);for(const D of v.layers){if(D.isRegolith||D.zBottom<=a+.5)continue;const O=y.layers.find(W=>W.rockUnit===D.rockUnit&&!W.isRegolith);!O||O.zBottom<=a+.5||Math.abs(O.zBottom-D.zBottom)>28||(t.beginPath(),t.moveTo(w,this.elevToY(D.zBottom,a,l,i)),t.lineTo(L,this.elevToY(O.zBottom,a,l,i)),t.stroke())}}const m=[];if(a<0&&l>0){const E=this.elevToY(0,a,l,i);t.save(),t.strokeStyle="rgba(3, 105, 161, 0.6)",t.lineWidth=1,t.setLineDash([5,4]),t.beginPath(),t.moveTo(i.left,E),t.lineTo(i.right,E),t.stroke(),t.setLineDash([]);const v="0 ม. รทก.";t.font='700 9.5px "Sarabun", sans-serif';const y=t.measureText(v).width+8,w=14,L=i.right-y-4,D=Math.max(i.top+2,E-w-2);t.fillStyle="rgba(240, 249, 255, 0.88)",t.strokeStyle="rgba(3, 105, 161, 0.45)",t.lineWidth=.8,t.beginPath(),t.roundRect(L,D,y,w,3),t.fill(),t.stroke(),t.fillStyle="#0369a1",t.textAlign="center",t.textBaseline="middle",t.fillText(v,L+y/2,D+w/2+.5),m.push({x1:L-4,y1:D-3,x2:L+y+4,y2:D+w+3}),t.restore()}for(const E of r.faultIntersections){const v=E.dipApparentDeg*Math.PI/180,y=Math.tan(v),w=Math.abs(y)>.05?E.distM+(E.surfaceZ-E.bottomZ)/y:E.distM,L=this.distToX(E.distM,c,i),D=this.elevToY(E.surfaceZ,a,l,i),O=this.distToX(w,c,i),W=this.elevToY(E.bottomZ,a,l,i);t.save(),t.strokeStyle="rgba(220, 38, 38, 0.2)",t.lineWidth=12,t.beginPath(),t.moveTo(L,D),t.lineTo(O,W),t.stroke(),t.strokeStyle="rgba(255, 255, 255, 0.92)",t.lineWidth=4.6,t.beginPath(),t.moveTo(L,D),t.lineTo(O,W),t.stroke(),t.strokeStyle="#b91c1c",t.lineWidth=2.4,t.beginPath(),t.moveTo(L,D),t.lineTo(O,W),t.stroke();const H=O-L,X=W-D,B=Math.hypot(H,X)||1,J=H/B,nt=X/B,ut=E.dipApparentDeg>=0,Mt=ut?nt:-nt,At=ut?-J:J,Y=(L+O)*.5,tt=(D+W)*.5,it=10,st=13;this.drawMotionArrow(t,Y+Mt*it-J*st,tt+At*it-nt*st,Y+Mt*it+J*st,tt+At*it+nt*st,"#991b1b"),this.drawMotionArrow(t,Y-Mt*it+J*st,tt-At*it+nt*st,Y-Mt*it-J*st,tt-At*it-nt*st,"#991b1b");const Tt=`รอยเลื่อน (${Math.round(Math.abs(E.dipApparentDeg))}°)`;t.font='700 10.5px "Sarabun", sans-serif';const wt=t.measureText(Tt).width+10,Lt=Math.max(i.left+4,Math.min(i.right-wt-4,L-wt/2)),Qt=Math.max(i.top+3,D-22);t.fillStyle="rgba(153, 27, 27, 0.92)",t.beginPath(),t.roundRect(Lt,Qt,wt,17,4),t.fill(),t.fillStyle="#ffffff",t.textAlign="center",t.textBaseline="middle",t.fillText(Tt,Lt+wt/2,Qt+8.8),m.push({x1:Lt-3,y1:Qt-3,x2:Lt+wt+3,y2:Qt+20}),t.restore()}t.beginPath();for(let E=0;E<o.length;E++){const v=this.distToX(o[E].distM,c,i),y=this.elevToY(o[E].surfaceElev,a,l,i);E===0?t.moveTo(v,y):t.lineTo(v,y)}t.strokeStyle="#0f172a",t.lineWidth=2.3,t.lineJoin="round",t.stroke();const u=(E,v,y,w)=>m.some(L=>!(y<L.x1||E>L.x2||w<L.y1||v>L.y2));t.save(),t.font='700 10.5px "Prompt", "Sarabun", sans-serif',t.textAlign="center",t.textBaseline="middle";const b=17;for(const[E,v]of Object.entries(p)){if(!v||v.score<12)continue;const y=this.geology.getRockUnitById(E),w=y.dmrCode,L=Math.max(26,t.measureText(w).width+10),D=i.left+L/2+4,O=i.right-L/2-4,W=Math.max(i.top+b/2+3,v.yTop+b/2+2),H=Math.min(i.bottom-b/2-3,v.yBot-b/2-2);let X=Math.max(D,Math.min(O,v.cx)),B=Math.max(i.top+b/2+3,Math.min(i.bottom-b/2-3,v.cy));if(u(X-L/2,B-b/2,X+L/2,B+b/2)){const J=[[X,Math.max(W,B-20)],[X,Math.min(H,B+20)],[Math.max(D,X-48),B],[Math.min(O,X+48),B],[Math.max(D,X-48),Math.max(W,B-18)],[Math.max(D,X-48),Math.min(H,B+18)]];for(const[nt,ut]of J)if(!u(nt-L/2,ut-b/2,nt+L/2,ut+b/2)){X=nt,B=ut;break}}m.push({x1:X-L/2-3,y1:B-b/2-3,x2:X+L/2+3,y2:B+b/2+3}),t.fillStyle="rgba(255, 255, 255, 0.88)",t.strokeStyle=y.strokeColor,t.lineWidth=1.2,t.beginPath(),t.roundRect(X-L/2,B-b/2,L,b,4),t.fill(),t.stroke(),t.fillStyle="#0f172a",t.fillText(w,X,B+.5)}t.restore();const T=this.pointerDistM??this.highlightDistM;if(T!==null&&T>=0&&T<=c){const E=this.distToX(T,c,i),v=this.findNearestColumn(T);if(t.save(),t.strokeStyle="#0f766e",t.lineWidth=1.6,t.setLineDash([4,3]),t.beginPath(),t.moveTo(E,i.top),t.lineTo(E,i.bottom),t.stroke(),t.setLineDash([]),v){const y=this.elevToY(v.surfaceElev,a,l,i);t.fillStyle="#0f766e",t.strokeStyle="#ffffff",t.lineWidth=2,t.beginPath(),t.arc(E,y,4.5,0,Math.PI*2),t.fill(),t.stroke()}if(this.pointerZ!==null){const y=this.elevToY(this.pointerZ,a,l,i);t.fillStyle="#ffffff",t.strokeStyle="#0f766e",t.lineWidth=2,t.beginPath(),t.arc(E,y,3.5,0,Math.PI*2),t.fill(),t.stroke()}t.restore()}t.restore(),t.strokeStyle="#94a3b8",t.lineWidth=1.2,t.strokeRect(i.left,i.top,i.width,i.height),t.save();const x=this.height<150;t.font=`600 ${x?9.5:10.5}px "Sarabun", sans-serif`,t.fillStyle="#475569",t.textBaseline="top";const P=Math.max(3,Math.floor(i.width/76)),C=c/P,A=C>800?1e3:C>450?500:C>220?250:C>120?200:100;for(let E=0;E<=c;E+=A){const v=this.distToX(E,c,i);t.strokeStyle="#94a3b8",t.beginPath(),t.moveTo(v,i.bottom),t.lineTo(v,i.bottom+3.5),t.stroke();const y=`${Math.round(E).toLocaleString()} ม.`;v<i.left+22?t.textAlign="left":v>i.right-22?t.textAlign="right":t.textAlign="center",t.fillText(y,v,i.bottom+4.5)}t.font=`700 ${x?11:12}px "Prompt", "Sarabun", sans-serif`,t.fillStyle="#0f766e",t.textAlign="left",t.textBaseline="bottom",t.fillText("A",i.left+4,i.top-1.5),t.textAlign="right",t.fillText("A'",i.right-4,i.top-1.5),t.save(),t.translate(11,i.top+i.height/2),t.rotate(-Math.PI/2),t.font=`600 ${x?9:10}px "Sarabun", sans-serif`,t.fillStyle="#64748b",t.textAlign="center",t.textBaseline="middle",t.fillText(x?"สูง (ม.)":"ระดับความสูง (ม. รทก.)",0,0),t.restore(),t.restore()}drawMotionArrow(t,e,n,i,r,o){const a=Math.atan2(r-n,i-e),l=6;t.save(),t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=4,t.lineCap="round",t.beginPath(),t.moveTo(e,n),t.lineTo(i,r),t.stroke(),t.strokeStyle=o,t.lineWidth=2,t.beginPath(),t.moveTo(e,n),t.lineTo(i,r),t.moveTo(i,r),t.lineTo(i-l*Math.cos(a-.5),r-l*Math.sin(a-.5)),t.moveTo(i,r),t.lineTo(i-l*Math.cos(a+.5),r-l*Math.sin(a+.5)),t.stroke(),t.restore()}}const Cr=["Qa","Trgr","P","CP","SD"];function Ba(s){const t=s.replace("#",""),e=parseInt(t,16);return[e>>16&255,e>>8&255,e&255]}function Le(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function za(s,t=34){const e=t;let n="";switch(s.pattern){case"granite":n=`
        <path d="M7 9h6M10 6v6 M21 10h6M24 7v6 M14 23h6M17 20v6 M4 25h5M6.5 22.5v5" stroke="${s.strokeColor}" stroke-width="1.3" stroke-linecap="round" opacity="0.72"/>
      `;break;case"limestone":n=`
        <path d="M0 11h34 M0 22h34 M11 0v11 M25 0v11 M6 11v11 M19 11v11 M13 22v12 M27 22v12" stroke="${s.strokeColor}" stroke-width="1.1" opacity="0.65"/>
      `;break;case"clastic":n=`
        <path d="M3 8h9 M18 8h11 M7 17h12 M24 17h7 M3 26h10 M19 26h11" stroke="${s.strokeColor}" stroke-width="1.3" stroke-linecap="round" opacity="0.72"/>
        <circle cx="15" cy="12" r="1.1" fill="${s.strokeColor}" opacity="0.7"/>
        <circle cx="28" cy="12" r="1.1" fill="${s.strokeColor}" opacity="0.7"/>
        <circle cx="15" cy="22" r="1.1" fill="${s.strokeColor}" opacity="0.7"/>
      `;break;case"metamorphic":n=`
        <path d="M0 9 Q8 5 17 9 T34 9 M0 18 Q8 14 17 18 T34 18 M0 27 Q8 23 17 27 T34 27" fill="none" stroke="${s.strokeColor}" stroke-width="1.3" opacity="0.7"/>
      `;break;case"alluvium":n=`
        <circle cx="7" cy="8" r="1.5" fill="${s.strokeColor}" opacity="0.72"/>
        <circle cx="18" cy="7" r="1.1" fill="${s.strokeColor}" opacity="0.72"/>
        <circle cx="28" cy="11" r="1.6" fill="${s.strokeColor}" opacity="0.72"/>
        <circle cx="12" cy="18" r="1.2" fill="${s.strokeColor}" opacity="0.72"/>
        <circle cx="23" cy="20" r="1.7" fill="${s.strokeColor}" opacity="0.72"/>
        <circle cx="7" cy="27" r="1.4" fill="${s.strokeColor}" opacity="0.72"/>
        <circle cx="28" cy="27" r="1.2" fill="${s.strokeColor}" opacity="0.72"/>
      `;break}return`<svg width="${e}" height="${e}" viewBox="0 0 34 34" aria-hidden="true" style="border-radius:6px;border:1.5px solid ${s.strokeColor};flex-shrink:0;display:block;">
    <rect width="34" height="34" fill="${s.color}"/>
    ${n}
  </svg>`}const Uh=[{id:"Trgr",x:760,y:3340},{id:"P",x:3260,y:3220},{id:"CP",x:3220,y:1480},{id:"SD",x:1050,y:1120},{id:"Qa",x:2290,y:1120}];class Nh{geology;cachedWorldSize=0;geologyCanvas=null;riskCanvas=null;constructor(t){this.geology=t??ti}ensureCaches(t){this.geologyCanvas&&this.riskCanvas&&this.cachedWorldSize===t||(this.cachedWorldSize=t,this.geologyCanvas=this.buildGeologyCanvas(t),this.riskCanvas=this.buildRiskCanvas(t))}buildGeologyCanvas(t){const i=new Uint8Array(4e4);this.geology.getRockCatalog();const r=new Map,o=[],a=[];Cr.forEach((_,m)=>{r.set(_,m);const u=this.geology.getRockUnitById(_);o.push(Ba(u.color)),a.push(Ba(u.strokeColor))});for(let _=0;_<200;_++){const m=(1-(_+.5)/200)*t;for(let u=0;u<200;u++){const b=(u+.5)/200*t,T=this.geology.getSurfaceRockUnit(b,m);i[_*200+u]=r.get(T)??0}}const l=document.createElement("canvas");l.width=200,l.height=200;const c=l.getContext("2d");if(c){const _=c.createImageData(200,200),m=_.data;for(let u=0;u<200;u++)for(let b=0;b<200;b++){const T=u*200+b,x=i[T],[P,C,A]=o[x],E=b+1<200&&i[T+1]!==x||u+1<200&&i[T+200]!==x,v=T*4;if(E){const[y,w,L]=a[x];m[v]=Math.round(P*.38+y*.62),m[v+1]=Math.round(C*.38+w*.62),m[v+2]=Math.round(A*.38+L*.62)}else m[v]=P,m[v+1]=C,m[v+2]=A;m[v+3]=255}c.putImageData(_,0,0)}const d=document.createElement("canvas");d.width=512,d.height=512;const h=d.getContext("2d");if(!h)return d;h.imageSmoothingEnabled=!0,h.drawImage(l,0,0,512,512);const f=Cr.map(_=>this.geology.getRockUnitById(_).strokeColor),p=Cr.map(_=>this.geology.getRockUnitById(_).pattern),g=18;h.lineCap="round";for(let _=g/2;_<512;_+=g){const m=Math.floor(_/g),u=Math.min(199,Math.floor(_/512*200));for(let b=g/2;b<512;b+=g){const T=Math.min(199,Math.floor(b/512*200)),x=i[u*200+T],P=p[x],C=f[x],A=(m%2===0?0:g*.45)-g*.2,E=b+A,v=_;h.strokeStyle=C,h.fillStyle=C,P==="granite"?(h.globalAlpha=.36,h.lineWidth=1.25,h.beginPath(),h.moveTo(E-3.2,v),h.lineTo(E+3.2,v),h.moveTo(E,v-3.2),h.lineTo(E,v+3.2),h.stroke()):P==="limestone"?(h.globalAlpha=.34,h.lineWidth=1.05,h.beginPath(),h.moveTo(b-g*.5,_),h.lineTo(b+g*.5,_),h.moveTo(E,_-g*.5),h.lineTo(E,_),h.stroke()):P==="clastic"?(h.globalAlpha=.34,h.lineWidth=1.15,h.beginPath(),h.moveTo(E-4.5,v-1.5),h.lineTo(E+4.5,v-1.5),h.stroke(),h.beginPath(),h.arc(E+1,v+3.2,1.1,0,Math.PI*2),h.fill()):P==="metamorphic"?(h.globalAlpha=.32,h.lineWidth=1.15,h.beginPath(),h.moveTo(E-6,v),h.quadraticCurveTo(E-3,v-2.6,E,v),h.quadraticCurveTo(E+3,v+2.6,E+6,v),h.stroke()):P==="alluvium"&&(h.globalAlpha=.38,h.beginPath(),h.arc(E-2.5,v-1.5,1.25,0,Math.PI*2),h.arc(E+3.2,v+2.2,1,0,Math.PI*2),h.fill())}}return h.globalAlpha=1,d}buildRiskCanvas(t){const i=document.createElement("canvas");i.width=101,i.height=101;const r=i.getContext("2d");if(!r)return i;const o=r.createImageData(101,101),a=o.data;for(let d=0;d<101;d++){const h=(1-d/100)*t;for(let f=0;f<101;f++){const p=f/100*t,g=this.geology.getGeologyAtPoint(p,h),_=(d*101+f)*4;switch(g.landslide.level){case"very_high":a[_]=220,a[_+1]=38,a[_+2]=38,a[_+3]=205;break;case"high":a[_]=234,a[_+1]=88,a[_+2]=12,a[_+3]=180;break;case"moderate":a[_]=245,a[_+1]=158,a[_+2]=11,a[_+3]=135;break;case"low":default:a[_]=34,a[_+1]=197,a[_+2]=94,a[_+3]=88;break}}}r.putImageData(o,0,0);const l=document.createElement("canvas");l.width=512,l.height=512;const c=l.getContext("2d");return c&&(c.imageSmoothingEnabled=!0,c.drawImage(i,0,0,512,512)),l}paintGeologyLayer(t,e,n,i,r,o){if(!(!r.showGeology&&!r.showLandslideRisk)){if(this.ensureCaches(i),t.save(),r.showGeology&&this.geologyCanvas){const a=Math.max(0,Math.min(1,r.geologyOpacity));if(t.globalAlpha=a,t.drawImage(this.geologyCanvas,0,0,e,n),a>=.2){t.globalAlpha=Math.min(.92,a+.18);const l=Math.max(11,Math.min(14,Math.round(e/46)));t.font=`700 ${l}px "Prompt", "Sarabun", sans-serif`,t.textAlign="center",t.textBaseline="middle";for(const c of Uh){const d=this.geology.getRockUnitById(c.id),h=c.x/i*e,f=(1-c.y/i)*n;t.lineWidth=3.5,t.strokeStyle="rgba(255, 255, 255, 0.9)",t.strokeText(d.dmrCode,h,f),t.fillStyle=d.strokeColor,t.fillText(d.dmrCode,h,f)}}}r.showLandslideRisk&&this.riskCanvas&&(t.globalAlpha=r.showGeology?.64:.82,t.drawImage(this.riskCanvas,0,0,e,n)),t.restore()}}paintStructuralSymbols(t,e,n,i,r,o){if(!r.showFaults&&!r.showStrikeDip)return;const a=e/i;if(t.save(),r.showFaults){const l=this.geology.getFaultLines();for(const d of l){if(d.points.length<2)continue;const h=d.points.map(w=>o(w));t.save(),t.beginPath(),t.moveTo(h[0].cx,h[0].cy);for(let w=1;w<h.length;w++)t.lineTo(h[w].cx,h[w].cy);t.strokeStyle="rgba(220, 38, 38, 0.14)",t.lineWidth=Math.max(12,320*a),t.lineCap="round",t.lineJoin="round",t.stroke(),t.restore(),t.beginPath(),t.moveTo(h[0].cx,h[0].cy);for(let w=1;w<h.length;w++)t.lineTo(h[w].cx,h[w].cy);t.strokeStyle="rgba(255, 255, 255, 0.92)",t.lineWidth=5.2,t.lineCap="round",t.lineJoin="round",t.stroke(),t.beginPath(),t.moveTo(h[0].cx,h[0].cy);for(let w=1;w<h.length;w++)t.lineTo(h[w].cx,h[w].cy);t.strokeStyle="#991b1b",t.lineWidth=2.6,t.setLineDash([12,4,4,4]),t.stroke(),t.setLineDash([]);const f=d.dipDirectionDeg*Math.PI/180,p=Math.sin(f),g=-Math.cos(f),_=Math.max(7,Math.min(11,e/65));t.strokeStyle="#991b1b",t.fillStyle="#991b1b",t.lineWidth=2.2;for(let w=1;w<h.length-1;w+=2){const L=h[w],D=L.cx+p*_,O=L.cy+g*_;t.beginPath(),t.moveTo(L.cx,L.cy),t.lineTo(D,O),t.stroke(),t.beginPath(),t.arc(D,O,2.2,0,Math.PI*2),t.fill()}const m=Math.floor(h.length*.44),u=h[m],b=h[Math.min(h.length-1,m+1)],T=Math.atan2(b.cy-u.cy,b.cx-u.cx);t.save();const x=Math.max(10,Math.min(12,Math.round(e/56)));t.font=`700 ${x}px "Sarabun", sans-serif`,t.textAlign="center",t.textBaseline="middle";const P=17,C=u.cx-p*P,A=u.cy-g*P,E=u.cx+p*P,v=u.cy+g*P;t.lineWidth=3,t.strokeStyle="rgba(255,255,255,0.92)",t.strokeText("U",C,A),t.strokeText("D",E,v),t.fillStyle="#7f1d1d",t.fillText("U",C,A),t.fillText("D",E,v);const y=h[Math.floor(h.length*.72)];t.translate(y.cx-p*14,y.cy-g*14),t.rotate(T),t.font=`700 ${x}px "Sarabun", sans-serif`,t.strokeStyle="rgba(255,255,255,0.95)",t.lineWidth=3.5,t.strokeText("แนวรอยเลื่อน (Fault)",0,0),t.fillStyle="#991b1b",t.fillText("แนวรอยเลื่อน (Fault)",0,0),t.restore()}const c=this.geology.getFoldAxes();for(const d of c){if(d.points.length<2)continue;const h=d.points.map(A=>o(A)),f=d.foldType==="anticline",p=f?"#4338ca":"#0369a1",g=Math.max(9,Math.min(13,e/55)),_=Math.max(4.5,g*.45);t.save(),t.beginPath(),t.moveTo(h[0].cx,h[0].cy);for(let A=1;A<h.length;A++)t.lineTo(h[A].cx,h[A].cy);t.strokeStyle="rgba(255, 255, 255, 0.9)",t.lineWidth=4.6,t.lineCap="round",t.lineJoin="round",t.stroke(),t.beginPath(),t.moveTo(h[0].cx,h[0].cy);for(let A=1;A<h.length;A++)t.lineTo(h[A].cx,h[A].cy);t.strokeStyle=p,t.lineWidth=2.1,t.setLineDash(f?[]:[10,4]),t.stroke(),t.setLineDash([]);const m=[.28,.72];for(const A of m){const E=Math.max(1,Math.min(h.length-2,Math.floor(h.length*A))),v=h[E],y=h[E-1],w=h[E+1],L=w.cx-y.cx,D=w.cy-y.cy,O=Math.hypot(L,D)||1,W=-D/O,H=L/O;for(const X of[-1,1]){const B=v.cx+X*W*g,J=v.cy+X*H*g,nt=v.cx+X*W*2.2,ut=v.cy+X*H*2.2,Mt=f?B:nt,At=f?J:ut,Y=f?X*W:-X*W,tt=f?X*H:-X*H,it=Math.atan2(tt,Y);t.strokeStyle="rgba(255, 255, 255, 0.92)",t.lineWidth=3.8,t.beginPath(),t.moveTo(nt,ut),t.lineTo(B,J),t.moveTo(Mt,At),t.lineTo(Mt-_*Math.cos(it-.55),At-_*Math.sin(it-.55)),t.moveTo(Mt,At),t.lineTo(Mt-_*Math.cos(it+.55),At-_*Math.sin(it+.55)),t.stroke(),t.strokeStyle=p,t.lineWidth=1.9,t.beginPath(),t.moveTo(nt,ut),t.lineTo(B,J),t.moveTo(Mt,At),t.lineTo(Mt-_*Math.cos(it-.55),At-_*Math.sin(it-.55)),t.moveTo(Mt,At),t.lineTo(Mt-_*Math.cos(it+.55),At-_*Math.sin(it+.55)),t.stroke()}}const u=Math.floor(h.length*.5),b=h[u],T=h[Math.min(h.length-1,u+1)];let x=Math.atan2(T.cy-b.cy,T.cx-b.cx);x>Math.PI/2&&(x-=Math.PI),x<-Math.PI/2&&(x+=Math.PI);const P=Math.max(9.5,Math.min(11.5,Math.round(e/58))),C=f?"ประทุนคว่ำ (Anticline)":"ประทุนหงาย (Syncline)";t.save(),t.translate(b.cx,b.cy),t.rotate(x),t.font=`700 ${P}px "Sarabun", sans-serif`,t.textAlign="center",t.textBaseline="bottom",t.strokeStyle="rgba(255, 255, 255, 0.94)",t.lineWidth=3.4,t.strokeText(C,0,-5),t.fillStyle=p,t.fillText(C,0,-5),t.restore(),t.restore()}}if(r.showStrikeDip){const l=this.geology.getStrikeDipSymbols(),c=Math.max(8,Math.min(12,e/60)),d=c*.65,h=Math.max(9.5,Math.min(11.5,e/62));for(const f of l){const p=o({x:f.x,y:f.y}),g=f.strikeDeg*Math.PI/180,_=f.dipDirectionDeg*Math.PI/180,m=Math.sin(g)*c,u=-Math.cos(g)*c,b=Math.sin(_)*d,T=-Math.cos(_)*d;t.strokeStyle="rgba(255, 255, 255, 0.92)",t.lineWidth=4,t.lineCap="round",t.beginPath(),t.moveTo(p.cx-m,p.cy-u),t.lineTo(p.cx+m,p.cy+u),t.moveTo(p.cx,p.cy),t.lineTo(p.cx+b,p.cy+T),t.stroke(),t.strokeStyle="#0f172a",t.lineWidth=1.9,t.beginPath(),t.moveTo(p.cx-m,p.cy-u),t.lineTo(p.cx+m,p.cy+u),t.moveTo(p.cx,p.cy),t.lineTo(p.cx+b,p.cy+T),t.stroke();const x=p.cx+Math.sin(_)*(d+9),P=p.cy-Math.cos(_)*(d+9);t.font=`700 ${h}px "Sarabun", sans-serif`,t.textAlign="center",t.textBaseline="middle",t.lineWidth=3,t.strokeStyle="rgba(255, 255, 255, 0.92)",t.strokeText(`${f.dipDeg}°`,x,P),t.fillStyle="#0f172a",t.fillText(`${f.dipDeg}°`,x,P)}}t.restore()}paintGeologyOnTextureCanvas(t,e,n,i,r){this.paintGeologyLayer(t,e,n,r.worldSize,i,r),this.paintStructuralSymbols(t,e,n,r.worldSize,i,o=>({cx:o.x/r.worldSize*e,cy:(1-o.y/r.worldSize)*n}))}renderLegendHTML(t){return`
      <div class="geo-legend" style="display:flex;flex-direction:column;gap:8px;font-family:'Sarabun',sans-serif;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap;">
          <h4 style="margin:0;font-size:0.9rem;color:#0f172a;font-weight:700;">ลำดับชั้นหิน (อายุน้อย → อายุมาก)</h4>
          <span style="font-size:0.72rem;color:#475569;font-weight:600;">โทนสีมาตรฐาน สสวท. (หน้า 79) / กรมทรัพยากรธรณี</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          ${[...this.geology.getRockCatalog()].sort((i,r)=>r.stratOrder-i.stratOrder).map(i=>{const r=t===i.id,o=r?"border:2px solid #0f766e;background:#f0fdfa;box-shadow:0 2px 8px rgba(15,118,110,0.14);":"border:1px solid #cbd5e1;background:#ffffff;";return`
          <div class="geo-rock-card${r?" is-selected":""}" data-rock-id="${i.id}" style="display:flex;gap:10px;padding:8px 10px;border-radius:8px;${o}align-items:flex-start;">
            ${za(i,34)}
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span style="font-weight:700;font-size:0.82rem;padding:1px 6px;border-radius:4px;background:${i.color};border:1px solid ${i.strokeColor};color:#1e293b;">${Le(i.dmrCode)}</span>
                <strong style="font-size:0.88rem;color:#0f172a;">${Le(i.nameThai)}</strong>
              </div>
              <div style="font-size:0.76rem;color:#475569;margin-top:2px;">
                ${Le(i.ageThai)} • <span>${Le(i.category)}</span>
              </div>
              <div style="font-size:0.75rem;color:#334155;margin-top:3px;line-height:1.35;">
                ${Le(i.landUseNoteThai)}
              </div>
            </div>
          </div>
        `}).join("")}
        </div>
        <div style="padding:8px 10px;border-radius:8px;background:#f8fafc;border:1px solid #cbd5e1;display:flex;flex-direction:column;gap:6px;">
          <div style="font-size:0.8rem;font-weight:700;color:#0f172a;">สัญลักษณ์โครงสร้างธรณีวิทยา (รอยเลื่อน • รอยคดโค้ง • การวางตัวชั้นหิน)</div>
          <div style="display:flex;flex-wrap:wrap;gap:10px 14px;font-size:0.75rem;color:#334155;align-items:center;">
            <span style="display:inline-flex;align-items:center;gap:6px;">
              <svg width="34" height="14" viewBox="0 0 34 14" aria-hidden="true">
                <line x1="2" y1="6" x2="32" y2="6" stroke="#991b1b" stroke-width="2.2" stroke-dasharray="7 2 2 2"/>
                <line x1="12" y1="6" x2="12" y2="12" stroke="#991b1b" stroke-width="1.8"/>
                <circle cx="12" cy="12" r="1.8" fill="#991b1b"/>
                <line x1="24" y1="6" x2="24" y2="12" stroke="#991b1b" stroke-width="1.8"/>
                <circle cx="24" cy="12" r="1.8" fill="#991b1b"/>
              </svg>
              รอยเลื่อนปกติ (จุดชี้ฝั่งทรุดตัว D)
            </span>
            <span style="display:inline-flex;align-items:center;gap:6px;">
              <svg width="30" height="18" viewBox="0 0 30 18" aria-hidden="true">
                <line x1="15" y1="2" x2="15" y2="16" stroke="#4338ca" stroke-width="2"/>
                <path d="M13 9H4M7 6L4 9L7 12 M17 9H26M23 6L26 9L23 12" fill="none" stroke="#4338ca" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              รอยคดโค้งประทุนคว่ำ (Anticline ←|→)
            </span>
            <span style="display:inline-flex;align-items:center;gap:6px;">
              <svg width="30" height="18" viewBox="0 0 30 18" aria-hidden="true">
                <line x1="15" y1="2" x2="15" y2="16" stroke="#0369a1" stroke-width="2" stroke-dasharray="4 2"/>
                <path d="M3 9H12M9 6L12 9L9 12 M27 9H18M21 6L18 9L21 12" fill="none" stroke="#0369a1" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              รอยคดโค้งประทุนหงาย (Syncline →|←)
            </span>
            <span style="display:inline-flex;align-items:center;gap:6px;">
              <svg width="26" height="16" viewBox="0 0 26 16" aria-hidden="true">
                <line x1="5" y1="13" x2="17" y2="3" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
                <line x1="11" y1="8" x2="16" y2="12" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/>
                <text x="18" y="14" font-size="8" font-weight="700" fill="#0f172a">17°</text>
              </svg>
              แนววางตัวและมุมเอียงเทชั้นหิน (Strike &amp; Dip)
            </span>
          </div>
          <div style="font-size:0.78rem;font-weight:700;color:#0f172a;margin-top:2px;">ระดับความเสี่ยงภัยดินถล่ม (Landslide Risk)</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;font-size:0.72rem;text-align:center;">
            <span style="padding:3px 4px;border-radius:4px;background:#dcfce7;color:#166534;border:1px solid #86efac;font-weight:600;">ต่ำ</span>
            <span style="padding:3px 4px;border-radius:4px;background:#fef3c7;color:#92400e;border:1px solid #fcd34d;font-weight:600;">ปานกลาง</span>
            <span style="padding:3px 4px;border-radius:4px;background:#ffedd5;color:#9a3412;border:1px solid #fdba74;font-weight:600;">สูง</span>
            <span style="padding:3px 4px;border-radius:4px;background:#fee2e2;color:#991b1b;border:1px solid #fca5a5;font-weight:600;">สูงมาก</span>
          </div>
        </div>
      </div>
    `}renderPointInspectorHTML(t,e){const n=we(t,e),i=this.geology.getGeologyAtPoint(t,e),r=i.rockUnit,o=i.landslide,l={low:{bg:"#dcfce7",border:"#86efac",text:"#166534"},moderate:{bg:"#fef3c7",border:"#fcd34d",text:"#92400e"},high:{bg:"#ffedd5",border:"#fdba74",text:"#9a3412"},very_high:{bg:"#fee2e2",border:"#fca5a5",text:"#991b1b"}}[o.level],c=i.inFaultZone?`<span style="display:inline-flex;align-items:center;gap:4px;padding:2px 7px;border-radius:999px;background:#fee2e2;color:#991b1b;border:1px solid #f87171;font-size:0.74rem;font-weight:700;">⚠ อยู่ในแนวรอยเลื่อน (${Math.round(i.distToFaultM)} ม.)</span>`:`<span style="font-size:0.78rem;color:#334155;">ห่างแนวรอยเลื่อน <strong>${Math.round(i.distToFaultM)} ม.</strong></span>`,d=o.factorsThai.map(h=>`<li style="margin-bottom:2px;">${Le(h)}</li>`).join("");return`
      <div class="geo-inspector" style="display:flex;flex-direction:column;gap:10px;font-family:'Sarabun',sans-serif;font-size:0.84rem;color:#1e293b;">
        <!-- Topographic Summary -->
        <div style="padding:8px 10px;border-radius:8px;background:#f8fafc;border:1px solid #cbd5e1;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong style="color:#0f172a;font-size:0.86rem;">ข้อมูลภูมิประเทศ ณ จุดสำรวจ</strong>
            <span style="font-size:0.74rem;color:#64748b;font-variant-numeric:tabular-nums;">E ${Math.round(n.x)} ม., N ${Math.round(n.y)} ม.</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;">
            <div style="padding:5px;border-radius:6px;background:#ffffff;border:1px solid #e2e8f0;">
              <div style="font-size:0.7rem;color:#64748b;">ความสูง</div>
              <div style="font-weight:700;font-size:0.9rem;color:#0f172a;">${n.elevation.toFixed(1)} ม.</div>
            </div>
            <div style="padding:5px;border-radius:6px;background:#ffffff;border:1px solid #e2e8f0;">
              <div style="font-size:0.7rem;color:#64748b;">ความลาดชัน</div>
              <div style="font-weight:700;font-size:0.9rem;color:${n.slopeDeg>22?"#dc2626":n.slopeDeg>=15?"#d97706":"#0f766e"};">${n.slopeDeg.toFixed(1)}°</div>
            </div>
            <div style="padding:5px;border-radius:6px;background:#ffffff;border:1px solid #e2e8f0;">
              <div style="font-size:0.7rem;color:#64748b;">ร้อยละชัน</div>
              <div style="font-weight:700;font-size:0.9rem;color:#0f172a;">${n.slopePct.toFixed(0)}%</div>
            </div>
          </div>
          <div style="margin-top:6px;font-size:0.78rem;color:#334155;">
            ภูมิประเทศ: <strong>${Le(n.landformThai)}</strong> • ห่างคลองหลัก ${Math.round(n.distToMainStream)} ม.
          </div>
        </div>

        <!-- DMR Geological Unit Card -->
        <div style="padding:9px 10px;border-radius:8px;background:#ffffff;border:1.5px solid ${r.strokeColor};">
          <div style="display:flex;gap:10px;align-items:flex-start;">
            ${za(r,40)}
            <div style="min-width:0;flex:1;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span style="font-weight:700;font-size:0.8rem;padding:1px 7px;border-radius:4px;background:${r.color};border:1px solid ${r.strokeColor};color:#0f172a;">${Le(r.dmrCode)}</span>
                <strong style="font-size:0.9rem;color:#0f172a;">${Le(r.nameThai)}</strong>
              </div>
              <div style="font-size:0.76rem;color:#475569;margin-top:2px;">
                ${Le(r.groupThai)} • ${Le(r.ageThai)}
              </div>
            </div>
          </div>
          <div style="margin-top:7px;font-size:0.78rem;line-height:1.4;color:#334155;">
            <div><strong>ลักษณะเนื้อหิน:</strong> ${Le(r.lithologyThai)}</div>
            <div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
              <span>ชั้นดินผุพัง (Regolith): <strong>${i.regolithDepthM>0?`~${i.regolithDepthM.toFixed(1)} ม.`:"ตะกอนร่วนสะสมตัว"}</strong></span>
              <span>•</span>
              ${c}
            </div>
          </div>
        </div>

        <!-- Landslide Risk & Land-Use Recommendation -->
        <div style="padding:9px 10px;border-radius:8px;background:${l.bg};border:1px solid ${l.border};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <strong style="font-size:0.84rem;color:${l.text};">ความเสี่ยงภัยดินถล่ม (เกณฑ์ ทธ.)</strong>
            <span style="font-weight:700;font-size:0.82rem;padding:2px 9px;border-radius:999px;background:${o.color};color:#ffffff;">
              ระดับ${Le(o.labelThai)} (${o.score}/100)
            </span>
          </div>
          <div style="margin-top:6px;height:7px;border-radius:999px;background:rgba(255,255,255,0.75);overflow:hidden;border:1px solid ${l.border};">
            <div style="width:${o.score}%;height:100%;background:${o.color};border-radius:999px;"></div>
          </div>
          <ul style="margin:7px 0 6px 16px;padding:0;font-size:0.76rem;color:#1e293b;line-height:1.38;">
            ${d}
          </ul>
          <div style="padding:6px 8px;border-radius:6px;background:rgba(255,255,255,0.82);font-size:0.78rem;color:#0f172a;line-height:1.4;border-left:3px solid ${o.color};">
            <strong>ข้อเสนอแนะการใช้ประโยชน์พื้นที่:</strong> ${Le(o.recommendationThai)}
          </div>
        </div>
      </div>
    `}}function Ut(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}class Fh{container;host;geology;activeMission="explore";progress;constructor(t,e,n){this.container=t,this.host=e,this.geology=n,this.progress={routePoints:[],routeMetrics:Rn([]),m1PresetUsed:null,m1QuizChoice:null,m1Justification:"",waterDropCount:0,selectedWeirId:null,m2QuizChoice:null,m2SymbolAnswers:{},m2SymbolChecked:!1,m2Justification:"",selectedZoneId:null,m3QuizChoice:null,m3ResourceQuizChoice:null,m3Justification:"",lastInspectedPoint:{x:2070,y:2450}},this.render()}setMission(t){this.activeMission=t;const e=Ia[t];if(t==="explore")this.host.setMissionMarkers([]),this.host.setRoute([]),this.host.setTransect(e.defaultTransect),this.host.patchState({activeMission:"explore",activeTool:"inspect"});else if(t==="mission1")if(this.host.setMissionMarkers(Vn("mission1")),this.host.setTransect(e.defaultTransect),this.host.patchState({activeMission:"mission1",activeTool:"route",showContourLabels:!0,showLandmarks:!0,showHydrology:!0}),this.progress.routePoints.length>0)this.host.setRoute(this.progress.routePoints);else{this.applyPresetRoute("direct");return}else t==="mission2"?(this.host.setRoute([]),this.host.setMissionMarkers(Vn("mission2",this.progress.selectedWeirId)),this.host.setTransect(e.defaultTransect),this.host.patchState({activeMission:"mission2",activeTool:"water_drop",showHydrology:!0,showLandforms:!0,showContourLabels:!0,showFaults:!0,showLandslideRisk:!1})):t==="mission3"&&(this.host.setRoute([]),this.host.setMissionMarkers(Vn("mission3",this.progress.selectedZoneId)),this.host.setTransect(e.defaultTransect),this.host.patchState({activeMission:"mission3",activeTool:"pick_site",showGeology:!0,geologyOpacity:.68,showFaults:!0,showStrikeDip:!0,showLandmarks:!0}));this.render()}onRouteUpdated(t){this.progress.routePoints=t.map(e=>({x:e.x,y:e.y})),this.progress.routeMetrics=Rn(this.progress.routePoints),this.activeMission==="mission1"&&this.render()}onSitePicked(t,e){if(this.progress.lastInspectedPoint=e,this.activeMission==="mission2"){const n=Kn.find(i=>i.id===t)??this.findNearestSite(Kn,e,320);n&&(this.progress.selectedWeirId=n.id,this.host.setMissionMarkers(Vn("mission2",n.id)),this.host.focusPoint({x:n.x,y:n.y}),this.render());return}if(this.activeMission==="mission3"){const n=jn.find(i=>i.id===t)??this.findNearestSite(jn,e,360);n&&(this.progress.selectedZoneId=n.id,this.host.setMissionMarkers(Vn("mission3",n.id)),this.host.focusPoint({x:n.x,y:n.y}),this.render())}}onWaterDropped(t){this.progress.waterDropCount+=1,this.progress.lastInspectedPoint=t,this.activeMission==="mission2"&&this.render()}onPointInspected(t){this.progress.lastInspectedPoint=t,this.activeMission==="explore"&&this.render()}getSymbolTableScore(){let t=0,e=0;for(const n of vs){const i=this.progress.m2SymbolAnswers[n.id];i&&(t+=1,i===n.correctOptionId&&(e+=1))}return{answered:t,correct:e,total:vs.length}}getWorksheetReportText(){const t=[];t.push("================================================================"),t.push("ใบกิจกรรมระหว่างเรียน (E₁) — ทักษะการคิดเชิงพื้นที่ (NRC, 2006)"),t.push("รายวิชาโลก ดาราศาสตร์ และอวกาศ เล่ม 2 ม.4 (บทที่ 6 สสวท.) • รร.อิสลามบาเจาะวิทยา จ.ยะลา"),t.push("แผนที่ภูมิประเทศจำลองมาตราส่วน 1:50,000 และแผนที่ธรณีวิทยา (โทนสี สสวท. หน้า 79)"),t.push("================================================================"),t.push("");const e=this.progress.routeMetrics,n=Ua.choices.find(d=>d.id===this.progress.m1QuizChoice);if(t.push("【ภารกิจที่ 1 — หัวข้อ 6.2 + 6.4】 เส้นชั้นความสูง ความลาดชัน และเส้นทางอพยพ (เปรียบเทียบ A, B, C)"),e.points.length>=2){const d=this.progress.m1PresetUsed==="direct"?"เส้นทางตรง A (ตัดผาชัน)":this.progress.m1PresetUsed==="moderate"?"เส้นทางกึ่งกลาง C (ลาดปานกลาง)":this.progress.m1PresetUsed==="gentle"?"เส้นทางอ้อมสันเนิน B (ลาดน้อยปลอดภัย)":`เส้นทางที่ออกแบบเอง (${e.points.length} จุด)`;t.push(`- เส้นทางที่วิเคราะห์: ${d}`),t.push(`- ระยะทางรวม: ${Math.round(e.totalDistM).toLocaleString("th-TH")} ม. | ไต่ขึ้นสะสม: ${Math.round(e.elevationGainM)} ม.`),t.push(`- ความชันสูงสุด: ${e.maxSlopeDeg.toFixed(1)}° | ความชันเฉลี่ย: ${e.avgSlopeDeg.toFixed(1)}° | ช่วงทางชัน >22°: ${e.steepSegmentPct.toFixed(1)}%`),t.push(`- การเชื่อมต่อจุดเริ่มต้น–เป้าหมาย: ${e.startsNearVillage&&e.reachesShelter?"ครบถ้วน (หมู่บ้านคลองบาเจาะ → จุดปลอดภัย)":"ยังไม่ครบทั้งจุดเริ่มและจุดปลอดภัย"}`)}else t.push("- เส้นทางที่วิเคราะห์: (ยังไม่ได้วางแผนเส้นทาง)");t.push(`- คำถามตรวจสอบความเข้าใจ 2D → 3D (เปรียบเทียบ A, B, C): ${n?`${n.labelThai} (${n.isCorrect?"ถูกต้อง":"ควรทบทวน"})`:"(ยังไม่ได้ตอบ)"}`),t.push(`- เหตุผลเชิงพื้นที่ของนักเรียน: ${this.progress.m1Justification.trim()||"(ยังไม่ได้บันทึกเหตุผล)"}`),t.push("");const i=Kn.find(d=>d.id===this.progress.selectedWeirId),r=Na.choices.find(d=>d.id===this.progress.m2QuizChoice),o=this.getSymbolTableScore();t.push("【ภารกิจที่ 2 — หัวข้อ 6.2 + 6.3】 จุดสร้างฝายชะลอน้ำและตารางแปลสัญลักษณ์ธรณีวิทยา (สสวท. หน้า 79)"),t.push(`- การทดลองปล่อยหยดน้ำจำลอง: ทดสอบแล้ว ${this.progress.waterDropCount} ครั้ง`),t.push(`- ตำแหน่งฝายที่เลือก: ${i?`${i.labelThai} [${i.verdictBadgeThai}]`:"(ยังไม่ได้เลือกตำแหน่ง)"}`),t.push(`- คำถามกฎรูปตัว V: ${r?`${r.labelThai} (${r.isCorrect?"ถูกต้อง":"ควรทบทวน"})`:"(ยังไม่ได้ตอบ)"}`),t.push(`- ตารางแปลสัญลักษณ์แผนที่ธรณีวิทยา (สสวท. หน้า 79): ตอบแล้ว ${o.answered}/${o.total} ข้อ (ถูกต้อง ${o.correct}/${o.total} ข้อ)`);for(const d of vs){const h=this.progress.m2SymbolAnswers[d.id],f=Fa.find(g=>g.id===h),p=f?h===d.correctOptionId?"ถูกต้อง":"ควรทบทวน":"ยังไม่เลือก";t.push(`   • ${d.codeLabel} (${d.ipstColorNameThai}): ${f?f.labelThai:"—"} [${p}]`)}t.push(`- เหตุผลเชิงพื้นที่ของนักเรียน: ${this.progress.m2Justification.trim()||"(ยังไม่ได้บันทึกเหตุผล)"}`),t.push("");const a=jn.find(d=>d.id===this.progress.selectedZoneId),l=ka.choices.find(d=>d.id===this.progress.m3QuizChoice),c=Oa.choices.find(d=>d.id===this.progress.m3ResourceQuizChoice);if(t.push("【ภารกิจที่ 3 — หัวข้อ 6.4 บูรณาการ】 พื้นที่ตั้งชุมชน จุดเสี่ยงดินถล่ม และแหล่งทรัพยากรหิน จ.ยะลา"),a){const d=this.geology.getGeologyAtPoint(a.x,a.y),h=we(a.x,a.y);t.push(`- เขตตั้งชุมชนที่เลือก: ${a.labelThai} [${a.verdictBadgeThai}]`),t.push(`- ข้อมูลภูมิประเทศและธรณีวิทยา: หน่วยหิน ${d.rockUnit.dmrCode} (${d.rockUnit.nameThai}, ${d.rockUnit.ageThai}) | ความลาดชัน ${h.slopeDeg.toFixed(1)}° | ระยะห่างรอยเลื่อน ${Math.round(d.distToFaultM)} ม. | ระดับเสี่ยงดินถล่ม: ${d.landslide.labelThai} (${d.landslide.score}/100)`),t.push(`- ข้อพิจารณาด้านทรัพยากร/การใช้ประโยชน์: ${a.resourceNoteThai}`)}else t.push("- เขตตั้งชุมชนที่เลือก: (ยังไม่ได้เลือกเขตตั้งชุมชน)");return t.push(`- คำถามวิเคราะห์โครงสร้างชั้นหินคดโค้ง/รอยเลื่อน & ตั้งชุมชน: ${l?`${l.labelThai} (${l.isCorrect?"ถูกต้อง":"ควรทบทวน"})`:"(ยังไม่ได้ตอบ)"}`),t.push(`- คำถามการวางแผนแหล่งทรัพยากรหิน จ.ยะลา: ${c?`${c.labelThai} (${c.isCorrect?"ถูกต้อง":"ควรทบทวน"})`:"(ยังไม่ได้ตอบ)"}`),t.push(`- เหตุผลเชิงพื้นที่ของนักเรียน: ${this.progress.m3Justification.trim()||"(ยังไม่ได้บันทึกเหตุผล)"}`),t.push(""),t.push("หมายเหตุ: นักเรียนสามารถคัดลอกสรุปนี้หรือสั่งพิมพ์แนบใบกิจกรรม (E₁) ได้ทันที"),t.join(`
`)}findNearestSite(t,e,n){let i=null,r=n;for(const o of t){const a=Math.hypot(o.x-e.x,o.y-e.y);a<=r&&(r=a,i=o)}return i}applyPresetRoute(t){const e=_s[t];this.progress.m1PresetUsed=t,this.progress.routePoints=e.points.map(n=>({x:n.x,y:n.y})),this.progress.routeMetrics=Rn(this.progress.routePoints),this.host.setRoute(this.progress.routePoints),this.render()}render(){const t=Ia[this.activeMission];let e="";this.activeMission==="explore"?e=this.renderExploreBody():this.activeMission==="mission1"?e=this.renderMission1Body():this.activeMission==="mission2"?e=this.renderMission2Body():e=this.renderMission3Body(),this.container.innerHTML=`
      <section class="pbl-header-card">
        <span class="pbl-kicker">${Ut(t.badgeThai)}</span>
        <h2 class="pbl-title">${Ut(t.titleThai)}</h2>
        <p class="pbl-nrc-tag">${Ut(t.nrcComponentThai)}</p>
      </section>

      <section class="pbl-card">
        <h3>สถานการณ์และเป้าหมาย</h3>
        <p>${Ut(t.scenarioThai)}</p>
        <ol class="pbl-steps-list">
          ${t.stepsThai.map(n=>`<li>${Ut(n)}</li>`).join("")}
        </ol>
      </section>

      ${e}
    `,this.bindEvents()}renderExploreBody(){const t=this.progress.lastInspectedPoint??{x:2070,y:2450},e=we(t.x,t.y),n=this.geology.getGeologyAtPoint(t.x,t.y),i=this.host.getState();return`
      <section class="pbl-card">
        <h3>แนวตัดขวางแนะนำ (Quick Transects)</h3>
        <p>เลือกแนวตัดขวางเพื่อดูความสัมพันธ์ระหว่างแผนที่ 2 มิติ (1:50,000) แบบจำลอง 3 มิติ และชั้นหินใต้ดิน</p>
        <div class="site-list">
          ${hr.map(r=>`
            <button type="button" class="pbl-btn pbl-btn--full" data-explore-transect="${r.id}">
              ${Ut(r.labelThai)}
            </button>
          `).join("")}
        </div>
        <div class="pbl-btn-grid">
          <button type="button" class="pbl-btn ${i.showGeology?"pbl-btn--primary":""}" data-action="toggle-geo">
            ${i.showGeology?"ปิดชั้นหินธรณีฯ":"เปิดชั้นหินธรณีฯ"}
          </button>
          <button type="button" class="pbl-btn ${i.showLandslideRisk?"pbl-btn--danger":""}" data-action="toggle-risk">
            ${i.showLandslideRisk?"ปิดแผนที่เสี่ยงภัย":"ดูพื้นที่เสี่ยงดินถล่ม"}
          </button>
        </div>
      </section>

      <section class="pbl-card">
        <h3>ข้อมูลจุดสำรวจล่าสุด</h3>
        <div class="metrics-grid">
          <div class="metric-box">
            <span class="metric-label">ความสูงจากระดับทะเล</span>
            <span class="metric-value">${Math.round(e.elevation)} ม.</span>
          </div>
          <div class="metric-box ${e.slopeDeg>22?"metric-box--danger":e.slopeDeg>=15?"metric-box--warn":"metric-box--safe"}">
            <span class="metric-label">ความลาดชัน</span>
            <span class="metric-value">${e.slopeDeg.toFixed(1)}° (${e.slopePct.toFixed(0)}%)</span>
          </div>
          <div class="metric-box">
            <span class="metric-label">รหัสหน่วยหิน (สสวท.)</span>
            <span class="metric-value">${Ut(n.rockUnit.dmrCode)}</span>
          </div>
          <div class="metric-box ${n.landslide.level==="low"?"metric-box--safe":n.landslide.level==="moderate"?"metric-box--warn":"metric-box--danger"}">
            <span class="metric-label">ความเสี่ยงดินถล่ม</span>
            <span class="metric-value">${Ut(n.landslide.labelThai)}</span>
          </div>
        </div>
        <p><strong>ภูมิประเทศ:</strong> ${Ut(e.landformThai)} • <strong>ชนิดหิน:</strong> ${Ut(n.rockUnit.nameThai)}</p>
      </section>
    `}renderMission1Body(){const t=this.progress.routeMetrics,e=t.points.length>=2,n=e?t.maxSlopeDeg<=15?"metric-box--safe":t.maxSlopeDeg<=22?"metric-box--warn":"metric-box--danger":"";let i=`
      <div class="feedback-banner feedback-banner--info">
        กดเปรียบเทียบ <strong>เส้นทาง A, C, B</strong> ด้านบน หรือใช้เครื่องมือ <strong>วาดเส้นทาง</strong> แตะบนแผนที่ 2 มิติจาก <strong>หมู่บ้านคลองบาเจาะ</strong> ไปยัง <strong>จุดปลอดภัยเนินโรงเรียน</strong>
      </div>
    `;return e&&(!t.startsNearVillage||!t.reachesShelter?i=`
          <div class="feedback-banner feedback-banner--warn">
            <strong>ยังไม่ครบเส้นทาง:</strong> กรุณาวางจุดเริ่มต้นใกล้ <em>หมู่บ้านคลองบาเจาะ</em> และจุดปลายทางถึง <em>จุดปลอดภัยเนินโรงเรียน (920, 2200)</em> เพื่อประเมินความปลอดภัย
          </div>
        `:t.maxSlopeDeg<=15&&t.steepSegmentPct<1?i=`
          <div class="feedback-banner feedback-banner--safe">
            <strong>ปลอดภัยและเหมาะสมที่สุด!</strong> ความชันสูงสุดเพียง ${t.maxSlopeDeg.toFixed(1)}° (≤ 15°) เดินเลียบแนวเส้นชั้นความสูงห่างตลอดเส้นทาง เหมาะสำหรับนักเรียนและผู้สูงอายุ
          </div>
        `:t.maxSlopeDeg<=22&&t.steepSegmentPct<2?i=`
          <div class="feedback-banner feedback-banner--warn">
            <strong>ผ่านเกณฑ์ขั้นต่ำ (ลาดปานกลาง ${t.maxSlopeDeg.toFixed(1)}°):</strong> ระยะทางสั้นกว่าเส้นทาง B แต่ยังมีช่วงลาดเอียง 15–22° ต้องใช้ความระมัดระวังหากฝนตกถนนลื่น ลองเปรียบเทียบกับเส้นทาง B ที่ลาดน้อยกว่า
          </div>
        `:i=`
          <div class="feedback-banner feedback-banner--danger">
            <strong>พบช่วงลาดชันอันตราย (> 22°):</strong> ความชันสูงสุด ${t.maxSlopeDeg.toFixed(1)}° (${t.steepSegmentPct.toFixed(1)}% ของเส้นทาง) เส้นทางนี้ตัดผ่านบริเวณเส้นชั้นความสูงถี่เกินไป ลองเทียบกับเส้นทาง C หรืออ้อมไปทางสันเนินตะวันตกเฉียงใต้ (เส้นทาง B)
          </div>
        `),`
      <section class="pbl-card">
        <h3>เปรียบเทียบเส้นทาง A, B, C &amp; วาดเส้นทางของคุณเอง</h3>
        <div class="site-list">
          <button type="button" class="pbl-btn pbl-btn--danger pbl-btn--full" data-m1-preset="direct">
            ${Ut(_s.direct.labelThai)}
          </button>
          <button type="button" class="pbl-btn pbl-btn--warn pbl-btn--full" data-m1-preset="moderate">
            ${Ut(_s.moderate.labelThai)}
          </button>
          <button type="button" class="pbl-btn pbl-btn--safe pbl-btn--full" data-m1-preset="gentle">
            ${Ut(_s.gentle.labelThai)}
          </button>
        </div>
        <div class="pbl-btn-grid">
          <button type="button" class="pbl-btn pbl-btn--primary" data-m1-action="start-custom">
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
        <h3>ข้อมูลการวิเคราะห์เส้นทาง (Live Telemetry)</h3>
        <div class="metrics-grid">
          <div class="metric-box">
            <span class="metric-label">ระยะทางรวม</span>
            <span class="metric-value">${e?`${Math.round(t.totalDistM).toLocaleString("th-TH")} ม.`:"—"}</span>
          </div>
          <div class="metric-box">
            <span class="metric-label">ความสูงที่ไต่ขึ้น</span>
            <span class="metric-value">${e?`+${Math.round(t.elevationGainM)} ม.`:"—"}</span>
          </div>
          <div class="metric-box ${n}">
            <span class="metric-label">ความชันสูงสุด</span>
            <span class="metric-value">${e?`${t.maxSlopeDeg.toFixed(1)}°`:"—"}</span>
          </div>
          <div class="metric-box ${e&&t.steepSegmentPct>0?"metric-box--danger":""}">
            <span class="metric-label">ทางชันเกิน 22°</span>
            <span class="metric-value">${e?`${t.steepSegmentPct.toFixed(1)}%`:"—"}</span>
          </div>
        </div>
        ${i}
      </section>

      ${this.renderQuizCard("m1",Ua,this.progress.m1QuizChoice)}

      <section class="pbl-card">
        <h3>บันทึกเหตุผลเชิงพื้นที่ (ใบกิจกรรมที่ 1 • E₁)</h3>
        <textarea
          class="reason-textarea"
          data-justification="m1"
          placeholder="อธิบายผลการเปรียบเทียบเส้นทาง A, B, C จากความถี่เส้นชั้นความสูงและภาคตัดขวางภูมิประเทศ..."
        >${Ut(this.progress.m1Justification)}</textarea>
        <button type="button" class="pbl-btn pbl-btn--primary pbl-btn--full" data-action="open-worksheet">
          ดูและส่งออกสรุปใบกิจกรรม E₁
        </button>
      </section>
    `}renderMission2Body(){const t=this.host.getState(),e=Kn.find(o=>o.id===this.progress.selectedWeirId)??null,n=this.getSymbolTableScore();let i=`
      <div class="feedback-banner feedback-banner--info">
        ทดลองแตะปล่อย <strong>หยดน้ำ</strong> บนยอดเขาและลาดเขาหลายจุด แล้วเลือกตำแหน่งสร้างฝาย (W1–W4) ที่เหมาะสมที่สุดด้านล่างหรือบนแผนที่
      </div>
    `;e&&(i=`
        <div class="feedback-banner ${e.verdict==="optimal"?"feedback-banner--safe":e.verdict==="partial"?"feedback-banner--info":e.verdict==="suboptimal"?"feedback-banner--warn":"feedback-banner--danger"}">
          <strong>ผลการประเมิน ${Ut(e.id)} (${Ut(e.verdictBadgeThai)}):</strong>
          ${Ut(e.diagnosticFeedbackThai)}
        </div>
      `);let r="";return this.progress.m2SymbolChecked&&(r=`
        <div class="feedback-banner ${n.correct===n.total?"feedback-banner--safe":n.correct>=4?"feedback-banner--warn":"feedback-banner--danger"}">
          <strong>ผลตรวจตารางแปลสัญลักษณ์ (สสวท. หน้า 79): ถูกต้อง ${n.correct}/${n.total} รายการ</strong> —
          ${n.correct===n.total?"ยอดเยี่ยม! นักเรียนแปลรหัสอายุหิน โทนสีมาตรฐาน และสัญลักษณ์โครงสร้างธรณีวิทยาได้แม่นยำครบถ้วน":'ลองเปิดชั้นข้อมูลธรณีวิทยาและดูแท็บ "ชั้นข้อมูล" (คำอธิบายสัญลักษณ์) แล้วปรับข้อที่ขึ้นกรอบแดงอีกครั้ง'}
        </div>
      `),`
      <section class="pbl-card">
        <h3>เครื่องมือทดลองทิศทางน้ำ &amp; สำรวจธรณีวิทยาต้นน้ำ</h3>
        <div class="pbl-btn-grid">
          <button type="button" class="pbl-btn ${t.activeTool==="water_drop"?"pbl-btn--primary":""}" data-m2-action="water-tool">
            ปล่อยหยดน้ำ (${this.progress.waterDropCount})
          </button>
          <button type="button" class="pbl-btn ${t.activeTool==="pick_site"?"pbl-btn--primary":""}" data-m2-action="pick-tool">
            โหมดเลือกจุดฝาย
          </button>
          <button type="button" class="pbl-btn" data-m2-action="clear-water">
            ล้างหยดน้ำ
          </button>
          <button type="button" class="pbl-btn" data-m2-action="toggle-hydro">
            ${t.showHydrology?"ซ่อนเส้นลำน้ำ (ท้าทาย)":"แสดงเส้นลำน้ำช่วยดู"}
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
        <h3>1) เลือกตำแหน่งสร้างฝายชะลอน้ำ (4 ตัวเลือก)</h3>
        <div class="site-list">
          ${Kn.map(o=>{const a=we(o.x,o.y),l=this.geology.getGeologyAtPoint(o.x,o.y);return`
              <button
                type="button"
                class="site-card ${this.progress.selectedWeirId===o.id?"is-selected":""}"
                data-pick-weir="${o.id}"
              >
                <div class="site-card-head">
                  <span class="site-card-title">${Ut(o.labelThai)}</span>
                  <span class="site-pill">สูง ${Math.round(a.elevation)} ม. • ${Ut(l.rockUnit.dmrCode)}</span>
                </div>
                <span class="site-card-meta">${Ut(o.landformSummaryThai)}</span>
              </button>
            `}).join("")}
        </div>
        ${i}
      </section>

      ${this.renderQuizCard("m2",Na,this.progress.m2QuizChoice)}

      <section class="pbl-card">
        <h3>2) ตารางแปลสัญลักษณ์แผนที่ธรณีวิทยา (สสวท. หน้า 79)</h3>
        <p>เปิดชั้นข้อมูลธรณีวิทยาบนแผนที่ แล้วจับคู่รหัสอายุหิน โทนสีมาตรฐาน และสัญลักษณ์โครงสร้างให้ถูกต้อง</p>
        <div class="symbol-table-list">
          ${vs.map(o=>{const a=this.progress.m2SymbolAnswers[o.id]??"";return`
              <div class="symbol-row ${this.progress.m2SymbolChecked?a===o.correctOptionId?"is-correct":"is-wrong":""}">
                <div class="symbol-row-head">
                  <span class="symbol-swatch" style="background:${o.swatchBg};border-color:${o.swatchBorder};">${Ut(o.codeLabel)}</span>
                  <span class="symbol-label">${Ut(o.ipstColorNameThai)}</span>
                </div>
                <select class="symbol-select" data-symbol-row="${o.id}" aria-label="เลือกความหมายของสัญลักษณ์ ${Ut(o.codeLabel)}">
                  <option value="">-- เลือกความหมายที่ตรงกัน --</option>
                  ${Fa.map(c=>`<option value="${c.id}" ${a===c.id?"selected":""}>${Ut(c.labelThai)}</option>`).join("")}
                </select>
              </div>
            `}).join("")}
        </div>
        <button type="button" class="pbl-btn pbl-btn--primary pbl-btn--full" data-m2-action="check-symbols">
          ตรวจคำตอบตารางแปลสัญลักษณ์ (${n.answered}/${n.total})
        </button>
        ${r}
      </section>

      <section class="pbl-card">
        <h3>บันทึกเหตุผลเชิงพื้นที่ (ใบกิจกรรมที่ 2 • E₁)</h3>
        <textarea
          class="reason-textarea"
          data-justification="m2"
          placeholder="อธิบายเหตุผลเลือกตำแหน่งสร้างฝายจากเส้นรูปตัว V และสรุปชนิดหิน/โครงสร้างธรณีวิทยาที่พบในพื้นที่ต้นน้ำ..."
        >${Ut(this.progress.m2Justification)}</textarea>
        <button type="button" class="pbl-btn pbl-btn--primary pbl-btn--full" data-action="open-worksheet">
          ดูและส่งออกสรุปใบกิจกรรม E₁
        </button>
      </section>
    `}renderMission3Body(){const t=this.host.getState(),e=jn.find(i=>i.id===this.progress.selectedZoneId)??null;let n=`
      <div class="feedback-banner feedback-banner--info">
        สังเกต <strong>ภาพตัดขวางชั้นหินใต้ดิน (A–A')</strong> พร้อมแนวรอยคดโค้งและรอยเลื่อนด้านล่าง แล้วเลือกเขตตั้งชุมชนใหม่ (Z1–Z4) พร้อมพิจารณาศักยภาพแหล่งทรัพยากรหินปูนของ จ.ยะลา
      </div>
    `;if(e){const i=this.geology.getGeologyAtPoint(e.x,e.y),r=we(e.x,e.y);n=`
        <div class="feedback-banner ${e.isOptimal?"feedback-banner--safe":e.id==="Z3"?"feedback-banner--warn":"feedback-banner--danger"}">
          <strong>ผลการประเมิน ${Ut(e.id)} (${Ut(e.verdictBadgeThai)}):</strong>
          ${Ut(e.diagnosticFeedbackThai)}
          <div style="margin-top:6px;font-size:0.82rem;">
            <strong>ข้อมูลธรณีวิทยา (สสวท./ทธ.):</strong> หน่วยหิน ${Ut(i.rockUnit.dmrCode)} (${Ut(i.rockUnit.nameThai)}) •
            ลาดชัน ${r.slopeDeg.toFixed(1)}° • ห่างรอยเลื่อน ${Math.round(i.distToFaultM)} ม. •
            เสี่ยงดินถล่ม: <strong>${Ut(i.landslide.labelThai)} (${i.landslide.score}/100)</strong><br />
            <strong>การใช้ประโยชน์/ทรัพยากร:</strong> ${Ut(e.resourceNoteThai)}
          </div>
        </div>
      `}return`
      <section class="pbl-card">
        <h3>ชั้นข้อมูลธรณีวิทยา รอยเลื่อน–รอยคดโค้ง และแนวตัดขวาง</h3>
        <div class="pbl-btn-grid">
          <button type="button" class="pbl-btn ${t.showGeology?"pbl-btn--primary":""}" data-action="toggle-geo">
            ${t.showGeology?"ชั้นหิน: เปิด":"ชั้นหิน: ปิด"}
          </button>
          <button type="button" class="pbl-btn ${t.showLandslideRisk?"pbl-btn--danger":""}" data-action="toggle-risk">
            ${t.showLandslideRisk?"แผนที่เสี่ยงภัย: เปิด":"เปิดแผนที่เสี่ยงดินถล่ม"}
          </button>
          <button type="button" class="pbl-btn" data-m3-transect="north">
            ตัดขวาง Z1 → รอยเลื่อน → Z3
          </button>
          <button type="button" class="pbl-btn" data-m3-transect="diag">
            ตัดขวาง Z4 → รอยคดโค้ง → Z3
          </button>
        </div>
      </section>

      <section class="pbl-card">
        <h3>ประเมิน 4 เขต (ตั้งชุมชน • เสี่ยงภัย • แหล่งทรัพยากรหิน)</h3>
        <div class="site-list">
          ${jn.map(i=>{const r=this.geology.getGeologyAtPoint(i.x,i.y),o=we(i.x,i.y);return`
              <button
                type="button"
                class="site-card ${this.progress.selectedZoneId===i.id?"is-selected":""}"
                data-pick-zone="${i.id}"
              >
                <div class="site-card-head">
                  <span class="site-card-title">${Ut(i.labelThai)}</span>
                  <span class="site-pill" style="background:${r.rockUnit.color}55;border:1px solid ${r.rockUnit.strokeColor};color:#172323;">
                    ${Ut(r.rockUnit.dmrCode)} • ${o.slopeDeg.toFixed(0)}°
                  </span>
                </div>
                <span class="site-card-meta">
                  ${Ut(r.rockUnit.nameThai)} • เสี่ยงดินถล่ม: <strong>${Ut(r.landslide.labelThai)}</strong> • ${Ut(i.resourceNoteThai)}
                </span>
              </button>
            `}).join("")}
        </div>
        ${n}
      </section>

      ${this.renderQuizCard("m3",ka,this.progress.m3QuizChoice)}
      ${this.renderQuizCard("m3r",Oa,this.progress.m3ResourceQuizChoice)}

      <section class="pbl-card">
        <h3>บันทึกแผนการใช้ประโยชน์พื้นที่และเหตุผล (ใบกิจกรรมที่ 3 • E₁)</h3>
        <textarea
          class="reason-textarea"
          data-justification="m3"
          placeholder="สรุปเหตุผลเลือกเขตตั้งชุมชนใหม่ จุดเฝ้าระวังดินถล่ม/รอยเลื่อน และแนวทางจัดการแหล่งทรัพยากรหินปูน จ.ยะลา..."
        >${Ut(this.progress.m3Justification)}</textarea>
        <button type="button" class="pbl-btn pbl-btn--primary pbl-btn--full" data-action="open-worksheet">
          ดูและส่งออกสรุปใบกิจกรรม E₁
        </button>
      </section>
    `}renderQuizCard(t,e,n){const i=e.choices.find(r=>r.id===n)??null;return`
      <section class="pbl-card">
        <h3>คำถามตรวจสอบความเข้าใจ</h3>
        <p><strong>${Ut(e.promptThai)}</strong></p>
        <div class="quiz-options">
          ${e.choices.map(r=>`
                <button
                  type="button"
                  class="quiz-option ${r.id===n?r.isCorrect?"is-selected is-correct":"is-selected is-wrong":""}"
                  data-quiz-key="${t}"
                  data-quiz-choice="${r.id}"
                >
                  <span>${Ut(r.labelThai)}</span>
                </button>
              `).join("")}
        </div>
        ${i?`
          <div class="feedback-banner ${i.isCorrect?"feedback-banner--safe":"feedback-banner--danger"}">
            ${Ut(i.feedbackThai)}
          </div>
        `:""}
      </section>
    `}bindEvents(){this.container.querySelectorAll("[data-explore-transect]").forEach(t=>{t.addEventListener("click",()=>{const e=hr.find(n=>n.id===t.dataset.exploreTransect);e&&this.host.setTransect(e.transect)})}),this.container.querySelectorAll('[data-action="toggle-geo"]').forEach(t=>{t.addEventListener("click",()=>{const e=this.host.getState().showGeology;this.host.patchState({showGeology:!e}),this.render()})}),this.container.querySelectorAll('[data-action="toggle-risk"]').forEach(t=>{t.addEventListener("click",()=>{const e=this.host.getState().showLandslideRisk;this.host.patchState({showLandslideRisk:!e}),this.render()})}),this.container.querySelectorAll('[data-action="open-worksheet"]').forEach(t=>{t.addEventListener("click",()=>{this.host.openWorksheetDialog("สรุปผลใบกิจกรรมระหว่างเรียน (E₁)",this.getWorksheetReportText())})}),this.container.querySelectorAll("[data-m1-preset]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.m1Preset;this.applyPresetRoute(e)})}),this.container.querySelectorAll("[data-m1-action]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.m1Action;if(e==="start-custom")this.progress.m1PresetUsed="custom",this.progress.routePoints=[{x:2150,y:1120}],this.progress.routeMetrics=Rn(this.progress.routePoints),this.host.patchState({activeTool:"route"}),this.host.setRoute(this.progress.routePoints),this.render();else if(e==="undo-point")this.progress.m1PresetUsed="custom",this.progress.routePoints=this.progress.routePoints.slice(0,-1),this.progress.routeMetrics=Rn(this.progress.routePoints),this.host.setRoute(this.progress.routePoints),this.render();else if(e==="clear-route")this.progress.m1PresetUsed=null,this.progress.routePoints=[],this.progress.routeMetrics=Rn([]),this.host.setRoute([]),this.render();else if(e==="finish-shelter"){const n=[...this.progress.routePoints];n.length===0&&n.push({x:2150,y:1120}),n.push({x:920,y:2200}),this.progress.m1PresetUsed="custom",this.progress.routePoints=n,this.progress.routeMetrics=Rn(n),this.host.setRoute(n),this.render()}})}),this.container.querySelectorAll("[data-m2-action]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.m2Action;if(e==="water-tool")this.host.patchState({activeTool:"water_drop"}),this.render();else if(e==="pick-tool")this.host.patchState({activeTool:"pick_site"}),this.render();else if(e==="clear-water")this.host.clearWaterDrops();else if(e==="toggle-hydro")this.host.patchState({showHydrology:!this.host.getState().showHydrology}),this.render();else if(e==="toggle-geo-struct"){const n=!this.host.getState().showGeology;this.host.patchState({showGeology:n,showFaults:!0,showStrikeDip:n}),this.render()}else e==="check-symbols"&&(this.progress.m2SymbolChecked=!0,this.render())})}),this.container.querySelectorAll("[data-symbol-row]").forEach(t=>{t.addEventListener("change",()=>{const e=t.dataset.symbolRow;if(e)if(this.progress.m2SymbolAnswers[e]=t.value,this.progress.m2SymbolChecked)this.render();else{const n=this.container.querySelector('[data-m2-action="check-symbols"]');if(n){const i=this.getSymbolTableScore();n.textContent=`ตรวจคำตอบตารางแปลสัญลักษณ์ (${i.answered}/${i.total})`}}})}),this.container.querySelectorAll("[data-pick-weir]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.pickWeir,n=Kn.find(i=>i.id===e);n&&(this.progress.selectedWeirId=e,this.host.setMissionMarkers(Vn("mission2",e)),this.host.focusPoint({x:n.x,y:n.y}),this.render())})}),this.container.querySelectorAll("[data-m3-transect]").forEach(t=>{t.addEventListener("click",()=>{t.dataset.m3Transect==="north"?this.host.setTransect({start:{x:1150,y:3100},end:{x:3320,y:2700}}):this.host.setTransect({start:{x:1550,y:720},end:{x:3250,y:3080}})})}),this.container.querySelectorAll("[data-pick-zone]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.pickZone,n=jn.find(i=>i.id===e);n&&(this.progress.selectedZoneId=e,this.host.setMissionMarkers(Vn("mission3",e)),this.host.focusPoint({x:n.x,y:n.y}),this.render())})}),this.container.querySelectorAll("[data-quiz-choice]").forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.quizKey,n=t.dataset.quizChoice??null;e==="m1"&&(this.progress.m1QuizChoice=n),e==="m2"&&(this.progress.m2QuizChoice=n),e==="m3"&&(this.progress.m3QuizChoice=n),e==="m3r"&&(this.progress.m3ResourceQuizChoice=n),this.render()})}),this.container.querySelectorAll("[data-justification]").forEach(t=>{t.addEventListener("input",()=>{const e=t.dataset.justification;e==="m1"&&(this.progress.m1Justification=t.value),e==="m2"&&(this.progress.m2Justification=t.value),e==="m3"&&(this.progress.m3Justification=t.value)})})}}function os(s){return s<15?"#16a34a":s<=22?"#f59e0b":"#dc2626"}function kh(s){const t=[[42,198,228,182],[85,220,236,182],[140,239,233,180],[205,235,209,160],[280,219,174,130],[360,197,148,114],[455,186,159,144]];if(s<=t[0][0])return[t[0][1],t[0][2],t[0][3]];for(let n=0;n<t.length-1;n++){const i=t[n],r=t[n+1];if(s<=r[0]){const o=(s-i[0])/(r[0]-i[0]);return[Math.round(i[1]+(r[1]-i[1])*o),Math.round(i[2]+(r[2]-i[2])*o),Math.round(i[3]+(r[3]-i[3])*o)]}}const e=t[t.length-1];return[e[1],e[2],e[3]]}function uc(s,t=1){const{gridSize:e,cellSize:n,elevations:i}=s,r=document.createElement("canvas");r.width=e,r.height=e;const o=r.getContext("2d");if(!o)return r;const a=o.createImageData(e,e),l=a.data,c=-.5,d=.5,h=.7071;for(let f=0;f<e;f++){const p=e-1-f;for(let g=0;g<e;g++){const _=f*e+g,m=i[_],[u,b,T]=kh(m);let x=1;if(t>0){const C=Math.max(0,g-1),A=Math.min(e-1,g+1),E=Math.max(0,f-1),v=Math.min(e-1,f+1),y=(i[f*e+A]-i[f*e+C])/((A-C)*n||1),w=(i[v*e+g]-i[E*e+g])/((v-E)*n||1),L=1.85;let D=-y*L,O=-w*L,W=1;const H=Math.hypot(D,O,W)||1;D/=H,O/=H,W/=H,x=1+(.78+.36*Math.max(0,D*c+O*d+W*h)-1)*t}const P=(p*e+g)*4;l[P]=Math.max(0,Math.min(255,Math.round(u*x))),l[P+1]=Math.max(0,Math.min(255,Math.round(b*x))),l[P+2]=Math.max(0,Math.min(255,Math.round(T*x))),l[P+3]=255}}return o.putImageData(a,0,0),r}function fc(s,t){const{gridSize:e,cellSize:n,elevations:i,minElevation:r,maxElevation:o}=s,a=Math.ceil(r/t)*t,l=Math.floor(o/t)*t,c=[],d=(h,f,p,g,_)=>{const m=g-p;if(Math.abs(m)<1e-6)return(h+f)*.5;const u=Math.max(0,Math.min(1,(_-p)/m));return h+(f-h)*u};for(let h=a;h<=l;h+=t){const f=[];for(let _=0;_<e-1;_++){const m=_*n,u=(_+1)*n,b=_*e,T=(_+1)*e;for(let x=0;x<e-1;x++){const P=i[b+x],C=i[b+x+1],A=i[T+x+1],E=i[T+x];let v=0;if(P>=h&&(v|=1),C>=h&&(v|=2),A>=h&&(v|=4),E>=h&&(v|=8),v===0||v===15)continue;const y=x*n,w=(x+1)*n,L=O=>{switch(O){case 0:return[d(y,w,P,C,h),m];case 1:return[w,d(m,u,C,A,h)];case 2:return[d(y,w,E,A,h),u];default:return[y,d(m,u,P,E,h)]}},D=(O,W)=>{const[H,X]=L(O),[B,J]=L(W);Math.hypot(B-H,J-X)>.25&&f.push({x1:H,y1:X,x2:B,y2:J})};switch(v){case 1:case 14:D(3,0);break;case 2:case 13:D(0,1);break;case 3:case 12:D(3,1);break;case 4:case 11:D(1,2);break;case 5:{.25*(P+C+A+E)>=h?(D(3,2),D(0,1)):(D(3,0),D(1,2));break}case 6:case 9:D(0,2);break;case 7:case 8:D(3,2);break;case 10:{.25*(P+C+A+E)>=h?(D(3,0),D(1,2)):(D(3,2),D(0,1));break}}}}const p=h%50===0,g=p?Oh(f):[];c.push({elevation:h,isIndex:p,segments:f,polylines:g})}return c}function Oh(s){if(s.length===0)return[];const t=(o,a)=>`${Math.round(o*2)},${Math.round(a*2)}`,e=new Map;for(let o=0;o<s.length;o++){const a=s[o],l=t(a.x1,a.y1),c=t(a.x2,a.y2);let d=e.get(l);d||(d=[],e.set(l,d)),d.push(o);let h=e.get(c);h||(h=[],e.set(c,h)),h.push(o)}const n=new Uint8Array(s.length),i=[],r=o=>{const a=e.get(o);if(!a)return-1;for(let l=0;l<a.length;l++)if(!n[a[l]])return a[l];return-1};for(let o=0;o<s.length;o++){if(n[o])continue;n[o]=1;const a=s[o],l=[{x:a.x1,y:a.y1},{x:a.x2,y:a.y2}];for(;;){const c=l[l.length-1],d=t(c.x,c.y),h=r(d);if(h<0)break;n[h]=1;const f=s[h];t(f.x1,f.y1)===d?l.push({x:f.x2,y:f.y2}):l.push({x:f.x1,y:f.y1})}for(;;){const c=l[0],d=t(c.x,c.y),h=r(d);if(h<0)break;n[h]=1;const f=s[h];t(f.x1,f.y1)===d?l.unshift({x:f.x2,y:f.y2}):l.unshift({x:f.x1,y:f.y1})}i.push(l)}return i}class Bh{container;grid;callbacks;state;geoRenderer=null;canvas;ctx;resizeObserver;baseReliefCanvas;contourCache=new Map;cssW=600;cssH=600;mapX=40;mapY=16;mapSize=520;transect=null;route=[];markers=[];inspectPoint=null;hoverPoint=null;pointerReadout=null;waterDrops=[];activePointerId=null;dragMode="none";dragStartWorld=null;rafId=null;dirty=!0;destroyed=!1;constructor(t){this.container=t.container,this.grid=t.grid,this.state={...t.initialState},this.callbacks=t.callbacks,this.canvas=document.createElement("canvas"),this.canvas.className="topo2d-canvas",this.canvas.style.width="100%",this.canvas.style.height="100%",this.canvas.style.display="block",this.canvas.style.touchAction="none",this.canvas.style.userSelect="none",this.canvas.setAttribute("aria-label","แผนที่ภูมิประเทศ 2 มิติ เส้นชั้นความสูง พื้นที่ศึกษาจังหวัดยะลา"),this.container.innerHTML="",this.container.appendChild(this.canvas);const e=this.canvas.getContext("2d");if(!e)throw new Error("Failed to initialize 2D canvas context");this.ctx=e,this.baseReliefCanvas=uc(this.grid,1),this.getContours(this.state.contourInterval),this.canvas.addEventListener("pointerdown",this.handlePointerDown),this.canvas.addEventListener("pointermove",this.handlePointerMove),this.canvas.addEventListener("pointerup",this.handlePointerUp),this.canvas.addEventListener("pointercancel",this.handlePointerUp),this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.resizeObserver=new ResizeObserver(()=>{this.resize()}),this.resizeObserver.observe(this.container),this.updateCursor(),this.resize()}getContours(t){let e=this.contourCache.get(t);return e||(e=fc(this.grid,t),this.contourCache.set(t,e)),e}setState(t){this.state={...t},this.updateCursor(),this.requestRender()}setGeoRenderer(t){this.geoRenderer=t,this.requestRender()}setTransect(t){this.transect=t?{start:{...t.start},end:{...t.end}}:null,this.requestRender()}setRoute(t){this.route=t.map(e=>({...e})),this.requestRender()}setMarkers(t){this.markers=t.map(e=>({...e})),this.requestRender()}setInspectPoint(t){this.inspectPoint=t?{...t}:null,this.requestRender()}setHoverPoint(t){this.hoverPoint=t?{...t}:null,this.requestRender()}addWaterDrop(t){const e={x:Math.max(0,Math.min(this.grid.worldSize,t.x)),y:Math.max(0,Math.min(this.grid.worldSize,t.y))},n=performance.now(),i=this.waterDrops[this.waterDrops.length-1];if(i&&n-i.startTime<250&&Math.hypot(i.start.x-e.x,i.start.y-e.y)<12)return;const r=Kl(e);if(r.length<2)return;const o=[0];let a=0;for(let l=1;l<r.length;l++)a+=Math.hypot(r[l].x-r[l-1].x,r[l].y-r[l-1].y),o.push(a);this.waterDrops.length>=10&&this.waterDrops.shift(),this.waterDrops.push({start:e,path:r,cumDist:o,totalDist:a,startTime:n}),this.ensureAnimationLoop()}clearWaterDrops(){this.waterDrops=[],this.requestRender()}resize(){if(this.destroyed)return;const t=this.container.getBoundingClientRect(),e=Math.max(10,Math.floor(t.width)),n=Math.max(10,Math.floor(t.height)),i=Math.min(window.devicePixelRatio||1,2.5);this.cssW=e,this.cssH=n,this.canvas.width=Math.round(e*i),this.canvas.height=Math.round(n*i),this.ctx.setTransform(i,0,0,i,0,0);const r=e<420||n<380,o=r?34:44,a=r?10:16,l=r?10:14,c=r?26:32,d=Math.max(40,e-o-a),h=Math.max(40,n-l-c);this.mapSize=Math.floor(Math.min(d,h)),this.mapX=Math.floor(o+(d-this.mapSize)*.5),this.mapY=Math.floor(l+(h-this.mapSize)*.5),this.render(performance.now())}destroy(){this.destroyed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.resizeObserver.disconnect(),this.canvas.removeEventListener("pointerdown",this.handlePointerDown),this.canvas.removeEventListener("pointermove",this.handlePointerMove),this.canvas.removeEventListener("pointerup",this.handlePointerUp),this.canvas.removeEventListener("pointercancel",this.handlePointerUp),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.canvas.parentElement===this.container&&this.container.removeChild(this.canvas)}worldToCanvas=t=>{const e=t.x/this.grid.worldSize,n=1-t.y/this.grid.worldSize;return{cx:this.mapX+e*this.mapSize,cy:this.mapY+n*this.mapSize}};canvasToWorld(t,e){const n=(t-this.mapX)/(this.mapSize||1),i=1-(e-this.mapY)/(this.mapSize||1);return{x:Math.max(0,Math.min(this.grid.worldSize,n*this.grid.worldSize)),y:Math.max(0,Math.min(this.grid.worldSize,i*this.grid.worldSize))}}isInsideMap(t,e,n=12){return t>=this.mapX-n&&t<=this.mapX+this.mapSize+n&&e>=this.mapY-n&&e<=this.mapY+this.mapSize+n}getLocalPoint(t){const e=this.canvas.getBoundingClientRect();return{cx:t.clientX-e.left,cy:t.clientY-e.top}}updateCursor(){switch(this.state.activeTool){case"transect":this.canvas.style.cursor=this.dragMode!=="none"?"grabbing":"crosshair";break;case"route":case"water_drop":this.canvas.style.cursor="crosshair";break;case"pick_site":this.canvas.style.cursor="pointer";break;default:this.canvas.style.cursor="default"}}requestRender(){this.dirty=!0,this.ensureAnimationLoop()}ensureAnimationLoop(){this.destroyed||this.rafId!==null||(this.rafId=requestAnimationFrame(this.tick))}tick=t=>{if(this.rafId=null,this.destroyed)return;const e=this.waterDrops.length>0;(this.dirty||e)&&(this.dirty=!1,this.render(t)),e&&(this.rafId=requestAnimationFrame(this.tick))};handlePointerDown=t=>{if(this.activePointerId!==null&&this.activePointerId!==t.pointerId)return;const{cx:e,cy:n}=this.getLocalPoint(t);if(!this.isInsideMap(e,n,18))return;const i=this.canvasToWorld(e,n),r=this.state.activeTool;if(r==="transect"){this.activePointerId=t.pointerId,this.canvas.setPointerCapture(t.pointerId);const o=t.pointerType==="touch"?32:24;if(this.transect){const a=this.worldToCanvas(this.transect.start),l=this.worldToCanvas(this.transect.end),c=Math.hypot(e-a.cx,n-a.cy),d=Math.hypot(e-l.cx,n-l.cy);if(c<=o&&c<=d){this.dragMode="transect_a",this.updateCursor();return}if(d<=o){this.dragMode="transect_b",this.updateCursor();return}}this.dragMode="transect_new",this.dragStartWorld=i,this.transect={start:i,end:i},this.updateCursor(),this.requestRender();return}if(r==="inspect"){this.inspectPoint=i,this.requestRender(),this.callbacks.onInspectPoint?.(i);return}if(r==="water_drop"){this.addWaterDrop(i),this.callbacks.onWaterDrop?.(i);return}if(r==="pick_site"){const o=t.pointerType==="touch"?40:34;let a=null,l=o;for(const c of this.markers){const d=this.worldToCanvas({x:c.x,y:c.y}),h=Math.hypot(e-d.cx,n-d.cy);h<l&&(l=h,a=c)}if(a){const c={x:a.x,y:a.y};this.inspectPoint=c,this.requestRender(),this.callbacks.onPickSite?.(a.id,c)}else this.inspectPoint=i,this.requestRender(),this.callbacks.onPickSite?.(null,i);return}if(r==="route"){const o=t.pointerType==="touch"?36:28;let a=i,l=o;for(const d of cs){if(d.category!=="village"&&d.category!=="shelter")continue;const h=this.worldToCanvas({x:d.x,y:d.y}),f=Math.hypot(e-h.cx,n-h.cy);f<l&&(l=f,a={x:d.x,y:d.y})}for(const d of this.markers){const h=this.worldToCanvas({x:d.x,y:d.y}),f=Math.hypot(e-h.cx,n-h.cy);f<l&&(l=f,a={x:d.x,y:d.y})}const c=this.route[this.route.length-1];if(!c||Math.hypot(c.x-a.x,c.y-a.y)>25){const d=[...this.route,a];this.route=d,this.requestRender(),this.callbacks.onRouteChange?.(d)}}};handlePointerMove=t=>{const{cx:e,cy:n}=this.getLocalPoint(t);if(this.dragMode!=="none"&&t.pointerId===this.activePointerId){const i=this.canvasToWorld(e,n);this.dragMode==="transect_a"&&this.transect?this.transect={start:i,end:this.transect.end}:this.dragMode==="transect_b"&&this.transect?this.transect={start:this.transect.start,end:i}:this.dragMode==="transect_new"&&this.dragStartWorld&&(this.transect={start:this.dragStartWorld,end:i}),this.transect&&Math.hypot(this.transect.end.x-this.transect.start.x,this.transect.end.y-this.transect.start.y)>=40&&this.callbacks.onTransectChange?.({start:{...this.transect.start},end:{...this.transect.end}}),this.requestRender();return}if(t.pointerType!=="touch"&&this.isInsideMap(e,n,0)){const i=this.canvasToWorld(e,n),r=we(i.x,i.y);if(this.pointerReadout={pt:i,elev:r.elevation,slopeDeg:r.slopeDeg},this.state.activeTool==="transect"&&this.transect){const o=this.worldToCanvas(this.transect.start),a=this.worldToCanvas(this.transect.end),l=Math.hypot(e-o.cx,n-o.cy)<=22||Math.hypot(e-a.cx,n-a.cy)<=22;this.canvas.style.cursor=l?"grab":"crosshair"}this.requestRender()}};handlePointerUp=t=>{this.activePointerId===t.pointerId&&(this.canvas.hasPointerCapture(t.pointerId)&&this.canvas.releasePointerCapture(t.pointerId),this.dragMode!=="none"&&this.transect&&Math.hypot(this.transect.end.x-this.transect.start.x,this.transect.end.y-this.transect.start.y)>=40&&this.callbacks.onTransectChange?.({start:{...this.transect.start},end:{...this.transect.end}}),this.activePointerId=null,this.dragMode="none",this.dragStartWorld=null,this.updateCursor(),this.requestRender())};handlePointerLeave=()=>{this.pointerReadout&&(this.pointerReadout=null,this.requestRender())};render(t){const e=this.ctx;e.clearRect(0,0,this.cssW,this.cssH),e.fillStyle="#f4f6f8",e.fillRect(0,0,this.cssW,this.cssH),e.save(),e.beginPath(),e.rect(this.mapX,this.mapY,this.mapSize,this.mapSize),e.clip(),e.imageSmoothingEnabled=!0,e.drawImage(this.baseReliefCanvas,this.mapX,this.mapY,this.mapSize,this.mapSize),this.geoRenderer&&(this.state.showGeology||this.state.showLandslideRisk)&&(e.save(),e.translate(this.mapX,this.mapY),this.geoRenderer.paintGeologyLayer(e,this.mapSize,this.mapSize,this.grid.worldSize,this.state,this.grid),e.restore()),this.drawCoordinateGrid(e),this.drawContours(e),this.state.showLandforms&&this.drawRidges(e),this.state.showHydrology&&this.drawHydrology(e),this.geoRenderer&&(this.state.showFaults||this.state.showStrikeDip)&&this.geoRenderer.paintStructuralSymbols(e,this.mapSize,this.mapSize,this.grid.worldSize,this.state,this.worldToCanvas),this.waterDrops.length>0&&this.drawWaterDrops(e,t),this.route.length>0&&this.drawRoute(e),this.transect&&this.drawTransect(e),this.state.showLandmarks&&this.drawLandmarks(e),this.markers.length>0&&this.drawSiteMarkers(e,t),this.inspectPoint&&this.drawInspectMarker(e,this.inspectPoint),this.hoverPoint&&this.drawHoverMarker(e,this.hoverPoint),this.drawNorthArrow(e),this.drawScaleBar(e),this.pointerReadout&&this.mapSize>=260&&this.drawPointerReadout(e,this.pointerReadout),e.restore(),this.drawMapFrameAndTicks(e)}drawCoordinateGrid(t){const n=this.grid.worldSize;t.save(),t.strokeStyle="rgba(30, 41, 59, 0.12)",t.lineWidth=.75,t.beginPath();for(let i=500;i<n;i+=500){const r=this.mapX+i/n*this.mapSize,o=this.mapY+(1-i/n)*this.mapSize;t.moveTo(r,this.mapY),t.lineTo(r,this.mapY+this.mapSize),t.moveTo(this.mapX,o),t.lineTo(this.mapX+this.mapSize,o)}t.stroke(),t.restore()}drawContours(t){const e=this.getContours(this.state.contourInterval),n=this.state.showGeology||this.state.showLandslideRisk,i=this.mapSize/this.grid.worldSize;t.save(),t.lineCap="round",t.lineJoin="round",t.strokeStyle=n?"rgba(38, 24, 12, 0.56)":"rgba(110, 68, 34, 0.54)",t.lineWidth=this.mapSize<340?.65:.85,t.beginPath();for(const r of e)if(!r.isIndex)for(const o of r.segments){const a=this.mapX+o.x1*i,l=this.mapY+(this.grid.worldSize-o.y1)*i,c=this.mapX+o.x2*i,d=this.mapY+(this.grid.worldSize-o.y2)*i;t.moveTo(a,l),t.lineTo(c,d)}t.stroke(),t.strokeStyle=n?"rgba(26, 16, 8, 0.88)":"rgba(84, 46, 18, 0.85)",t.lineWidth=this.mapSize<340?1.35:1.75,t.beginPath();for(const r of e)if(r.isIndex)for(const o of r.segments){const a=this.mapX+o.x1*i,l=this.mapY+(this.grid.worldSize-o.y1)*i,c=this.mapX+o.x2*i,d=this.mapY+(this.grid.worldSize-o.y2)*i;t.moveTo(a,l),t.lineTo(c,d)}if(t.stroke(),this.state.showContourLabels){const r=[],o=this.mapSize<360?52:66,a=this.mapSize<360?9:10.5;t.font=`700 ${a}px 'Sarabun', system-ui, sans-serif`,t.textAlign="center",t.textBaseline="middle";for(const l of e){if(!l.isIndex)continue;const c=`${l.elevation}`;for(const d of l.polylines){if(d.length<8)continue;let h=0,f=220;for(let p=1;p<d.length-1;p++){const g=d[p-1],_=d[p],m=d[p+1];if(h+=Math.hypot(_.x-g.x,_.y-g.y),h<f)continue;const u=this.worldToCanvas(_),b=26;if(u.cx<this.mapX+b||u.cx>this.mapX+this.mapSize-b||u.cy<this.mapY+b||u.cy>this.mapY+this.mapSize-38)continue;let T=!1;for(const A of r)if(Math.hypot(u.cx-A.x,u.cy-A.y)<o){T=!0;break}if(T)continue;const x=this.worldToCanvas(g),P=this.worldToCanvas(m);let C=Math.atan2(P.cy-x.cy,P.cx-x.cx);(C>Math.PI*.5||C<-Math.PI*.5)&&(C+=Math.PI),t.save(),t.translate(u.cx,u.cy),t.rotate(C),t.lineWidth=3.2,t.strokeStyle="rgba(255, 255, 255, 0.92)",t.strokeText(c,0,0),t.fillStyle=n?"#1c1917":"#4a2910",t.fillText(c,0,0),t.restore(),r.push({x:u.cx,y:u.cy}),f=h+760}}}}t.restore()}drawRidges(t){t.save(),t.strokeStyle="rgba(146, 54, 34, 0.85)",t.lineWidth=2,t.setLineDash([7,5]),t.lineCap="round";for(const e of this.grid.ridges){if(e.points.length<2)continue;t.beginPath(),e.points.forEach((r,o)=>{const a=this.worldToCanvas(r);o===0?t.moveTo(a.cx,a.cy):t.lineTo(a.cx,a.cy)}),t.stroke();const n=e.points[Math.floor(e.points.length/2)],i=this.worldToCanvas(n);t.save(),t.setLineDash([]),t.font="600 10px 'Sarabun', system-ui, sans-serif",t.textAlign="center",t.lineWidth=3,t.strokeStyle="rgba(255,255,255,0.9)",t.strokeText("แนวสันเขา",i.cx,i.cy-8),t.fillStyle="#7c2d12",t.fillText("แนวสันเขา",i.cx,i.cy-8),t.restore()}t.restore()}drawHydrology(t){t.save(),t.lineCap="round",t.lineJoin="round";for(const e of this.grid.streams){if(e.points.length<2)continue;const n=e.points.map(a=>this.worldToCanvas(a));t.beginPath(),this.traceSmoothPath(t,n),t.strokeStyle="rgba(255, 255, 255, 0.85)",t.lineWidth=e.isMain?5.2:3.6,t.stroke(),t.beginPath(),this.traceSmoothPath(t,n),t.strokeStyle=e.isMain?"#0284c7":"#2563eb",t.lineWidth=e.isMain?2.8:1.8,t.stroke();for(let a=0;a<n.length-1;a++){const l=n[a],c=n[a+1];if(Math.hypot(c.cx-l.cx,c.cy-l.cy)<24)continue;const h=(l.cx+c.cx)*.5,f=(l.cy+c.cy)*.5,p=Math.atan2(c.cy-l.cy,c.cx-l.cx),g=e.isMain?6.5:5.2;t.save(),t.translate(h,f),t.rotate(p),t.beginPath(),t.moveTo(g,0),t.lineTo(-g*.65,-g*.65),t.lineTo(-g*.25,0),t.lineTo(-g*.65,g*.65),t.closePath(),t.fillStyle="#0369a1",t.strokeStyle="rgba(255,255,255,0.92)",t.lineWidth=1.4,t.stroke(),t.fill(),t.restore()}const i=e.isMain?5:1,r=n[Math.min(i,n.length-1)],o=e.nameThai.split(" ")[0];t.font=`italic 700 ${e.isMain?11:10}px 'Sarabun', system-ui, sans-serif`,t.textAlign="left",t.textBaseline="middle",t.lineWidth=3.2,t.strokeStyle="rgba(255,255,255,0.94)",t.strokeText(o,r.cx+8,r.cy),t.fillStyle="#0369a1",t.fillText(o,r.cx+8,r.cy)}t.restore()}traceSmoothPath(t,e){if(t.moveTo(e[0].cx,e[0].cy),e.length===2){t.lineTo(e[1].cx,e[1].cy);return}for(let i=1;i<e.length-1;i++){const r=(e[i].cx+e[i+1].cx)*.5,o=(e[i].cy+e[i+1].cy)*.5;t.quadraticCurveTo(e[i].cx,e[i].cy,r,o)}const n=e[e.length-1];t.lineTo(n.cx,n.cy)}drawWaterDrops(t,e){t.save();for(const n of this.waterDrops){const i=(e-n.startTime)/1e3,r=420,o=Math.min(n.totalDist,i*r);t.beginPath();const a=this.worldToCanvas(n.path[0]);t.moveTo(a.cx,a.cy);for(let h=1;h<n.path.length;h++){const f=n.cumDist[h-1],p=n.cumDist[h];if(p<=o){const g=this.worldToCanvas(n.path[h]);t.lineTo(g.cx,g.cy)}else{const g=(o-f)/(p-f||1),_=n.path[h-1].x+(n.path[h].x-n.path[h-1].x)*g,m=n.path[h-1].y+(n.path[h].y-n.path[h-1].y)*g,u=this.worldToCanvas({x:_,y:m});t.lineTo(u.cx,u.cy);break}}t.strokeStyle="rgba(255,255,255,0.85)",t.lineWidth=4.6,t.lineCap="round",t.lineJoin="round",t.stroke(),t.strokeStyle="#0ea5e9",t.lineWidth=2.6,t.stroke();const l=i*1.4%1;t.beginPath(),t.arc(a.cx,a.cy,4+l*10,0,Math.PI*2),t.strokeStyle=`rgba(14, 165, 233, ${.75*(1-l)})`,t.lineWidth=1.6,t.stroke(),t.beginPath(),t.arc(a.cx,a.cy,3.8,0,Math.PI*2),t.fillStyle="#0284c7",t.fill(),t.strokeStyle="#ffffff",t.lineWidth=1.4,t.stroke();const c=Math.max(1,Math.min(3,Math.floor(n.totalDist/500)+1)),d=Math.max(100,n.totalDist);for(let h=0;h<c;h++){const f=(i*r+h*d/c)%d;if(f>o)continue;const p=this.sampleDropAtDist(n,f),g=this.worldToCanvas(p);t.beginPath(),t.arc(g.cx,g.cy,5.2,0,Math.PI*2),t.fillStyle="#38bdf8",t.fill(),t.strokeStyle="#0c4a6e",t.lineWidth=1.5,t.stroke(),t.beginPath(),t.arc(g.cx-1.3,g.cy-1.3,1.6,0,Math.PI*2),t.fillStyle="#ffffff",t.fill()}}t.restore()}sampleDropAtDist(t,e){for(let n=1;n<t.cumDist.length;n++)if(t.cumDist[n]>=e){const i=t.cumDist[n-1],r=t.cumDist[n],o=(e-i)/(r-i||1);return{x:t.path[n-1].x+(t.path[n].x-t.path[n-1].x)*o,y:t.path[n-1].y+(t.path[n].y-t.path[n-1].y)*o}}return t.path[t.path.length-1]}drawRoute(t){if(t.save(),t.lineCap="round",t.lineJoin="round",this.route.length>=2){t.beginPath(),this.route.forEach((e,n)=>{const i=this.worldToCanvas(e);n===0?t.moveTo(i.cx,i.cy):t.lineTo(i.cx,i.cy)}),t.strokeStyle="rgba(255, 255, 255, 0.94)",t.lineWidth=7.2,t.stroke(),t.lineWidth=4.2;for(let e=0;e<this.route.length-1;e++){const n=this.route[e],i=this.route[e+1],r=Math.hypot(i.x-n.x,i.y-n.y),o=Math.max(4,Math.ceil(r/35));for(let a=0;a<o;a++){const l=a/o,c=(a+1)/o,d=n.x+(i.x-n.x)*l,h=n.y+(i.y-n.y)*l,f=n.x+(i.x-n.x)*c,p=n.y+(i.y-n.y)*c,g=Math.hypot(f-d,p-h)||1,_=de(d,h),m=de(f,p),u=Math.atan(Math.abs(m-_)/g)*180/Math.PI,b=we((d+f)*.5,(h+p)*.5).slopeDeg,T=Math.max(u,b*.88),x=this.worldToCanvas({x:d,y:h}),P=this.worldToCanvas({x:f,y:p});t.beginPath(),t.moveTo(x.cx,x.cy),t.lineTo(P.cx,P.cy),t.strokeStyle=os(T),t.stroke()}}}this.route.forEach((e,n)=>{const i=this.worldToCanvas(e),r=n===0,o=n===this.route.length-1&&this.route.length>1,a=r||o?8.5:6.5;t.beginPath(),t.arc(i.cx,i.cy,a,0,Math.PI*2),t.fillStyle=r?"#0f766e":o?"#2563eb":"#1e293b",t.fill(),t.strokeStyle="#ffffff",t.lineWidth=2,t.stroke(),t.font="700 9.5px 'Sarabun', system-ui, sans-serif",t.fillStyle="#ffffff",t.textAlign="center",t.textBaseline="middle",t.fillText(String(n+1),i.cx,i.cy+.5)}),t.restore()}drawTransect(t){if(!this.transect)return;const e=this.worldToCanvas(this.transect.start),n=this.worldToCanvas(this.transect.end);t.save(),t.beginPath(),t.moveTo(e.cx,e.cy),t.lineTo(n.cx,n.cy),t.strokeStyle="rgba(255, 255, 255, 0.92)",t.lineWidth=5.4,t.stroke(),t.beginPath(),t.moveTo(e.cx,e.cy),t.lineTo(n.cx,n.cy),t.strokeStyle="#7c3aed",t.lineWidth=2.8,t.setLineDash([9,5]),t.stroke(),t.setLineDash([]),this.drawTransectHandle(t,e.cx,e.cy,"A",this.dragMode==="transect_a"),this.drawTransectHandle(t,n.cx,n.cy,"B",this.dragMode==="transect_b"||this.dragMode==="transect_new"),t.restore()}drawTransectHandle(t,e,n,i,r){const o=r?13:11;t.save(),t.shadowColor="rgba(15, 23, 42, 0.32)",t.shadowBlur=5,t.shadowOffsetY=1.5,t.beginPath(),t.arc(e,n,o,0,Math.PI*2),t.fillStyle=r?"#5b21b6":"#7c3aed",t.fill(),t.lineWidth=2.4,t.strokeStyle="#ffffff",t.stroke(),t.shadowColor="transparent",t.font="800 11px 'Sarabun', system-ui, sans-serif",t.fillStyle="#ffffff",t.textAlign="center",t.textBaseline="middle",t.fillText(i,e,n+.5),t.restore()}drawLandmarks(t){t.save();for(const e of this.grid.landmarks){const n=this.worldToCanvas({x:e.x,y:e.y});this.drawLandmarkIcon(t,e,n.cx,n.cy)}t.restore()}drawLandmarkIcon(t,e,n,i){if(t.save(),e.category==="peak"){const r=Math.round(de(e.x,e.y));t.beginPath(),t.moveTo(n,i-8),t.lineTo(n+7,i+5),t.lineTo(n-7,i+5),t.closePath(),t.fillStyle="#78350f",t.fill(),t.strokeStyle="#ffffff",t.lineWidth=1.8,t.stroke(),this.drawLabelPill(t,`${e.shortLabel} (${r} ม.)`,n,i-15,"#451a03","rgba(255,251,235,0.92)")}else e.category==="village"?(t.beginPath(),t.arc(n,i,8.5,0,Math.PI*2),t.fillStyle="#0f766e",t.fill(),t.strokeStyle="#ffffff",t.lineWidth=2,t.stroke(),t.beginPath(),t.moveTo(n,i-4.2),t.lineTo(n+4.5,i),t.lineTo(n+3,i),t.lineTo(n+3,i+3.8),t.lineTo(n-3,i+3.8),t.lineTo(n-3,i),t.lineTo(n-4.5,i),t.closePath(),t.fillStyle="#ffffff",t.fill(),this.drawLabelPill(t,e.shortLabel,n,i+16,"#0f5132","rgba(236,253,245,0.94)")):e.category==="shelter"?(t.beginPath(),t.arc(n,i,9,0,Math.PI*2),t.fillStyle="#1d4ed8",t.fill(),t.strokeStyle="#ffffff",t.lineWidth=2,t.stroke(),t.strokeStyle="#ffffff",t.lineWidth=2.2,t.beginPath(),t.moveTo(n-4,i),t.lineTo(n+4,i),t.moveTo(n,i-4),t.lineTo(n,i+4),t.stroke(),this.drawLabelPill(t,e.shortLabel,n,i-16,"#1e3a8a","rgba(239,246,255,0.95)")):e.category==="stream"&&(t.beginPath(),t.moveTo(n,i-6),t.lineTo(n+6,i),t.lineTo(n,i+6),t.lineTo(n-6,i),t.closePath(),t.fillStyle="#0284c7",t.fill(),t.strokeStyle="#ffffff",t.lineWidth=1.6,t.stroke(),this.mapSize>=380&&this.drawLabelPill(t,e.shortLabel,n+10,i+14,"#0c4a6e","rgba(240,249,255,0.9)"));t.restore()}drawLabelPill(t,e,n,i,r,o){const a=this.mapSize<380?9.5:10.5;t.font=`700 ${a}px 'Sarabun', system-ui, sans-serif`;const d=t.measureText(e).width+5*2,h=a+5,f=Math.max(this.mapX+d*.5+4,Math.min(this.mapX+this.mapSize-d*.5-4,n)),p=Math.max(this.mapY+h*.5+4,Math.min(this.mapY+this.mapSize-h*.5-4,i));t.fillStyle=o,t.strokeStyle="rgba(15, 23, 42, 0.18)",t.lineWidth=1,this.roundRect(t,f-d*.5,p-h*.5,d,h,4),t.fill(),t.stroke(),t.fillStyle=r,t.textAlign="center",t.textBaseline="middle",t.fillText(e,f,p+.5)}drawSiteMarkers(t,e){t.save();for(const n of this.markers){const i=this.worldToCanvas({x:n.x,y:n.y}),r=n.selected?14:11.5;if(n.selected){const a=.5+.5*Math.sin(e*.005);t.beginPath(),t.arc(i.cx,i.cy,r+5+a*3,0,Math.PI*2),t.strokeStyle=n.color,t.lineWidth=2.4,t.globalAlpha=.65,t.stroke(),t.globalAlpha=1}t.shadowColor="rgba(15, 23, 42, 0.35)",t.shadowBlur=6,t.shadowOffsetY=2,t.beginPath(),t.arc(i.cx,i.cy,r,0,Math.PI*2),t.fillStyle=n.color,t.fill(),t.lineWidth=n.selected?3:2.2,t.strokeStyle="#ffffff",t.stroke(),t.shadowColor="transparent";const o=n.badge||n.id.toUpperCase().slice(0,3);t.font=`800 ${n.selected?11:10}px 'Sarabun', system-ui, sans-serif`,t.fillStyle="#ffffff",t.textAlign="center",t.textBaseline="middle",t.fillText(o,i.cx,i.cy+.5),this.drawLabelPill(t,n.label,i.cx,i.cy+r+11,"#0f172a",n.selected?"rgba(254, 249, 195, 0.96)":"rgba(255, 255, 255, 0.93)")}t.restore()}drawInspectMarker(t,e){const n=this.worldToCanvas(e);t.save(),t.strokeStyle="#ffffff",t.lineWidth=3.5,t.beginPath(),t.arc(n.cx,n.cy,9,0,Math.PI*2),t.moveTo(n.cx-14,n.cy),t.lineTo(n.cx-6,n.cy),t.moveTo(n.cx+6,n.cy),t.lineTo(n.cx+14,n.cy),t.moveTo(n.cx,n.cy-14),t.lineTo(n.cx,n.cy-6),t.moveTo(n.cx,n.cy+6),t.lineTo(n.cx,n.cy+14),t.stroke(),t.strokeStyle="#0f766e",t.lineWidth=1.9,t.stroke(),t.beginPath(),t.arc(n.cx,n.cy,2.8,0,Math.PI*2),t.fillStyle="#0f766e",t.fill(),t.restore()}drawHoverMarker(t,e){const n=this.worldToCanvas(e);t.save(),t.beginPath(),t.arc(n.cx,n.cy,8.5,0,Math.PI*2),t.fillStyle="rgba(249, 115, 22, 0.28)",t.fill(),t.beginPath(),t.arc(n.cx,n.cy,5.5,0,Math.PI*2),t.fillStyle="#f97316",t.fill(),t.strokeStyle="#ffffff",t.lineWidth=2,t.stroke(),t.restore()}drawNorthArrow(t){const i=this.mapX+this.mapSize-36-10,r=this.mapY+10,o=i+36*.5,a=r+26;t.save(),t.fillStyle="rgba(255, 255, 255, 0.88)",t.strokeStyle="rgba(51, 65, 85, 0.28)",t.lineWidth=1,this.roundRect(t,i,r,36,48,6),t.fill(),t.stroke(),t.font="800 11px 'Sarabun', system-ui, sans-serif",t.fillStyle="#0f172a",t.textAlign="center",t.textBaseline="middle",t.fillText("N",o,r+9),t.beginPath(),t.moveTo(o,a-11),t.lineTo(o,a+7),t.lineTo(o-6.5,a+11),t.closePath(),t.fillStyle="#0f172a",t.fill(),t.beginPath(),t.moveTo(o,a-11),t.lineTo(o+6.5,a+11),t.lineTo(o,a+7),t.closePath(),t.fillStyle="#ffffff",t.fill(),t.strokeStyle="#0f172a",t.lineWidth=1,t.stroke(),t.font="600 8px 'Sarabun', system-ui, sans-serif",t.fillStyle="#334155",t.fillText("ทิศเหนือ",o,r+43),t.restore()}drawScaleBar(t){const n=1e3/this.grid.worldSize*this.mapSize<=this.mapSize*.45,r=(n?1e3:500)/this.grid.worldSize*this.mapSize,o=r>=95,a=8,l=n?"1,000 ม.":"500 ม.",c="มาตราส่วนจำลอง 1:50,000 (สสวท.)";t.save(),t.font="600 8.5px 'Sarabun', system-ui, sans-serif";const d=t.measureText(c).width,h=Math.max(r+a*2+14,Math.ceil(d)+a*2,138),f=38,p=this.mapX+10,g=this.mapY+this.mapSize-f-10;t.fillStyle="rgba(255, 255, 255, 0.9)",t.strokeStyle="rgba(51, 65, 85, 0.25)",t.lineWidth=1,this.roundRect(t,p,g,h,f,6),t.fill(),t.stroke();const _=p+a,m=g+14,u=6,b=r*.5;t.fillStyle="#0f172a",t.fillRect(_,m,b,u),t.fillStyle="#ffffff",t.fillRect(_+b,m,b,u),t.strokeStyle="#0f172a",t.lineWidth=1,t.strokeRect(_,m,r,u),t.font="700 9px 'Sarabun', system-ui, sans-serif",t.fillStyle="#0f172a",t.textAlign="left",t.textBaseline="bottom",t.fillText("0",_,m-2),o&&(t.textAlign="center",t.fillText(n?"500":"250",_+b,m-2)),t.textAlign="right",t.fillText(l,Math.min(p+h-a,_+r+12),m-2),t.font="600 8.5px 'Sarabun', system-ui, sans-serif",t.fillStyle="#475569",t.textAlign="left",t.textBaseline="top",t.fillText(c,_,m+u+3),t.restore()}drawPointerReadout(t,e){const n=`E ${Math.round(e.pt.x)} | N ${Math.round(e.pt.y)} ม. • สูง ${e.elev.toFixed(0)} ม. • ชัน ${e.slopeDeg.toFixed(1)}°`;t.save(),t.font="600 10px 'Sarabun', system-ui, sans-serif";const i=t.measureText(n).width+14,r=22,o=this.mapX+this.mapSize-i-10,a=this.mapY+this.mapSize-r-10;if(o<this.mapX+185){t.restore();return}t.fillStyle="rgba(15, 23, 42, 0.82)",this.roundRect(t,o,a,i,r,5),t.fill(),t.fillStyle="#f8fafc",t.textAlign="center",t.textBaseline="middle",t.fillText(n,o+i*.5,a+r*.5+.5),t.restore()}drawMapFrameAndTicks(t){t.save(),t.strokeStyle="#334155",t.lineWidth=1.4,t.strokeRect(this.mapX,this.mapY,this.mapSize,this.mapSize);const e=this.grid.worldSize,n=this.mapSize<340?1e3:500;t.font="600 9.5px 'Sarabun', system-ui, sans-serif",t.fillStyle="#475569",t.strokeStyle="#64748b",t.lineWidth=1;for(let i=0;i<=e;i+=500){const r=this.mapX+i/e*this.mapSize,o=this.mapY+(1-i/e)*this.mapSize;t.beginPath(),t.moveTo(r,this.mapY+this.mapSize),t.lineTo(r,this.mapY+this.mapSize+4),t.stroke(),t.beginPath(),t.moveTo(this.mapX-4,o),t.lineTo(this.mapX,o),t.stroke(),i%n===0&&(t.textAlign="center",t.textBaseline="top",t.fillText(i===0?"0":`${i}`,r,this.mapY+this.mapSize+6),t.textAlign="right",t.textBaseline="middle",t.fillText(`${i}`,this.mapX-6,o))}t.font="700 9px 'Sarabun', system-ui, sans-serif",t.fillStyle="#64748b",t.textAlign="right",t.textBaseline="top",t.fillText("ตะวันออก (ม.) →",this.mapX+this.mapSize,this.mapY+this.mapSize+18),t.restore()}roundRect(t,e,n,i,r,o){t.beginPath(),t.moveTo(e+o,n),t.arcTo(e+i,n,e+i,n+r,o),t.arcTo(e+i,n+r,e,n+r,o),t.arcTo(e,n+r,e,n,o),t.arcTo(e,n,e+i,n,o),t.closePath()}}class zh{container;onHoverDist;rootEl;titleEl;statsEl;canvasWrap;canvas;ctx;resizeObserver;samples=[];title="ภาพตัดขวางภูมิประเทศและความลาดชัน (A → B)";highlightDistM=null;isPointerScrubbing=!1;cssW=500;cssH=170;plotX=48;plotY=14;plotW=420;plotH=124;destroyed=!1;constructor(t){this.container=t.container,this.onHoverDist=t.onHoverDist,this.rootEl=document.createElement("div"),this.rootEl.className="profile-chart-root",this.rootEl.style.cssText="width:100%;height:100%;display:flex;flex-direction:column;gap:6px;min-height:0;font-family:Sarabun,system-ui,sans-serif;";const e=document.createElement("div");e.className="profile-chart-header",e.style.cssText="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 10px;padding:0 2px;flex-shrink:0;",this.titleEl=document.createElement("div"),this.titleEl.className="profile-chart-title",this.titleEl.style.cssText="font-size:13px;font-weight:700;color:#0f172a;line-height:1.25;",this.titleEl.textContent=this.title,this.statsEl=document.createElement("div"),this.statsEl.className="profile-chart-stats",this.statsEl.style.cssText="display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:11.5px;",e.appendChild(this.titleEl),e.appendChild(this.statsEl),this.canvasWrap=document.createElement("div"),this.canvasWrap.style.cssText="position:relative;flex:1 1 auto;min-height:110px;width:100%;",this.canvas=document.createElement("canvas"),this.canvas.className="profile-chart-canvas",this.canvas.style.cssText="width:100%;height:100%;display:block;touch-action:none;user-select:none;cursor:crosshair;",this.canvas.setAttribute("aria-label","กราฟภาพตัดขวางระดับความสูงและความลาดชัน"),this.canvasWrap.appendChild(this.canvas),this.rootEl.appendChild(e),this.rootEl.appendChild(this.canvasWrap),this.container.innerHTML="",this.container.appendChild(this.rootEl);const n=this.canvas.getContext("2d");if(!n)throw new Error("Failed to initialize 2D context for ProfileChart");this.ctx=n,this.canvas.addEventListener("pointerdown",this.handlePointerDown),this.canvas.addEventListener("pointermove",this.handlePointerMove),this.canvas.addEventListener("pointerup",this.handlePointerUp),this.canvas.addEventListener("pointercancel",this.handlePointerUp),this.canvas.addEventListener("pointerleave",this.handlePointerLeave),this.resizeObserver=new ResizeObserver(()=>{this.resize()}),this.resizeObserver.observe(this.canvasWrap),this.updateStatsChips(),this.resize()}update(t,e,n){this.samples=t?t.map(i=>({...i})):[],e!==void 0&&(this.title=e,this.titleEl.textContent=e),n!==void 0&&(this.highlightDistM=n),this.updateStatsChips(),this.render()}setHighlightDist(t){this.highlightDistM=t,this.render()}resize(){if(this.destroyed)return;const t=this.canvasWrap.getBoundingClientRect(),e=Math.floor(t.width),n=Math.floor(t.height);if(e<20||n<20)return;const i=Math.min(window.devicePixelRatio||1,2.5);this.cssW=e,this.cssH=n,this.canvas.width=Math.round(e*i),this.canvas.height=Math.round(n*i),this.ctx.setTransform(i,0,0,i,0,0);const r=e<380?40:48,o=e<380?28:38,a=14,l=26;this.plotX=r,this.plotY=a,this.plotW=Math.max(40,e-r-o),this.plotH=Math.max(40,n-a-l),this.render()}destroy(){this.destroyed=!0,this.resizeObserver.disconnect(),this.canvas.removeEventListener("pointerdown",this.handlePointerDown),this.canvas.removeEventListener("pointermove",this.handlePointerMove),this.canvas.removeEventListener("pointerup",this.handlePointerUp),this.canvas.removeEventListener("pointercancel",this.handlePointerUp),this.canvas.removeEventListener("pointerleave",this.handlePointerLeave),this.rootEl.parentElement===this.container&&this.container.removeChild(this.rootEl)}updateStatsChips(){if(this.samples.length<2){this.statsEl.innerHTML=`
        <span style="color:#64748b;font-size:11.5px;">ลากเส้น A→B หรือวางเส้นทางเพื่อวิเคราะห์ความชัน</span>
      `;return}const t=this.samples[this.samples.length-1].distM;let e=1/0,n=-1/0,i=0,r=0,o=0;for(let h=0;h<this.samples.length;h++){const f=this.samples[h];if(f.elevation<e&&(e=f.elevation),f.elevation>n&&(n=f.elevation),f.slopeDeg>i&&(i=f.slopeDeg),h>0){const p=Math.max(0,f.distM-this.samples[h-1].distM);r+=(f.slopeDeg+this.samples[h-1].slopeDeg)*.5*p,o+=p}}const a=o>0?r/o:0,l=os(i),c="display:inline-flex;align-items:center;gap:4px;padding:2px 7px;border-radius:999px;background:#f1f5f9;border:1px solid #cbd5e1;color:#1e293b;font-weight:600;white-space:nowrap;",d=h=>`<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${h};"></span>`;this.statsEl.innerHTML=`
      <span style="${c}">ระยะทาง ${Math.round(t).toLocaleString("th-TH")} ม.</span>
      <span style="${c}">สูง ${Math.round(e)}–${Math.round(n)} ม.</span>
      <span style="${c}border-color:${l};color:${l};background:#ffffff;">ชันสูงสุด ${i.toFixed(1)}°</span>
      <span style="${c}">เฉลี่ย ${a.toFixed(1)}°</span>
      <span style="display:inline-flex;align-items:center;gap:6px;margin-left:2px;color:#475569;font-size:11px;">
        <span style="display:inline-flex;align-items:center;gap:3px;">${d("#16a34a")}&lt;15°</span>
        <span style="display:inline-flex;align-items:center;gap:3px;">${d("#f59e0b")}15–22°</span>
        <span style="display:inline-flex;align-items:center;gap:3px;">${d("#dc2626")}&gt;22°</span>
      </span>
    `}scrubAtClientX(t){if(this.samples.length<2)return;const e=this.canvas.getBoundingClientRect(),n=t-e.left,i=Math.max(0,Math.min(1,(n-this.plotX)/(this.plotW||1))),r=this.samples[this.samples.length-1].distM,o=i*r,a=this.findNearestSample(o);a&&(this.highlightDistM=a.distM,this.render(),this.onHoverDist?.(a.distM,a))}handlePointerDown=t=>{this.samples.length<2||(this.isPointerScrubbing=!0,this.canvas.setPointerCapture(t.pointerId),this.scrubAtClientX(t.clientX))};handlePointerMove=t=>{if(!(this.samples.length<2)&&(this.isPointerScrubbing||t.pointerType!=="touch")){const e=this.canvas.getBoundingClientRect(),n=t.clientX-e.left;(this.isPointerScrubbing||n>=this.plotX-8&&n<=this.plotX+this.plotW+8)&&this.scrubAtClientX(t.clientX)}};handlePointerUp=t=>{this.isPointerScrubbing&&(this.isPointerScrubbing=!1,this.canvas.hasPointerCapture(t.pointerId)&&this.canvas.releasePointerCapture(t.pointerId))};handlePointerLeave=t=>{t.pointerType!=="touch"&&!this.isPointerScrubbing&&(this.highlightDistM=null,this.render(),this.onHoverDist?.(null,null))};findNearestSample(t){const e=this.samples;if(e.length===0)return null;let n=0,i=e.length-1;for(;n<i;){const r=n+i>>1;e[r].distM<t?n=r+1:i=r}return n>0&&Math.abs(e[n-1].distM-t)<Math.abs(e[n].distM-t)?e[n-1]:e[n]}render(){const t=this.ctx;if(t.clearRect(0,0,this.cssW,this.cssH),t.fillStyle="#ffffff",t.fillRect(0,0,this.cssW,this.cssH),this.samples.length<2){t.fillStyle="#f8fafc",t.fillRect(this.plotX,this.plotY,this.plotW,this.plotH),t.strokeStyle="#e2e8f0",t.strokeRect(this.plotX,this.plotY,this.plotW,this.plotH),t.font="600 12.5px 'Sarabun', system-ui, sans-serif",t.fillStyle="#64748b",t.textAlign="center",t.textBaseline="middle",t.fillText("ลากเส้นตัดขวาง A→B หรือวางเส้นทางบนแผนที่เพื่อแสดงกราฟความสูงและความลาดชัน",this.plotX+this.plotW*.5,this.plotY+this.plotH*.5);return}const e=Math.max(1,this.samples[this.samples.length-1].distM);let n=1/0,i=-1/0,r=0;for(const u of this.samples)u.elevation<n&&(n=u.elevation),u.elevation>i&&(i=u.elevation),u.slopeDeg>r&&(r=u.slopeDeg);const o=Math.max(0,Math.floor((n-15)/50)*50),a=Math.max(o+100,Math.ceil((i+20)/50)*50),l=a-o,c=r>42?60:45,d=u=>this.plotX+u/e*this.plotW,h=u=>this.plotY+(1-(u-o)/l)*this.plotH,f=u=>this.plotY+(1-Math.min(c,u)/c)*this.plotH;t.fillStyle="#f8fafc",t.fillRect(this.plotX,this.plotY,this.plotW,this.plotH);const p=l>300?100:50;t.save(),t.font="600 10px 'Sarabun', system-ui, sans-serif",t.textBaseline="middle";for(let u=o;u<=a;u+=p){const b=h(u);t.strokeStyle=u===o?"#94a3b8":"#e2e8f0",t.lineWidth=u===o?1.1:.9,t.beginPath(),t.moveTo(this.plotX,b),t.lineTo(this.plotX+this.plotW,b),t.stroke(),t.fillStyle="#475569",t.textAlign="right",t.fillText(`${u} ม.`,this.plotX-6,b)}const g=[0,15,22,c];for(const u of g){const b=f(u);t.fillStyle=u===22?"#dc2626":"#64748b",t.textAlign="left",t.fillText(`${u}°`,this.plotX+this.plotW+5,b)}const _=e>2600?500:e>1200?250:200;t.textAlign="center",t.textBaseline="top";for(let u=0;u<=e;u+=_){const b=d(u);t.strokeStyle="#e2e8f0",t.lineWidth=.85,t.beginPath(),t.moveTo(b,this.plotY),t.lineTo(b,this.plotY+this.plotH),t.stroke(),t.fillStyle="#475569",t.fillText(u===0?"0":`${u}`,b,this.plotY+this.plotH+5)}t.fillStyle="#64748b",t.textAlign="right",t.fillText("ระยะทาง (ม.)",this.plotX+this.plotW,this.plotY+this.plotH+15),t.restore(),t.save(),t.beginPath(),t.moveTo(d(this.samples[0].distM),this.plotY+this.plotH);for(const u of this.samples)t.lineTo(d(u.distM),h(u.elevation));t.lineTo(d(this.samples[this.samples.length-1].distM),this.plotY+this.plotH),t.closePath();const m=t.createLinearGradient(0,this.plotY,0,this.plotY+this.plotH);if(m.addColorStop(0,"rgba(180, 140, 96, 0.36)"),m.addColorStop(.65,"rgba(134, 188, 128, 0.24)"),m.addColorStop(1,"rgba(148, 163, 184, 0.14)"),t.fillStyle=m,t.fill(),t.restore(),r>=16){const u=f(22);t.save(),t.strokeStyle="rgba(220, 38, 38, 0.32)",t.lineWidth=1,t.setLineDash([4,4]),t.beginPath(),t.moveTo(this.plotX,u),t.lineTo(this.plotX+this.plotW,u),t.stroke(),t.restore()}t.save(),t.beginPath(),this.samples.forEach((u,b)=>{const T=d(u.distM),x=f(u.slopeDeg);b===0?t.moveTo(T,x):t.lineTo(T,x)}),t.strokeStyle="rgba(99, 102, 241, 0.55)",t.lineWidth=1.4,t.setLineDash([4,3]),t.stroke(),t.restore(),t.save(),t.lineCap="round",t.lineJoin="round",t.lineWidth=3.8;for(let u=0;u<this.samples.length-1;u++){const b=this.samples[u],T=this.samples[u+1],x=(b.slopeDeg+T.slopeDeg)*.5;t.beginPath(),t.moveTo(d(b.distM),h(b.elevation)),t.lineTo(d(T.distM),h(T.elevation)),t.strokeStyle=os(x),t.stroke()}if(t.restore(),t.strokeStyle="#cbd5e1",t.lineWidth=1,t.strokeRect(this.plotX,this.plotY,this.plotW,this.plotH),t.save(),t.font="800 10px 'Sarabun', system-ui, sans-serif",t.fillStyle="#7c3aed",t.textAlign="left",t.textBaseline="top",t.fillText("A",this.plotX+4,this.plotY+3),t.textAlign="right",t.fillText("B",this.plotX+this.plotW-4,this.plotY+3),t.restore(),this.highlightDistM!==null){const u=this.findNearestSample(this.highlightDistM);if(u){const b=d(u.distM),T=h(u.elevation),x=os(u.slopeDeg);t.save(),t.strokeStyle="#0f172a",t.lineWidth=1.2,t.setLineDash([3,3]),t.beginPath(),t.moveTo(b,this.plotY),t.lineTo(b,this.plotY+this.plotH),t.stroke(),t.setLineDash([]),t.beginPath(),t.arc(b,T,5.5,0,Math.PI*2),t.fillStyle="#f97316",t.fill(),t.strokeStyle="#ffffff",t.lineWidth=2,t.stroke();const P=u.slopeDeg<15?"ลาดน้อย":u.slopeDeg<=22?"ลาดปานกลาง":"ลาดชันสูง!",C=`ระยะ ${Math.round(u.distM)} ม. • สูง ${u.elevation.toFixed(1)} ม.`,A=`ความชัน ${u.slopeDeg.toFixed(1)}° (${u.slopePct.toFixed(0)}%) • ${P}`;t.font="700 10.5px 'Sarabun', system-ui, sans-serif";const E=t.measureText(C).width,v=t.measureText(A).width,y=Math.max(E,v)+18,w=38;let L=b+10;L+y>this.plotX+this.plotW-4&&(L=b-y-10),L=Math.max(this.plotX+4,Math.min(this.plotX+this.plotW-y-4,L));const D=Math.max(this.plotY+4,Math.min(this.plotY+this.plotH-w-4,T-w-6));t.fillStyle="rgba(15, 23, 42, 0.92)",t.strokeStyle=x,t.lineWidth=1.5,this.drawRoundedRect(t,L,D,y,w,6),t.fill(),t.stroke(),t.fillStyle="#f8fafc",t.textAlign="left",t.textBaseline="top",t.fillText(C,L+9,D+6),t.fillStyle=u.slopeDeg>22?"#fca5a5":u.slopeDeg>=15?"#fde68a":"#86efac",t.fillText(A,L+9,D+20),t.restore()}}}drawRoundedRect(t,e,n,i,r,o){t.beginPath(),t.moveTo(e+o,n),t.arcTo(e+i,n,e+i,n+r,o),t.arcTo(e+i,n+r,e,n+r,o),t.arcTo(e,n+r,e,n,o),t.arcTo(e,n,e+i,n,o),t.closePath()}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const da="172",Fi={ROTATE:0,DOLLY:1,PAN:2},Nn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hh=0,Ha=1,Gh=2,pc=1,Vh=2,mn=3,Bn=0,Ne=1,$e=2,Fn=0,ki=1,Ga=2,Va=3,Wa=4,Wh=5,ei=100,Xh=101,$h=102,Yh=103,qh=104,Zh=200,Kh=201,jh=202,Jh=203,po=204,mo=205,Qh=206,td=207,ed=208,nd=209,id=210,sd=211,rd=212,od=213,ad=214,go=0,_o=1,vo=2,Hi=3,yo=4,xo=5,Mo=6,So=7,mc=0,ld=1,cd=2,kn=0,hd=1,dd=2,ud=3,gc=4,fd=5,pd=6,md=7,_c=300,Gi=301,Vi=302,bo=303,To=304,Sr=306,Eo=1e3,gn=1001,wo=1002,nn=1003,gd=1004,ys=1005,an=1006,Rr=1007,ii=1008,xn=1009,vc=1010,yc=1011,hs=1012,ua=1013,ri=1014,_n=1015,ds=1016,fa=1017,pa=1018,Wi=1020,xc=35902,Mc=1021,Sc=1022,en=1023,bc=1024,Tc=1025,Oi=1026,Xi=1027,Ec=1028,ma=1029,wc=1030,ga=1031,_a=1033,Js=33776,Qs=33777,tr=33778,er=33779,Ao=35840,Co=35841,Ro=35842,Po=35843,Do=36196,Lo=37492,Io=37496,Uo=37808,No=37809,Fo=37810,ko=37811,Oo=37812,Bo=37813,zo=37814,Ho=37815,Go=37816,Vo=37817,Wo=37818,Xo=37819,$o=37820,Yo=37821,nr=36492,qo=36494,Zo=36495,Ac=36283,Ko=36284,jo=36285,Jo=36286,_d=3200,vd=3201,Cc=0,yd=1,Un="",Ue="srgb",$i="srgb-linear",dr="linear",te="srgb",di=7680,Xa=519,xd=512,Md=513,Sd=514,Rc=515,bd=516,Td=517,Ed=518,wd=519,Qo=35044,$a="300 es",vn=2e3,ur=2001;class li{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ir=Math.PI/180,ta=180/Math.PI;function On(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Te[s&255]+Te[s>>8&255]+Te[s>>16&255]+Te[s>>24&255]+"-"+Te[t&255]+Te[t>>8&255]+"-"+Te[t>>16&15|64]+Te[t>>24&255]+"-"+Te[e&63|128]+Te[e>>8&255]+"-"+Te[e>>16&255]+Te[e>>24&255]+Te[n&255]+Te[n>>8&255]+Te[n>>16&255]+Te[n>>24&255]).toLowerCase()}function Ot(s,t,e){return Math.max(t,Math.min(e,s))}function Ad(s,t){return(s%t+t)%t}function Pr(s,t,e){return(1-e)*s+e*t}function on(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ee(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Cd={DEG2RAD:ir};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ot(this.x,t.x,e.x),this.y=Ot(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ot(this.x,t,e),this.y=Ot(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ot(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nt{constructor(t,e,n,i,r,o,a,l,c){Nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){const d=this.elements;return d[0]=t,d[1]=i,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],f=n[2],p=n[5],g=n[8],_=i[0],m=i[3],u=i[6],b=i[1],T=i[4],x=i[7],P=i[2],C=i[5],A=i[8];return r[0]=o*_+a*b+l*P,r[3]=o*m+a*T+l*C,r[6]=o*u+a*x+l*A,r[1]=c*_+d*b+h*P,r[4]=c*m+d*T+h*C,r[7]=c*u+d*x+h*A,r[2]=f*_+p*b+g*P,r[5]=f*m+p*T+g*C,r[8]=f*u+p*x+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*r*d+n*a*l+i*r*c-i*o*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=d*o-a*c,f=a*l-d*r,p=c*r-o*l,g=e*h+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(i*c-d*n)*_,t[2]=(a*n-i*o)*_,t[3]=f*_,t[4]=(d*e-i*l)*_,t[5]=(i*r-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Dr.makeScale(t,e)),this}rotate(t){return this.premultiply(Dr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Dr=new Nt;function Pc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rd(){const s=fr("canvas");return s.style.display="block",s}const Ya={};function Pi(s){s in Ya||(Ya[s]=!0,console.warn(s))}function Pd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Dd(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ld(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const qa=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Za=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Id(){const s={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===te&&(i.r=yn(i.r),i.g=yn(i.g),i.b=yn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===te&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Un?dr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[$i]:{primaries:t,whitePoint:n,transfer:dr,toXYZ:qa,fromXYZ:Za,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:te,toXYZ:qa,fromXYZ:Za,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),s}const Yt=Id();function yn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Bi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ui;class Ud{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ui===void 0&&(ui=fr("canvas")),ui.width=t.width,ui.height=t.height;const n=ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=fr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=yn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yn(e[n]/255)*255):e[n]=yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nd=0;class Dc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=On(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Lr(i[o].image)):r.push(Lr(i[o]))}else r=Lr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Lr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ud.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fd=0;class Pe extends li{constructor(t=Pe.DEFAULT_IMAGE,e=Pe.DEFAULT_MAPPING,n=gn,i=gn,r=an,o=ii,a=en,l=xn,c=Pe.DEFAULT_ANISOTROPY,d=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=On(),this.name="",this.source=new Dc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Eo:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Eo:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=_c;Pe.DEFAULT_ANISOTROPY=1;class ce{constructor(t=0,e=0,n=0,i=1){ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],d=l[4],h=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],u=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,x=(p+1)/2,P=(u+1)/2,C=(d+f)/4,A=(h+_)/4,E=(g+m)/4;return T>x&&T>P?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=C/n,r=A/n):x>P?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=C/i,r=E/i):P<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(P),n=A/r,i=E/r),this.set(n,i,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(f-d)*(f-d));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-_)/b,this.z=(f-d)/b,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ot(this.x,t.x,e.x),this.y=Ot(this.y,t.y,e.y),this.z=Ot(this.z,t.z,e.z),this.w=Ot(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ot(this.x,t,e),this.y=Ot(this.y,t,e),this.z=Ot(this.z,t,e),this.w=Ot(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kd extends li{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Pe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Dc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class oi extends kd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Lc extends Pe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Od extends Pe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=nn,this.minFilter=nn,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ai{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==f||c!==p||d!==g){let m=1-a;const u=l*f+c*p+d*g+h*_,b=u>=0?1:-1,T=1-u*u;if(T>Number.EPSILON){const P=Math.sqrt(T),C=Math.atan2(P,u*b);m=Math.sin(m*C)/P,a=Math.sin(a*C)/P}const x=a*b;if(l=l*m+f*x,c=c*m+p*x,d=d*m+g*x,h=h*m+_*x,m===1-a){const P=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=P,c*=P,d*=P,h*=P}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+d*h+l*p-c*f,t[e+1]=l*g+d*f+c*h-a*p,t[e+2]=c*g+d*p+a*f-l*h,t[e+3]=d*g-a*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(i/2),h=a(r/2),f=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*d*h+c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h-f*p*g;break;case"YXZ":this._x=f*d*h+c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h+f*p*g;break;case"ZXY":this._x=f*d*h-c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h-f*p*g;break;case"ZYX":this._x=f*d*h-c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h+f*p*g;break;case"YZX":this._x=f*d*h+c*p*g,this._y=c*p*h+f*d*g,this._z=c*d*g-f*p*h,this._w=c*d*h-f*p*g;break;case"XZY":this._x=f*d*h-c*p*g,this._y=c*p*h-f*d*g,this._z=c*d*g+f*p*h,this._w=c*d*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],h=e[10],f=n+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>h){const p=2*Math.sqrt(1+n-a-h);this._w=(d-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ot(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+i*c-r*l,this._y=i*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-i*a,this._w=o*d-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-e)*d)/c,f=Math.sin(e*d)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ka.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ka.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),d=2*(a*e-r*i),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*d,this.y=n+l*d+a*c-r*h,this.z=i+l*h+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ot(this.x,t.x,e.x),this.y=Ot(this.y,t.y,e.y),this.z=Ot(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ot(this.x,t,e),this.y=Ot(this.y,t,e),this.z=Ot(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ir.copy(this).projectOnVector(t),this.sub(Ir)}reflect(t){return this.sub(Ir.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ot(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ir=new U,Ka=new ai;class us{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,je):je.fromBufferAttribute(r,o),je.applyMatrix4(t.matrixWorld),this.expandByPoint(je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xs.copy(n.boundingBox)),xs.applyMatrix4(t.matrixWorld),this.union(xs)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,je),je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ji),Ms.subVectors(this.max,ji),fi.subVectors(t.a,ji),pi.subVectors(t.b,ji),mi.subVectors(t.c,ji),bn.subVectors(pi,fi),Tn.subVectors(mi,pi),Wn.subVectors(fi,mi);let e=[0,-bn.z,bn.y,0,-Tn.z,Tn.y,0,-Wn.z,Wn.y,bn.z,0,-bn.x,Tn.z,0,-Tn.x,Wn.z,0,-Wn.x,-bn.y,bn.x,0,-Tn.y,Tn.x,0,-Wn.y,Wn.x,0];return!Ur(e,fi,pi,mi,Ms)||(e=[1,0,0,0,1,0,0,0,1],!Ur(e,fi,pi,mi,Ms))?!1:(Ss.crossVectors(bn,Tn),e=[Ss.x,Ss.y,Ss.z],Ur(e,fi,pi,mi,Ms))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const hn=[new U,new U,new U,new U,new U,new U,new U,new U],je=new U,xs=new us,fi=new U,pi=new U,mi=new U,bn=new U,Tn=new U,Wn=new U,ji=new U,Ms=new U,Ss=new U,Xn=new U;function Ur(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Xn.fromArray(s,r);const a=i.x*Math.abs(Xn.x)+i.y*Math.abs(Xn.y)+i.z*Math.abs(Xn.z),l=t.dot(Xn),c=e.dot(Xn),d=n.dot(Xn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const Bd=new us,Ji=new U,Nr=new U;class br{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Bd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ji.subVectors(t,this.center);const e=Ji.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ji,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ji.copy(t.center).add(Nr)),this.expandByPoint(Ji.copy(t.center).sub(Nr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const dn=new U,Fr=new U,bs=new U,En=new U,kr=new U,Ts=new U,Or=new U;class Tr{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dn.copy(this.origin).addScaledVector(this.direction,e),dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fr.copy(t).add(e).multiplyScalar(.5),bs.copy(e).sub(t).normalize(),En.copy(this.origin).sub(Fr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(bs),a=En.dot(this.direction),l=-En.dot(bs),c=En.lengthSq(),d=Math.abs(1-o*o);let h,f,p,g;if(d>0)if(h=o*l-a,f=o*a-l,g=r*d,h>=0)if(f>=-g)if(f<=g){const _=1/d;h*=_,f*=_,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Fr).addScaledVector(bs,f),p}intersectSphere(t,e){dn.subVectors(t.center,this.origin);const n=dn.dot(this.direction),i=dn.dot(dn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),d>=0?(r=(t.min.y-f.y)*d,o=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,o=(t.min.y-f.y)*d),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,dn)!==null}intersectTriangle(t,e,n,i,r){kr.subVectors(e,t),Ts.subVectors(n,t),Or.crossVectors(kr,Ts);let o=this.direction.dot(Or),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;En.subVectors(this.origin,t);const l=a*this.direction.dot(Ts.crossVectors(En,Ts));if(l<0)return null;const c=a*this.direction.dot(kr.cross(En));if(c<0||l+c>o)return null;const d=-a*En.dot(Or);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,i,r,o,a,l,c,d,h,f,p,g,_,m){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,d,h,f,p,g,_,m)}set(t,e,n,i,r,o,a,l,c,d,h,f,p,g,_,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=i,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=d,u[10]=h,u[14]=f,u[3]=p,u[7]=g,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/gi.setFromMatrixColumn(t,0).length(),r=1/gi.setFromMatrixColumn(t,1).length(),o=1/gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*d,p=o*h,g=a*d,_=a*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=p+g*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*d,p=l*h,g=c*d,_=c*h;e[0]=f+_*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=p*a-g,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*d,p=l*h,g=c*d,_=c*h;e[0]=f-_*a,e[4]=-o*h,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*d,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*d,p=o*h,g=a*d,_=a*h;e[0]=l*d,e[4]=g*c-p,e[8]=f*c+_,e[1]=l*h,e[5]=_*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*d,e[4]=_-f*h,e[8]=g*h+p,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=p*h+g,e[10]=f-_*h}else if(t.order==="XZY"){const f=o*l,p=o*c,g=a*l,_=a*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=f*h+_,e[5]=o*d,e[9]=p*h-g,e[2]=g*h-p,e[6]=a*d,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zd,t,Hd)}lookAt(t,e,n){const i=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),wn.crossVectors(n,ke),wn.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),wn.crossVectors(n,ke)),wn.normalize(),Es.crossVectors(ke,wn),i[0]=wn.x,i[4]=Es.x,i[8]=ke.x,i[1]=wn.y,i[5]=Es.y,i[9]=ke.y,i[2]=wn.z,i[6]=Es.z,i[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],u=n[14],b=n[3],T=n[7],x=n[11],P=n[15],C=i[0],A=i[4],E=i[8],v=i[12],y=i[1],w=i[5],L=i[9],D=i[13],O=i[2],W=i[6],H=i[10],X=i[14],B=i[3],J=i[7],nt=i[11],ut=i[15];return r[0]=o*C+a*y+l*O+c*B,r[4]=o*A+a*w+l*W+c*J,r[8]=o*E+a*L+l*H+c*nt,r[12]=o*v+a*D+l*X+c*ut,r[1]=d*C+h*y+f*O+p*B,r[5]=d*A+h*w+f*W+p*J,r[9]=d*E+h*L+f*H+p*nt,r[13]=d*v+h*D+f*X+p*ut,r[2]=g*C+_*y+m*O+u*B,r[6]=g*A+_*w+m*W+u*J,r[10]=g*E+_*L+m*H+u*nt,r[14]=g*v+_*D+m*X+u*ut,r[3]=b*C+T*y+x*O+P*B,r[7]=b*A+T*w+x*W+P*J,r[11]=b*E+T*L+x*H+P*nt,r[15]=b*v+T*D+x*X+P*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],h=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],u=t[15];return g*(+r*l*h-i*c*h-r*a*f+n*c*f+i*a*p-n*l*p)+_*(+e*l*p-e*c*f+r*o*f-i*o*p+i*c*d-r*l*d)+m*(+e*c*h-e*a*p-r*o*h+n*o*p+r*a*d-n*c*d)+u*(-i*a*d-e*l*h+e*a*f+i*o*h-n*o*f+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],u=t[15],b=h*m*c-_*f*c+_*l*p-a*m*p-h*l*u+a*f*u,T=g*f*c-d*m*c-g*l*p+o*m*p+d*l*u-o*f*u,x=d*_*c-g*h*c+g*a*p-o*_*p-d*a*u+o*h*u,P=g*h*l-d*_*l-g*a*f+o*_*f+d*a*m-o*h*m,C=e*b+n*T+i*x+r*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return t[0]=b*A,t[1]=(_*f*r-h*m*r-_*i*p+n*m*p+h*i*u-n*f*u)*A,t[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*u+n*l*u)*A,t[3]=(h*l*r-a*f*r-h*i*c+n*f*c+a*i*p-n*l*p)*A,t[4]=T*A,t[5]=(d*m*r-g*f*r+g*i*p-e*m*p-d*i*u+e*f*u)*A,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*u-e*l*u)*A,t[7]=(o*f*r-d*l*r+d*i*c-e*f*c-o*i*p+e*l*p)*A,t[8]=x*A,t[9]=(g*h*r-d*_*r-g*n*p+e*_*p+d*n*u-e*h*u)*A,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*u+e*a*u)*A,t[11]=(d*a*r-o*h*r-d*n*c+e*h*c+o*n*p-e*a*p)*A,t[12]=P*A,t[13]=(d*_*i-g*h*i+g*n*f-e*_*f-d*n*m+e*h*m)*A,t[14]=(g*a*i-o*_*i-g*n*l+e*_*l+o*n*m-e*a*m)*A,t[15]=(o*h*i-d*a*i+d*n*l-e*h*l-o*n*f+e*a*f)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,d*a+n,d*l-i*o,0,c*l-i*a,d*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,h=a+a,f=r*c,p=r*d,g=r*h,_=o*d,m=o*h,u=a*h,b=l*c,T=l*d,x=l*h,P=n.x,C=n.y,A=n.z;return i[0]=(1-(_+u))*P,i[1]=(p+x)*P,i[2]=(g-T)*P,i[3]=0,i[4]=(p-x)*C,i[5]=(1-(f+u))*C,i[6]=(m+b)*C,i[7]=0,i[8]=(g+T)*A,i[9]=(m-b)*A,i[10]=(1-(f+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=gi.set(i[0],i[1],i[2]).length();const o=gi.set(i[4],i[5],i[6]).length(),a=gi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Je.copy(this);const c=1/r,d=1/o,h=1/a;return Je.elements[0]*=c,Je.elements[1]*=c,Je.elements[2]*=c,Je.elements[4]*=d,Je.elements[5]*=d,Je.elements[6]*=d,Je.elements[8]*=h,Je.elements[9]*=h,Je.elements[10]*=h,e.setFromRotationMatrix(Je),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=vn){const l=this.elements,c=2*r/(e-t),d=2*r/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i);let p,g;if(a===vn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ur)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=vn){const l=this.elements,c=1/(e-t),d=1/(n-i),h=1/(o-r),f=(e+t)*c,p=(n+i)*d;let g,_;if(a===vn)g=(o+r)*h,_=-2*h;else if(a===ur)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const gi=new U,Je=new se,zd=new U(0,0,0),Hd=new U(1,1,1),wn=new U,Es=new U,ke=new U,ja=new se,Ja=new ai;class ln{constructor(t=0,e=0,n=0,i=ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],d=i[9],h=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ja.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ja,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ja.setFromEuler(this),this.setFromQuaternion(Ja,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ln.DEFAULT_ORDER="XYZ";class va{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Gd=0;const Qa=new U,_i=new ai,un=new se,ws=new U,Qi=new U,Vd=new U,Wd=new ai,tl=new U(1,0,0),el=new U(0,1,0),nl=new U(0,0,1),il={type:"added"},Xd={type:"removed"},vi={type:"childadded",child:null},Br={type:"childremoved",child:null};class ge extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ge.DEFAULT_UP.clone();const t=new U,e=new ln,n=new ai,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new se},normalMatrix:{value:new Nt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.multiply(_i),this}rotateOnWorldAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.premultiply(_i),this}rotateX(t){return this.rotateOnAxis(tl,t)}rotateY(t){return this.rotateOnAxis(el,t)}rotateZ(t){return this.rotateOnAxis(nl,t)}translateOnAxis(t,e){return Qa.copy(t).applyQuaternion(this.quaternion),this.position.add(Qa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tl,t)}translateY(t){return this.translateOnAxis(el,t)}translateZ(t){return this.translateOnAxis(nl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ws.copy(t):ws.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(Qi,ws,this.up):un.lookAt(ws,Qi,this.up),this.quaternion.setFromRotationMatrix(un),i&&(un.extractRotation(i.matrixWorld),_i.setFromRotationMatrix(un),this.quaternion.premultiply(_i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(il),vi.child=t,this.dispatchEvent(vi),vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xd),Br.child=t,this.dispatchEvent(Br),Br.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(il),vi.child=t,this.dispatchEvent(vi),vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,t,Vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),h=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ge.DEFAULT_UP=new U(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qe=new U,fn=new U,zr=new U,pn=new U,yi=new U,xi=new U,sl=new U,Hr=new U,Gr=new U,Vr=new U,Wr=new ce,Xr=new ce,$r=new ce;class Ye{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Qe.subVectors(t,e),i.cross(Qe);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Qe.subVectors(i,e),fn.subVectors(n,e),zr.subVectors(t,e);const o=Qe.dot(Qe),a=Qe.dot(fn),l=Qe.dot(zr),c=fn.dot(fn),d=fn.dot(zr),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(c*l-a*d)*f,g=(o*d-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pn.x),l.addScaledVector(o,pn.y),l.addScaledVector(a,pn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Wr.setScalar(0),Xr.setScalar(0),$r.setScalar(0),Wr.fromBufferAttribute(t,e),Xr.fromBufferAttribute(t,n),$r.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Wr,r.x),o.addScaledVector(Xr,r.y),o.addScaledVector($r,r.z),o}static isFrontFacing(t,e,n,i){return Qe.subVectors(n,e),fn.subVectors(t,e),Qe.cross(fn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qe.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Qe.cross(fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ye.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ye.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Ye.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Ye.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ye.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;yi.subVectors(i,n),xi.subVectors(r,n),Hr.subVectors(t,n);const l=yi.dot(Hr),c=xi.dot(Hr);if(l<=0&&c<=0)return e.copy(n);Gr.subVectors(t,i);const d=yi.dot(Gr),h=xi.dot(Gr);if(d>=0&&h<=d)return e.copy(i);const f=l*h-d*c;if(f<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(yi,o);Vr.subVectors(t,r);const p=yi.dot(Vr),g=xi.dot(Vr);if(g>=0&&p<=g)return e.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(xi,a);const m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return sl.subVectors(r,i),a=(h-d)/(h-d+(p-g)),e.copy(i).addScaledVector(sl,a);const u=1/(m+_+f);return o=_*u,a=f*u,e.copy(n).addScaledVector(yi,o).addScaledVector(xi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ic={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},As={h:0,s:0,l:0};function Yr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Yt.workingColorSpace){if(t=Ad(t,1),e=Ot(e,0,1),n=Ot(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Yr(o,r,t+1/3),this.g=Yr(o,r,t),this.b=Yr(o,r,t-1/3)}return Yt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){const n=Ic[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return Yt.fromWorkingColorSpace(Ee.copy(this),t),Math.round(Ot(Ee.r*255,0,255))*65536+Math.round(Ot(Ee.g*255,0,255))*256+Math.round(Ot(Ee.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Ee.copy(this),e);const n=Ee.r,i=Ee.g,r=Ee.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=Ue){Yt.fromWorkingColorSpace(Ee.copy(this),t);const e=Ee.r,n=Ee.g,i=Ee.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(As);const n=Pr(An.h,As.h,e),i=Pr(An.s,As.s,e),r=Pr(An.l,As.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ee=new Bt;Bt.NAMES=Ic;let $d=0;class ci extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=On(),this.name="",this.type="Material",this.blending=ki,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=po,this.blendDst=mo,this.blendEquation=ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==po&&(n.blendSrc=this.blendSrc),this.blendDst!==mo&&(n.blendDst=this.blendDst),this.blendEquation!==ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pn extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fe=new U,Cs=new ht;class qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qo,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cs.fromBufferAttribute(this,e),Cs.applyMatrix3(t),this.setXY(e,Cs.x,Cs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix3(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=on(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=on(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=on(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=on(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),r=ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qo&&(t.usage=this.usage),t}}class Uc extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Nc extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pe extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Yd=0;const Ge=new se,qr=new ge,Mi=new U,Oe=new us,ts=new us,ye=new U;class Se extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pc(t)?Nc:Uc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ge.makeRotationFromQuaternion(t),this.applyMatrix4(Ge),this}rotateX(t){return Ge.makeRotationX(t),this.applyMatrix4(Ge),this}rotateY(t){return Ge.makeRotationY(t),this.applyMatrix4(Ge),this}rotateZ(t){return Ge.makeRotationZ(t),this.applyMatrix4(Ge),this}translate(t,e,n){return Ge.makeTranslation(t,e,n),this.applyMatrix4(Ge),this}scale(t,e,n){return Ge.makeScale(t,e,n),this.applyMatrix4(Ge),this}lookAt(t){return qr.lookAt(t),qr.updateMatrix(),this.applyMatrix4(qr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pe(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Oe.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Oe.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Oe.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Oe.min),this.boundingBox.expandByPoint(Oe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new br);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Oe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ts.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(Oe.min,ts.min),Oe.expandByPoint(ye),ye.addVectors(Oe.max,ts.max),Oe.expandByPoint(ye)):(Oe.expandByPoint(ts.min),Oe.expandByPoint(ts.max))}Oe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ye.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ye));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)ye.fromBufferAttribute(a,c),l&&(Mi.fromBufferAttribute(t,c),ye.add(Mi)),i=Math.max(i,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new U,l[E]=new U;const c=new U,d=new U,h=new U,f=new ht,p=new ht,g=new ht,_=new U,m=new U;function u(E,v,y){c.fromBufferAttribute(n,E),d.fromBufferAttribute(n,v),h.fromBufferAttribute(n,y),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,v),g.fromBufferAttribute(r,y),d.sub(c),h.sub(c),p.sub(f),g.sub(f);const w=1/(p.x*g.y-g.x*p.y);isFinite(w)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(w),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(w),a[E].add(_),a[v].add(_),a[y].add(_),l[E].add(m),l[v].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,v=b.length;E<v;++E){const y=b[E],w=y.start,L=y.count;for(let D=w,O=w+L;D<O;D+=3)u(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const T=new U,x=new U,P=new U,C=new U;function A(E){P.fromBufferAttribute(i,E),C.copy(P);const v=a[E];T.copy(v),T.sub(P.multiplyScalar(P.dot(v))).normalize(),x.crossVectors(C,v);const w=x.dot(l[E])<0?-1:1;o.setXYZW(E,T.x,T.y,T.z,w)}for(let E=0,v=b.length;E<v;++E){const y=b[E],w=y.start,L=y.count;for(let D=w,O=w+L;D<O;D+=3)A(t.getX(D+0)),A(t.getX(D+1)),A(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,d=new U,h=new U;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,h=a.normalized,f=new c.constructor(l.length*d);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*d;for(let u=0;u<d;u++)f[g++]=c[p++]}return new qe(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){const f=c[d],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];d.push(p.toJSON(t.data))}d.length>0&&(i[l]=d,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(e))}const r=t.morphAttributes;for(const c in r){const d=[],h=r[c];for(let f=0,p=h.length;f<p;f++)d.push(h[f].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rl=new se,$n=new Tr,Rs=new br,ol=new U,Ps=new U,Ds=new U,Ls=new U,Zr=new U,Is=new U,al=new U,Us=new U;class qt extends ge{constructor(t=new Se,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Is.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],h=r[l];d!==0&&(Zr.fromBufferAttribute(h,t),o?Is.addScaledVector(Zr,d):Is.addScaledVector(Zr.sub(e),d))}e.add(Is)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere),Rs.applyMatrix4(r),$n.copy(t.ray).recast(t.near),!(Rs.containsPoint($n.origin)===!1&&($n.intersectSphere(Rs,ol)===null||$n.origin.distanceToSquared(ol)>(t.far-t.near)**2))&&(rl.copy(r).invert(),$n.copy(t.ray).applyMatrix4(rl),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$n)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],u=o[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,P=T;x<P;x+=3){const C=a.getX(x),A=a.getX(x+1),E=a.getX(x+2);i=Ns(this,u,t,n,c,d,h,C,A,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,u=_;m<u;m+=3){const b=a.getX(m),T=a.getX(m+1),x=a.getX(m+2);i=Ns(this,o,t,n,c,d,h,b,T,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const m=f[g],u=o[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=b,P=T;x<P;x+=3){const C=x,A=x+1,E=x+2;i=Ns(this,u,t,n,c,d,h,C,A,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,u=_;m<u;m+=3){const b=m,T=m+1,x=m+2;i=Ns(this,o,t,n,c,d,h,b,T,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function qd(s,t,e,n,i,r,o,a){let l;if(t.side===Ne?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Bn,a),l===null)return null;Us.copy(a),Us.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Us);return c<e.near||c>e.far?null:{distance:c,point:Us.clone(),object:s}}function Ns(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Ps),s.getVertexPosition(l,Ds),s.getVertexPosition(c,Ls);const d=qd(s,t,e,n,Ps,Ds,Ls,al);if(d){const h=new U;Ye.getBarycoord(al,Ps,Ds,Ls,h),i&&(d.uv=Ye.getInterpolatedAttribute(i,a,l,c,h,new ht)),r&&(d.uv1=Ye.getInterpolatedAttribute(r,a,l,c,h,new ht)),o&&(d.normal=Ye.getInterpolatedAttribute(o,a,l,c,h,new U),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new U,materialIndex:0};Ye.getNormal(Ps,Ds,Ls,f.normal),d.face=f,d.barycoord=h}return d}class fs extends Se{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(d,3)),this.setAttribute("uv",new pe(h,2));function g(_,m,u,b,T,x,P,C,A,E,v){const y=x/A,w=P/E,L=x/2,D=P/2,O=C/2,W=A+1,H=E+1;let X=0,B=0;const J=new U;for(let nt=0;nt<H;nt++){const ut=nt*w-D;for(let Mt=0;Mt<W;Mt++){const At=Mt*y-L;J[_]=At*b,J[m]=ut*T,J[u]=O,c.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[u]=C>0?1:-1,d.push(J.x,J.y,J.z),h.push(Mt/A),h.push(1-nt/E),X+=1}}for(let nt=0;nt<E;nt++)for(let ut=0;ut<A;ut++){const Mt=f+ut+W*nt,At=f+ut+W*(nt+1),Y=f+(ut+1)+W*(nt+1),tt=f+(ut+1)+W*nt;l.push(Mt,At,tt),l.push(At,Y,tt),B+=6}a.addGroup(p,B,v),p+=B,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Yi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Re(s){const t={};for(let e=0;e<s.length;e++){const n=Yi(s[e]);for(const i in n)t[i]=n[i]}return t}function Zd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Fc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}const Kd={clone:Yi,merge:Re};var jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=Jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yi(t.uniforms),this.uniformsGroups=Zd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class kc extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cn=new U,ll=new ht,cl=new ht;class Xe extends kc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ta*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-t/Cn.z)}getViewSize(t,e){return this.getViewBounds(t,ll,cl),e.subVectors(cl,ll)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ir*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Si=-90,bi=1;class Qd extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Xe(Si,bi,t,e);i.layers=this.layers,this.add(i);const r=new Xe(Si,bi,t,e);r.layers=this.layers,this.add(r);const o=new Xe(Si,bi,t,e);o.layers=this.layers,this.add(o);const a=new Xe(Si,bi,t,e);a.layers=this.layers,this.add(a);const l=new Xe(Si,bi,t,e);l.layers=this.layers,this.add(l);const c=new Xe(Si,bi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,d),t.setRenderTarget(h,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Oc extends Pe{constructor(t,e,n,i,r,o,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:Gi,super(t,e,n,i,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class tu extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Oc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new fs(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Fn});r.uniforms.tEquirect.value=e;const o=new qt(i,r),a=e.minFilter;return e.minFilter===ii&&(e.minFilter=an),new Qd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class eu extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class nu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qo,this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ce=new U;class pr{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=on(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=on(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=on(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=on(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),r=ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new pr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Bc extends ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ti;const es=new U,Ei=new U,wi=new U,Ai=new ht,ns=new ht,zc=new se,Fs=new U,is=new U,ks=new U,hl=new ht,Kr=new ht,dl=new ht;class ul extends ge{constructor(t=new Bc){if(super(),this.isSprite=!0,this.type="Sprite",Ti===void 0){Ti=new Se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nu(e,5);Ti.setIndex([0,1,2,0,2,3]),Ti.setAttribute("position",new pr(n,3,0,!1)),Ti.setAttribute("uv",new pr(n,2,3,!1))}this.geometry=Ti,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ei.setFromMatrixScale(this.matrixWorld),zc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ei.multiplyScalar(-wi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Os(Fs.set(-.5,-.5,0),wi,o,Ei,i,r),Os(is.set(.5,-.5,0),wi,o,Ei,i,r),Os(ks.set(.5,.5,0),wi,o,Ei,i,r),hl.set(0,0),Kr.set(1,0),dl.set(1,1);let a=t.ray.intersectTriangle(Fs,is,ks,!1,es);if(a===null&&(Os(is.set(-.5,.5,0),wi,o,Ei,i,r),Kr.set(0,1),a=t.ray.intersectTriangle(Fs,ks,is,!1,es),a===null))return;const l=t.ray.origin.distanceTo(es);l<t.near||l>t.far||e.push({distance:l,point:es.clone(),uv:Ye.getInterpolation(es,Fs,is,ks,hl,Kr,dl,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Os(s,t,e,n,i,r){Ai.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ns.x=r*Ai.x-i*Ai.y,ns.y=i*Ai.x+r*Ai.y):ns.copy(Ai),s.copy(t),s.x+=ns.x,s.y+=ns.y,s.applyMatrix4(zc)}const jr=new U,iu=new U,su=new Nt;class Dn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=jr.subVectors(n,e).cross(iu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(jr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||su.getNormalMatrix(t),i=this.coplanarPoint(jr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yn=new br,Bs=new U;class ya{constructor(t=new Dn,e=new Dn,n=new Dn,i=new Dn,r=new Dn,o=new Dn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],d=i[5],h=i[6],f=i[7],p=i[8],g=i[9],_=i[10],m=i[11],u=i[12],b=i[13],T=i[14],x=i[15];if(n[0].setComponents(l-r,f-c,m-p,x-u).normalize(),n[1].setComponents(l+r,f+c,m+p,x+u).normalize(),n[2].setComponents(l+o,f+d,m+g,x+b).normalize(),n[3].setComponents(l-o,f-d,m-g,x-b).normalize(),n[4].setComponents(l-a,f-h,m-_,x-T).normalize(),e===vn)n[5].setComponents(l+a,f+h,m+_,x+T).normalize();else if(e===ur)n[5].setComponents(a,h,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yn)}intersectsSprite(t){return Yn.center.set(0,0,0),Yn.radius=.7071067811865476,Yn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Bs.x=i.normal.x>0?t.max.x:t.min.x,Bs.y=i.normal.y>0?t.max.y:t.min.y,Bs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ea extends ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const mr=new U,gr=new U,fl=new se,ss=new Tr,zs=new br,Jr=new U,pl=new U;class Qr extends ge{constructor(t=new Se,e=new ea){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)mr.fromBufferAttribute(e,i-1),gr.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=mr.distanceTo(gr);t.setAttribute("lineDistance",new pe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(i),zs.radius+=r,t.ray.intersectsSphere(zs)===!1)return;fl.copy(i).invert(),ss.copy(t.ray).applyMatrix4(fl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){const u=d.getX(_),b=d.getX(_+1),T=Hs(this,t,ss,l,u,b);T&&e.push(T)}if(this.isLineLoop){const _=d.getX(g-1),m=d.getX(p),u=Hs(this,t,ss,l,_,m);u&&e.push(u)}}else{const p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){const u=Hs(this,t,ss,l,_,_+1);u&&e.push(u)}if(this.isLineLoop){const _=Hs(this,t,ss,l,g-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Hs(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(mr.fromBufferAttribute(o,i),gr.fromBufferAttribute(o,r),e.distanceSqToSegment(mr,gr,Jr,pl)>n)return;Jr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Jr);if(!(l<t.near||l>t.far))return{distance:l,point:pl.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}class tn extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}class ml extends Pe{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hc extends Pe{constructor(t,e,n,i,r,o,a,l,c,d=Oi){if(d!==Oi&&d!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Oi&&(n=ri),n===void 0&&d===Xi&&(n=Wi),super(null,i,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const d=n[i],f=n[i+1]-d,p=(o-d)/f;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ht:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,i=[],r=[],o=[],a=new U,l=new se;for(let p=0;p<=t;p++){const g=p/t;i[p]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const d=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ot(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(Ot(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Gc extends Mn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*d-p*h+this.aX,c=f*h+p*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ru extends Gc{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function xa(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,h){let f=(o-r)/c-(a-r)/(c+d)+(a-o)/d,p=(a-o)/d-(l-o)/(d+h)+(l-a)/h;f*=d,p*=d,i(o,a,f,p)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Gs=new U,to=new xa,eo=new xa,no=new xa;class Vc extends Mn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=i[(a-1)%r]:(Gs.subVectors(i[0],i[1]).add(i[0]),c=Gs);const h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?d=i[(a+2)%r]:(Gs.subVectors(i[r-1],i[r-2]).add(i[r-1]),d=Gs),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(d),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),to.initNonuniformCatmullRom(c.x,h.x,f.x,d.x,g,_,m),eo.initNonuniformCatmullRom(c.y,h.y,f.y,d.y,g,_,m),no.initNonuniformCatmullRom(c.z,h.z,f.z,d.z,g,_,m)}else this.curveType==="catmullrom"&&(to.initCatmullRom(c.x,h.x,f.x,d.x,this.tension),eo.initCatmullRom(c.y,h.y,f.y,d.y,this.tension),no.initCatmullRom(c.z,h.z,f.z,d.z,this.tension));return n.set(to.calc(l),eo.calc(l),no.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function gl(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function ou(s,t){const e=1-s;return e*e*t}function au(s,t){return 2*(1-s)*s*t}function lu(s,t){return s*s*t}function as(s,t,e,n){return ou(s,t)+au(s,e)+lu(s,n)}function cu(s,t){const e=1-s;return e*e*e*t}function hu(s,t){const e=1-s;return 3*e*e*s*t}function du(s,t){return 3*(1-s)*s*s*t}function uu(s,t){return s*s*s*t}function ls(s,t,e,n,i){return cu(s,t)+hu(s,e)+du(s,n)+uu(s,i)}class fu extends Mn{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ls(t,i.x,r.x,o.x,a.x),ls(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pu extends Mn{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ls(t,i.x,r.x,o.x,a.x),ls(t,i.y,r.y,o.y,a.y),ls(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class mu extends Mn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wc extends Mn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gu extends Mn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(as(t,i.x,r.x,o.x),as(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xc extends Mn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(as(t,i.x,r.x,o.x),as(t,i.y,r.y,o.y),as(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _u extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],d=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(gl(a,l.x,c.x,d.x,h.x),gl(a,l.y,c.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var vu=Object.freeze({__proto__:null,ArcCurve:ru,CatmullRomCurve3:Vc,CubicBezierCurve:fu,CubicBezierCurve3:pu,EllipseCurve:Gc,LineCurve:mu,LineCurve3:Wc,QuadraticBezierCurve:gu,QuadraticBezierCurve3:Xc,SplineCurve:_u});class Di extends Se{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const d=[],h=[],f=[],p=[];let g=0;const _=[],m=n/2;let u=0;b(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new pe(h,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(p,2));function b(){const x=new U,P=new U;let C=0;const A=(e-t)/n;for(let E=0;E<=r;E++){const v=[],y=E/r,w=y*(e-t)+t;for(let L=0;L<=i;L++){const D=L/i,O=D*l+a,W=Math.sin(O),H=Math.cos(O);P.x=w*W,P.y=-y*n+m,P.z=w*H,h.push(P.x,P.y,P.z),x.set(W,A,H).normalize(),f.push(x.x,x.y,x.z),p.push(D,1-y),v.push(g++)}_.push(v)}for(let E=0;E<i;E++)for(let v=0;v<r;v++){const y=_[v][E],w=_[v+1][E],L=_[v+1][E+1],D=_[v][E+1];(t>0||v!==0)&&(d.push(y,w,D),C+=3),(e>0||v!==r-1)&&(d.push(w,L,D),C+=3)}c.addGroup(u,C,0),u+=C}function T(x){const P=g,C=new ht,A=new U;let E=0;const v=x===!0?t:e,y=x===!0?1:-1;for(let L=1;L<=i;L++)h.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;const w=g;for(let L=0;L<=i;L++){const O=L/i*l+a,W=Math.cos(O),H=Math.sin(O);A.x=v*H,A.y=m*y,A.z=v*W,h.push(A.x,A.y,A.z),f.push(0,y,0),C.x=W*.5+.5,C.y=H*.5*y+.5,p.push(C.x,C.y),g++}for(let L=0;L<i;L++){const D=P+L,O=w+L;x===!0?d.push(O,O+1,D):d.push(O+1,O,D),E+=3}c.addGroup(u,E,x===!0?1:2),u+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class si extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,d=l+1,h=t/a,f=e/l,p=[],g=[],_=[],m=[];for(let u=0;u<d;u++){const b=u*f-o;for(let T=0;T<c;T++){const x=T*h-r;g.push(x,-b,0),_.push(0,0,1),m.push(T/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<a;b++){const T=b+c*u,x=b+c*(u+1),P=b+1+c*(u+1),C=b+1+c*u;p.push(T,x,C),p.push(x,P,C)}this.setIndex(p),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(_,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.width,t.height,t.widthSegments,t.heightSegments)}}class _r extends Se{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],d=[];let h=t;const f=(e-t)/i,p=new U,g=new ht;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const u=r+m/n*o;p.x=h*Math.cos(u),p.y=h*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,d.push(g.x,g.y)}h+=f}for(let _=0;_<i;_++){const m=_*(n+1);for(let u=0;u<n;u++){const b=u+m,T=b,x=b+n+1,P=b+n+2,C=b+1;a.push(T,x,C),a.push(x,P,C)}}this.setIndex(a),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ln extends Se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],h=new U,f=new U,p=[],g=[],_=[],m=[];for(let u=0;u<=n;u++){const b=[],T=u/n;let x=0;u===0&&o===0?x=.5/e:u===n&&l===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){const C=P/e;h.x=-t*Math.cos(i+C*r)*Math.sin(o+T*a),h.y=t*Math.cos(o+T*a),h.z=t*Math.sin(i+C*r)*Math.sin(o+T*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(C+x,1-T),b.push(c++)}d.push(b)}for(let u=0;u<n;u++)for(let b=0;b<e;b++){const T=d[u][b+1],x=d[u][b],P=d[u+1][b],C=d[u+1][b+1];(u!==0||o>0)&&p.push(T,x,C),(u!==n-1||l<Math.PI)&&p.push(x,P,C)}this.setIndex(p),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(_,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vr extends Se{constructor(t=new Xc(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new U,l=new U,c=new ht;let d=new U;const h=[],f=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new pe(h,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(p,2));function _(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),b(),u()}function m(T){d=t.getPointAt(T/e,d);const x=o.normals[T],P=o.binormals[T];for(let C=0;C<=i;C++){const A=C/i*Math.PI*2,E=Math.sin(A),v=-Math.cos(A);l.x=v*x.x+E*P.x,l.y=v*x.y+E*P.y,l.z=v*x.z+E*P.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,h.push(a.x,a.y,a.z)}}function u(){for(let T=1;T<=e;T++)for(let x=1;x<=i;x++){const P=(i+1)*(T-1)+(x-1),C=(i+1)*T+(x-1),A=(i+1)*T+x,E=(i+1)*(T-1)+x;g.push(P,C,E),g.push(C,A,E)}}function b(){for(let T=0;T<=e;T++)for(let x=0;x<=i;x++)c.x=T/e,c.y=x/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new vr(new vu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ve extends ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yu extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class xu extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $c extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Mu extends $c{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const io=new se,_l=new U,vl=new U;class Su{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ya,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;_l.setFromMatrixPosition(t.matrixWorld),e.position.copy(_l),vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vl),e.updateMatrixWorld(),io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(io),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(io)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Yc extends kc{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class bu extends Su{constructor(){super(new Yc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yl extends $c{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new bu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Tu extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}const xl=new se;class Eu{constructor(t,e,n=0,i=1/0){this.ray=new Tr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xl),this}intersectObject(t,e=!0,n=[]){return na(t,this,n,e),n.sort(Ml),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)na(t[i],this,n,e);return n.sort(Ml),n}}function Ml(s,t){return s.distance-t.distance}function na(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)na(r[o],t,e,!0)}}class Sl{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ot(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ot(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class wu extends li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function bl(s,t,e,n){const i=Au(n);switch(e){case Mc:return s*t;case bc:return s*t;case Tc:return s*t*2;case Ec:return s*t/i.components*i.byteLength;case ma:return s*t/i.components*i.byteLength;case wc:return s*t*2/i.components*i.byteLength;case ga:return s*t*2/i.components*i.byteLength;case Sc:return s*t*3/i.components*i.byteLength;case en:return s*t*4/i.components*i.byteLength;case _a:return s*t*4/i.components*i.byteLength;case Js:case Qs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case tr:case er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Co:case Po:return Math.max(s,16)*Math.max(t,8)/4;case Ao:case Ro:return Math.max(s,8)*Math.max(t,8)/2;case Do:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Io:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ko:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Oo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case zo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case $o:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case nr:case qo:case Zo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ac:case Ko:return Math.ceil(s/4)*Math.ceil(t/4)*8;case jo:case Jo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Au(s){switch(s){case xn:case vc:return{byteLength:1,components:1};case hs:case yc:case ds:return{byteLength:2,components:1};case fa:case pa:return{byteLength:2,components:4};case ri:case ua:case _n:return{byteLength:4,components:1};case xc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:da}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=da);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qc(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Cu(s){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];s.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Ru=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pu=`#ifdef USE_ALPHAHASH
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
#endif`,Du=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nu=`#ifdef USE_AOMAP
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
#endif`,Fu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ku=`#ifdef USE_BATCHING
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
#endif`,Ou=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gu=`#ifdef USE_IRIDESCENCE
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
#endif`,Vu=`#ifdef USE_BUMPMAP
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
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ju=`#define PI 3.141592653589793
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
} // validated`,Qu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tf=`vec3 transformedNormal = objectNormal;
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
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,of="gl_FragColor = linearToOutputTexel( gl_FragColor );",af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_f=`#ifdef USE_GRADIENTMAP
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
}`,vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mf=`uniform bool receiveShadow;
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
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ef=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Af=`PhysicalMaterial material;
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
#endif`,Cf=`struct PhysicalMaterial {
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
}`,Rf=`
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
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,If=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bf=`#if defined( USE_POINTS_UV )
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
#endif`,zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xf=`#ifdef USE_MORPHTARGETS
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
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jf=`#ifdef USE_NORMALMAP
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
#endif`,Qf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pp=`float getShadowMask() {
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
}`,mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,_p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bp=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pp=`uniform sampler2D t2D;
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`#include <common>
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
}`,Fp=`#if DEPTH_PACKING == 3200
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
}`,kp=`#define DISTANCE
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
}`,Op=`#define DISTANCE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`uniform float scale;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#define LAMBERT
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
}`,$p=`#define LAMBERT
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
}`,Yp=`#define MATCAP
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
}`,qp=`#define MATCAP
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
}`,Zp=`#define NORMAL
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
}`,Kp=`#define NORMAL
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
}`,jp=`#define PHONG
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
}`,Jp=`#define PHONG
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
}`,Qp=`#define STANDARD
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
}`,tm=`#define STANDARD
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
}`,em=`#define TOON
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
}`,nm=`#define TOON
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
}`,im=`uniform float size;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,om=`uniform vec3 color;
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
}`,am=`uniform float rotation;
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
}`,lm=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Ru,alphahash_pars_fragment:Pu,alphamap_fragment:Du,alphamap_pars_fragment:Lu,alphatest_fragment:Iu,alphatest_pars_fragment:Uu,aomap_fragment:Nu,aomap_pars_fragment:Fu,batching_pars_vertex:ku,batching_vertex:Ou,begin_vertex:Bu,beginnormal_vertex:zu,bsdfs:Hu,iridescence_fragment:Gu,bumpmap_pars_fragment:Vu,clipping_planes_fragment:Wu,clipping_planes_pars_fragment:Xu,clipping_planes_pars_vertex:$u,clipping_planes_vertex:Yu,color_fragment:qu,color_pars_fragment:Zu,color_pars_vertex:Ku,color_vertex:ju,common:Ju,cube_uv_reflection_fragment:Qu,defaultnormal_vertex:tf,displacementmap_pars_vertex:ef,displacementmap_vertex:nf,emissivemap_fragment:sf,emissivemap_pars_fragment:rf,colorspace_fragment:of,colorspace_pars_fragment:af,envmap_fragment:lf,envmap_common_pars_fragment:cf,envmap_pars_fragment:hf,envmap_pars_vertex:df,envmap_physical_pars_fragment:Sf,envmap_vertex:uf,fog_vertex:ff,fog_pars_vertex:pf,fog_fragment:mf,fog_pars_fragment:gf,gradientmap_pars_fragment:_f,lightmap_pars_fragment:vf,lights_lambert_fragment:yf,lights_lambert_pars_fragment:xf,lights_pars_begin:Mf,lights_toon_fragment:bf,lights_toon_pars_fragment:Tf,lights_phong_fragment:Ef,lights_phong_pars_fragment:wf,lights_physical_fragment:Af,lights_physical_pars_fragment:Cf,lights_fragment_begin:Rf,lights_fragment_maps:Pf,lights_fragment_end:Df,logdepthbuf_fragment:Lf,logdepthbuf_pars_fragment:If,logdepthbuf_pars_vertex:Uf,logdepthbuf_vertex:Nf,map_fragment:Ff,map_pars_fragment:kf,map_particle_fragment:Of,map_particle_pars_fragment:Bf,metalnessmap_fragment:zf,metalnessmap_pars_fragment:Hf,morphinstance_vertex:Gf,morphcolor_vertex:Vf,morphnormal_vertex:Wf,morphtarget_pars_vertex:Xf,morphtarget_vertex:$f,normal_fragment_begin:Yf,normal_fragment_maps:qf,normal_pars_fragment:Zf,normal_pars_vertex:Kf,normal_vertex:jf,normalmap_pars_fragment:Jf,clearcoat_normal_fragment_begin:Qf,clearcoat_normal_fragment_maps:tp,clearcoat_pars_fragment:ep,iridescence_pars_fragment:np,opaque_fragment:ip,packing:sp,premultiplied_alpha_fragment:rp,project_vertex:op,dithering_fragment:ap,dithering_pars_fragment:lp,roughnessmap_fragment:cp,roughnessmap_pars_fragment:hp,shadowmap_pars_fragment:dp,shadowmap_pars_vertex:up,shadowmap_vertex:fp,shadowmask_pars_fragment:pp,skinbase_vertex:mp,skinning_pars_vertex:gp,skinning_vertex:_p,skinnormal_vertex:vp,specularmap_fragment:yp,specularmap_pars_fragment:xp,tonemapping_fragment:Mp,tonemapping_pars_fragment:Sp,transmission_fragment:bp,transmission_pars_fragment:Tp,uv_pars_fragment:Ep,uv_pars_vertex:wp,uv_vertex:Ap,worldpos_vertex:Cp,background_vert:Rp,background_frag:Pp,backgroundCube_vert:Dp,backgroundCube_frag:Lp,cube_vert:Ip,cube_frag:Up,depth_vert:Np,depth_frag:Fp,distanceRGBA_vert:kp,distanceRGBA_frag:Op,equirect_vert:Bp,equirect_frag:zp,linedashed_vert:Hp,linedashed_frag:Gp,meshbasic_vert:Vp,meshbasic_frag:Wp,meshlambert_vert:Xp,meshlambert_frag:$p,meshmatcap_vert:Yp,meshmatcap_frag:qp,meshnormal_vert:Zp,meshnormal_frag:Kp,meshphong_vert:jp,meshphong_frag:Jp,meshphysical_vert:Qp,meshphysical_frag:tm,meshtoon_vert:em,meshtoon_frag:nm,points_vert:im,points_frag:sm,shadow_vert:rm,shadow_frag:om,sprite_vert:am,sprite_frag:lm},rt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},rn={basic:{uniforms:Re([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Re([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Re([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Re([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Re([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Re([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Re([rt.points,rt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Re([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Re([rt.common,rt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Re([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Re([rt.sprite,rt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Re([rt.common,rt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Re([rt.lights,rt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};rn.physical={uniforms:Re([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const Vs={r:0,b:0,g:0},qn=new ln,cm=new se;function hm(s,t,e,n,i,r,o){const a=new Bt(0);let l=r===!0?0:1,c,d,h=null,f=0,p=null;function g(T){let x=T.isScene===!0?T.background:null;return x&&x.isTexture&&(x=(T.backgroundBlurriness>0?e:t).get(x)),x}function _(T){let x=!1;const P=g(T);P===null?u(a,l):P&&P.isColor&&(u(P,1),x=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(T,x){const P=g(x);P&&(P.isCubeTexture||P.mapping===Sr)?(d===void 0&&(d=new qt(new fs(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Yi(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),qn.copy(x.backgroundRotation),qn.x*=-1,qn.y*=-1,qn.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(qn.y*=-1,qn.z*=-1),d.material.uniforms.envMap.value=P,d.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(cm.makeRotationFromEuler(qn)),d.material.toneMapped=Yt.getTransfer(P.colorSpace)!==te,(h!==P||f!==P.version||p!==s.toneMapping)&&(d.material.needsUpdate=!0,h=P,f=P.version,p=s.toneMapping),d.layers.enableAll(),T.unshift(d,d.geometry,d.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new qt(new si(2,2),new zn({name:"BackgroundMaterial",uniforms:Yi(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(P.colorSpace)!==te,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(h!==P||f!==P.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=P,f=P.version,p=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function u(T,x){T.getRGB(Vs,Fc(s)),n.buffers.color.setClear(Vs.r,Vs.g,Vs.b,x,o)}function b(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(T,x=1){a.set(T),l=x,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,u(a,l)},render:_,addToRenderList:m,dispose:b}}function dm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(y,w,L,D,O){let W=!1;const H=h(D,L,w);r!==H&&(r=H,c(r.object)),W=p(y,D,L,O),W&&g(y,D,L,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(y,w,L,D),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function d(y){return s.deleteVertexArray(y)}function h(y,w,L){const D=L.wireframe===!0;let O=n[y.id];O===void 0&&(O={},n[y.id]=O);let W=O[w.id];W===void 0&&(W={},O[w.id]=W);let H=W[D];return H===void 0&&(H=f(l()),W[D]=H),H}function f(y){const w=[],L=[],D=[];for(let O=0;O<e;O++)w[O]=0,L[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:D,object:y,attributes:{},index:null}}function p(y,w,L,D){const O=r.attributes,W=w.attributes;let H=0;const X=L.getAttributes();for(const B in X)if(X[B].location>=0){const nt=O[B];let ut=W[B];if(ut===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor)),nt===void 0||nt.attribute!==ut||ut&&nt.data!==ut.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function g(y,w,L,D){const O={},W=w.attributes;let H=0;const X=L.getAttributes();for(const B in X)if(X[B].location>=0){let nt=W[B];nt===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor));const ut={};ut.attribute=nt,nt&&nt.data&&(ut.data=nt.data),O[B]=ut,H++}r.attributes=O,r.attributesNum=H,r.index=D}function _(){const y=r.newAttributes;for(let w=0,L=y.length;w<L;w++)y[w]=0}function m(y){u(y,0)}function u(y,w){const L=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;L[y]=1,D[y]===0&&(s.enableVertexAttribArray(y),D[y]=1),O[y]!==w&&(s.vertexAttribDivisor(y,w),O[y]=w)}function b(){const y=r.newAttributes,w=r.enabledAttributes;for(let L=0,D=w.length;L<D;L++)w[L]!==y[L]&&(s.disableVertexAttribArray(L),w[L]=0)}function T(y,w,L,D,O,W,H){H===!0?s.vertexAttribIPointer(y,w,L,O,W):s.vertexAttribPointer(y,w,L,D,O,W)}function x(y,w,L,D){_();const O=D.attributes,W=L.getAttributes(),H=w.defaultAttributeValues;for(const X in W){const B=W[X];if(B.location>=0){let J=O[X];if(J===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){const nt=J.normalized,ut=J.itemSize,Mt=t.get(J);if(Mt===void 0)continue;const At=Mt.buffer,Y=Mt.type,tt=Mt.bytesPerElement,it=Y===s.INT||Y===s.UNSIGNED_INT||J.gpuType===ua;if(J.isInterleavedBufferAttribute){const st=J.data,Tt=st.stride,wt=J.offset;if(st.isInstancedInterleavedBuffer){for(let Lt=0;Lt<B.locationSize;Lt++)u(B.location+Lt,st.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Lt=0;Lt<B.locationSize;Lt++)m(B.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,At);for(let Lt=0;Lt<B.locationSize;Lt++)T(B.location+Lt,ut/B.locationSize,Y,nt,Tt*tt,(wt+ut/B.locationSize*Lt)*tt,it)}else{if(J.isInstancedBufferAttribute){for(let st=0;st<B.locationSize;st++)u(B.location+st,J.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let st=0;st<B.locationSize;st++)m(B.location+st);s.bindBuffer(s.ARRAY_BUFFER,At);for(let st=0;st<B.locationSize;st++)T(B.location+st,ut/B.locationSize,Y,nt,ut*tt,ut/B.locationSize*st*tt,it)}}else if(H!==void 0){const nt=H[X];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(B.location,nt);break;case 3:s.vertexAttrib3fv(B.location,nt);break;case 4:s.vertexAttrib4fv(B.location,nt);break;default:s.vertexAttrib1fv(B.location,nt)}}}}b()}function P(){E();for(const y in n){const w=n[y];for(const L in w){const D=w[L];for(const O in D)d(D[O].object),delete D[O];delete w[L]}delete n[y]}}function C(y){if(n[y.id]===void 0)return;const w=n[y.id];for(const L in w){const D=w[L];for(const O in D)d(D[O].object),delete D[O];delete w[L]}delete n[y.id]}function A(y){for(const w in n){const L=n[w];if(L[y.id]===void 0)continue;const D=L[y.id];for(const O in D)d(D[O].object),delete D[O];delete L[y.id]}}function E(){v(),o=!0,r!==i&&(r=i,c(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:v,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function um(s,t,e){let n;function i(c){n=c}function r(c,d){s.drawArrays(n,c,d),e.update(d,n,1)}function o(c,d,h){h!==0&&(s.drawArraysInstanced(n,c,d,h),e.update(d,n,h))}function a(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];e.update(p,n,1)}function l(c,d,h,f){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],d[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,d,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=d[_]*f[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fm(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==en&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const E=A===ds&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==xn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==_n&&!E)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),u=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:x,vertexTextures:P,maxSamples:C}}function pm(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Dn,a=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=d(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,u=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?d(null):c();else{const b=r?0:n,T=b*4;let x=u.clippingState||null;l.value=x,x=d(g,f,T,p);for(let P=0;P!==T;++P)x[P]=e[P];u.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,f,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const u=p+_*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<u)&&(m=new Float32Array(u));for(let T=0,x=p;T!==_;++T,x+=4)o.copy(h[T]).applyMatrix4(b,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function mm(s){let t=new WeakMap;function e(o,a){return a===bo?o.mapping=Gi:a===To&&(o.mapping=Vi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===bo||a===To)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new tu(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Li=4,Tl=[.125,.215,.35,.446,.526,.582],ni=20,so=new Yc,El=new Bt;let ro=null,oo=0,ao=0,lo=!1;const Jn=(1+Math.sqrt(5))/2,Ci=1/Jn,wl=[new U(-Jn,Ci,0),new U(Jn,Ci,0),new U(-Ci,0,Jn),new U(Ci,0,Jn),new U(0,Jn,-Ci),new U(0,Jn,Ci),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Al{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ro=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ro,oo,ao),this._renderer.xr.enabled=lo,t.scissorTest=!1,Ws(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gi||t.mapping===Vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ro=this._renderer.getRenderTarget(),oo=this._renderer.getActiveCubeFace(),ao=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:an,minFilter:an,generateMipmaps:!1,type:ds,format:en,colorSpace:$i,depthBuffer:!1},i=Cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gm(r)),this._blurMaterial=_m(r,t,e)}return i}_compileMaterial(t){const e=new qt(this._lodPlanes[0],t);this._renderer.compile(e,so)}_sceneToCubeUV(t,e,n,i){const a=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(El),d.toneMapping=kn,d.autoClear=!1;const p=new Pn({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new qt(new fs,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(El),_=!0);for(let u=0;u<6;u++){const b=u%3;b===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):b===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));const T=this._cubeSize;Ws(i,b*T,u>2?T:0,T,T),d.setRenderTarget(i),_&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=f,d.autoClear=h,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Gi||t.mapping===Vi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Ws(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,so)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wl[(i-r-1)%wl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new qt(this._lodPlanes[i],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ni-1),_=r/g,m=isFinite(r)?1+Math.floor(d*_):ni;m>ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ni}`);const u=[];let b=0;for(let A=0;A<ni;++A){const E=A/_,v=Math.exp(-E*E/2);u.push(v),A===0?b+=v:A<m&&(b+=2*v)}for(let A=0;A<u.length;A++)u[A]=u[A]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:T}=this;f.dTheta.value=g,f.mipInt.value=T-n;const x=this._sizeLods[i],P=3*x*(i>T-Li?i-T+Li:0),C=4*(this._cubeSize-x);Ws(e,P,C,3*x,2*x),l.setRenderTarget(e),l.render(h,so)}}function gm(s){const t=[],e=[],n=[];let i=s;const r=s-Li+1+Tl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let l=1/a;o>s-Li?l=Tl[o-s+Li-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,_=3,m=2,u=1,b=new Float32Array(_*g*p),T=new Float32Array(m*g*p),x=new Float32Array(u*g*p);for(let C=0;C<p;C++){const A=C%3*2/3-1,E=C>2?0:-1,v=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];b.set(v,_*g*C),T.set(f,m*g*C);const y=[C,C,C,C,C,C];x.set(y,u*g*C)}const P=new Se;P.setAttribute("position",new qe(b,_)),P.setAttribute("uv",new qe(T,m)),P.setAttribute("faceIndex",new qe(x,u)),t.push(P),i>Li&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cl(s,t,e){const n=new oi(s,t,e);return n.texture.mapping=Sr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ws(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function _m(s,t,e){const n=new Float32Array(ni),i=new U(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ma(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Rl(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ma(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Pl(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ma(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Ma(){return`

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
	`}function vm(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===bo||l===To,d=l===Gi||l===Vi;if(c||d){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Al(s)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&i(p)?(e===null&&(e=new Al(s)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ym(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Pi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function xm(s,t,e,n){const i={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const p in f)t.update(f[p],s.ARRAY_BUFFER)}function c(h){const f=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const b=p.array;_=p.version;for(let T=0,x=b.length;T<x;T+=3){const P=b[T+0],C=b[T+1],A=b[T+2];f.push(P,C,C,A,A,P)}}else if(g!==void 0){const b=g.array;_=g.version;for(let T=0,x=b.length/3-1;T<x;T+=3){const P=T+0,C=T+1,A=T+2;f.push(P,C,C,A,A,P)}}else return;const m=new(Pc(f)?Nc:Uc)(f,1);m.version=_;const u=r.get(h);u&&t.remove(u),r.set(h,m)}function d(h){const f=r.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Mm(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function d(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function h(f,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/o,p[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let u=0;for(let b=0;b<g;b++)u+=p[b]*_[b];e.update(u,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Sm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function bm(s,t,e){const n=new WeakMap,i=new ce;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let y=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var p=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let P=a.attributes.position.count*x,C=1;P>t.maxTextureSize&&(C=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const A=new Float32Array(P*C*4*h),E=new Lc(A,P,C,h);E.type=_n,E.needsUpdate=!0;const v=x*4;for(let w=0;w<h;w++){const L=u[w],D=b[w],O=T[w],W=P*C*4*w;for(let H=0;H<L.count;H++){const X=H*v;g===!0&&(i.fromBufferAttribute(L,H),A[W+X+0]=i.x,A[W+X+1]=i.y,A[W+X+2]=i.z,A[W+X+3]=0),_===!0&&(i.fromBufferAttribute(D,H),A[W+X+4]=i.x,A[W+X+5]=i.y,A[W+X+6]=i.z,A[W+X+7]=0),m===!0&&(i.fromBufferAttribute(O,H),A[W+X+8]=i.x,A[W+X+9]=i.y,A[W+X+10]=i.z,A[W+X+11]=O.itemSize===4?i.w:1)}}f={count:h,texture:E,size:new ht(P,C)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Tm(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,h=t.get(l,d);if(i.get(h)!==c&&(t.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Zc=new Pe,Dl=new Hc(1,1),Kc=new Lc,jc=new Od,Jc=new Oc,Ll=[],Il=[],Ul=new Float32Array(16),Nl=new Float32Array(9),Fl=new Float32Array(4);function qi(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Ll[i];if(r===void 0&&(r=new Float32Array(i),Ll[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function _e(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ve(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Er(s,t){let e=Il[t];e===void 0&&(e=new Int32Array(t),Il[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Em(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function wm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2fv(this.addr,t),ve(e,t)}}function Am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;s.uniform3fv(this.addr,t),ve(e,t)}}function Cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4fv(this.addr,t),ve(e,t)}}function Rm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,n))return;Fl.set(n),s.uniformMatrix2fv(this.addr,!1,Fl),ve(e,n)}}function Pm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,n))return;Nl.set(n),s.uniformMatrix3fv(this.addr,!1,Nl),ve(e,n)}}function Dm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,n))return;Ul.set(n),s.uniformMatrix4fv(this.addr,!1,Ul),ve(e,n)}}function Lm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Im(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2iv(this.addr,t),ve(e,t)}}function Um(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;s.uniform3iv(this.addr,t),ve(e,t)}}function Nm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4iv(this.addr,t),ve(e,t)}}function Fm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function km(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;s.uniform2uiv(this.addr,t),ve(e,t)}}function Om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;s.uniform3uiv(this.addr,t),ve(e,t)}}function Bm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;s.uniform4uiv(this.addr,t),ve(e,t)}}function zm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Dl.compareFunction=Rc,r=Dl):r=Zc,e.setTexture2D(t||r,i)}function Hm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||jc,i)}function Gm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Jc,i)}function Vm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Kc,i)}function Wm(s){switch(s){case 5126:return Em;case 35664:return wm;case 35665:return Am;case 35666:return Cm;case 35674:return Rm;case 35675:return Pm;case 35676:return Dm;case 5124:case 35670:return Lm;case 35667:case 35671:return Im;case 35668:case 35672:return Um;case 35669:case 35673:return Nm;case 5125:return Fm;case 36294:return km;case 36295:return Om;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Vm}}function Xm(s,t){s.uniform1fv(this.addr,t)}function $m(s,t){const e=qi(t,this.size,2);s.uniform2fv(this.addr,e)}function Ym(s,t){const e=qi(t,this.size,3);s.uniform3fv(this.addr,e)}function qm(s,t){const e=qi(t,this.size,4);s.uniform4fv(this.addr,e)}function Zm(s,t){const e=qi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Km(s,t){const e=qi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function jm(s,t){const e=qi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Jm(s,t){s.uniform1iv(this.addr,t)}function Qm(s,t){s.uniform2iv(this.addr,t)}function tg(s,t){s.uniform3iv(this.addr,t)}function eg(s,t){s.uniform4iv(this.addr,t)}function ng(s,t){s.uniform1uiv(this.addr,t)}function ig(s,t){s.uniform2uiv(this.addr,t)}function sg(s,t){s.uniform3uiv(this.addr,t)}function rg(s,t){s.uniform4uiv(this.addr,t)}function og(s,t,e){const n=this.cache,i=t.length,r=Er(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Zc,r[o])}function ag(s,t,e){const n=this.cache,i=t.length,r=Er(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||jc,r[o])}function lg(s,t,e){const n=this.cache,i=t.length,r=Er(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Jc,r[o])}function cg(s,t,e){const n=this.cache,i=t.length,r=Er(e,i);_e(n,r)||(s.uniform1iv(this.addr,r),ve(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Kc,r[o])}function hg(s){switch(s){case 5126:return Xm;case 35664:return $m;case 35665:return Ym;case 35666:return qm;case 35674:return Zm;case 35675:return Km;case 35676:return jm;case 5124:case 35670:return Jm;case 35667:case 35671:return Qm;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}class dg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wm(e.type)}}class ug{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hg(e.type)}}class fg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const co=/(\w+)(\])?(\[|\.)?/g;function kl(s,t){s.seq.push(t),s.map[t.id]=t}function pg(s,t,e){const n=s.name,i=n.length;for(co.lastIndex=0;;){const r=co.exec(n),o=co.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){kl(e,c===void 0?new dg(a,s,t):new ug(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new fg(a),kl(e,h)),e=h}}}class sr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);pg(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Ol(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const mg=37297;let gg=0;function _g(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Bl=new Nt;function vg(s){Yt._getMatrix(Bl,Yt.workingColorSpace,s);const t=`mat3( ${Bl.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(s)){case dr:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function zl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+_g(s.getShaderSource(t),o)}else return i}function yg(s,t){const e=vg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function xg(s,t){let e;switch(t){case hd:e="Linear";break;case dd:e="Reinhard";break;case ud:e="Cineon";break;case gc:e="ACESFilmic";break;case pd:e="AgX";break;case md:e="Neutral";break;case fd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xs=new U;function Mg(){Yt.getLuminanceCoefficients(Xs);const s=Xs.x.toFixed(4),t=Xs.y.toFixed(4),e=Xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rs).join(`
`)}function bg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Tg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function rs(s){return s!==""}function Hl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Eg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ia(s){return s.replace(Eg,Ag)}const wg=new Map;function Ag(s,t){let e=kt[t];if(e===void 0){const n=wg.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ia(e)}const Cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vl(s){return s.replace(Cg,Rg)}function Rg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Wl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Pg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===pc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Vh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===mn&&(t="SHADOWMAP_TYPE_VSM"),t}function Dg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Gi:case Vi:t="ENVMAP_TYPE_CUBE";break;case Sr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Lg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Vi:t="ENVMAP_MODE_REFRACTION";break}return t}function Ig(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case mc:t="ENVMAP_BLENDING_MULTIPLY";break;case ld:t="ENVMAP_BLENDING_MIX";break;case cd:t="ENVMAP_BLENDING_ADD";break}return t}function Ug(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ng(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Pg(e),c=Dg(e),d=Lg(e),h=Ig(e),f=Ug(e),p=Sg(e),g=bg(r),_=i.createProgram();let m,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rs).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rs).join(`
`),u.length>0&&(u+=`
`)):(m=[Wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rs).join(`
`),u=[Wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?kt.tonemapping_pars_fragment:"",e.toneMapping!==kn?xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,yg("linearToOutputTexel",e.outputColorSpace),Mg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rs).join(`
`)),o=ia(o),o=Hl(o,e),o=Gl(o,e),a=ia(a),a=Hl(a,e),a=Gl(a,e),o=Vl(o),a=Vl(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===$a?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$a?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const T=b+m+o,x=b+u+a,P=Ol(i,i.VERTEX_SHADER,T),C=Ol(i,i.FRAGMENT_SHADER,x);i.attachShader(_,P),i.attachShader(_,C),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(w){if(s.debug.checkShaderErrors){const L=i.getProgramInfoLog(_).trim(),D=i.getShaderInfoLog(P).trim(),O=i.getShaderInfoLog(C).trim();let W=!0,H=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,P,C);else{const X=zl(i,P,"vertex"),B=zl(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+X+`
`+B)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||O==="")&&(H=!1);H&&(w.diagnostics={runnable:W,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:O,prefix:u}})}i.deleteShader(P),i.deleteShader(C),E=new sr(i,_),v=Tg(i,_)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,mg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=C,this}let Fg=0;class kg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Og(t),e.set(t,n)),n}}class Og{constructor(t){this.id=Fg++,this.code=t,this.usedTimes=0}}function Bg(s,t,e,n,i,r,o){const a=new va,l=new kg,c=new Set,d=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,y,w,L,D){const O=L.fog,W=D.geometry,H=v.isMeshStandardMaterial?L.environment:null,X=(v.isMeshStandardMaterial?e:t).get(v.envMap||H),B=X&&X.mapping===Sr?X.image.height:null,J=g[v.type];v.precision!==null&&(p=i.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));const nt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ut=nt!==void 0?nt.length:0;let Mt=0;W.morphAttributes.position!==void 0&&(Mt=1),W.morphAttributes.normal!==void 0&&(Mt=2),W.morphAttributes.color!==void 0&&(Mt=3);let At,Y,tt,it;if(J){const jt=rn[J];At=jt.vertexShader,Y=jt.fragmentShader}else At=v.vertexShader,Y=v.fragmentShader,l.update(v),tt=l.getVertexShaderID(v),it=l.getFragmentShaderID(v);const st=s.getRenderTarget(),Tt=s.state.buffers.depth.getReversed(),wt=D.isInstancedMesh===!0,Lt=D.isBatchedMesh===!0,Qt=!!v.map,Vt=!!v.matcap,he=!!X,I=!!v.aoMap,Be=!!v.lightMap,zt=!!v.bumpMap,Ht=!!v.normalMap,St=!!v.displacementMap,re=!!v.emissiveMap,xt=!!v.metalnessMap,R=!!v.roughnessMap,M=v.anisotropy>0,z=v.clearcoat>0,Z=v.dispersion>0,j=v.iridescence>0,q=v.sheen>0,yt=v.transmission>0,lt=M&&!!v.anisotropyMap,pt=z&&!!v.clearcoatMap,Wt=z&&!!v.clearcoatNormalMap,et=z&&!!v.clearcoatRoughnessMap,mt=j&&!!v.iridescenceMap,Ct=j&&!!v.iridescenceThicknessMap,Rt=q&&!!v.sheenColorMap,gt=q&&!!v.sheenRoughnessMap,Gt=!!v.specularMap,Ft=!!v.specularColorMap,ie=!!v.specularIntensityMap,N=yt&&!!v.transmissionMap,ot=yt&&!!v.thicknessMap,$=!!v.gradientMap,K=!!v.alphaMap,dt=v.alphaTest>0,ct=!!v.alphaHash,It=!!v.extensions;let ae=kn;v.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ae=s.toneMapping);const be={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:At,fragmentShader:Y,defines:v.defines,customVertexShaderID:tt,customFragmentShaderID:it,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:Lt,batchingColor:Lt&&D._colorsTexture!==null,instancing:wt,instancingColor:wt&&D.instanceColor!==null,instancingMorph:wt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:$i,alphaToCoverage:!!v.alphaToCoverage,map:Qt,matcap:Vt,envMap:he,envMapMode:he&&X.mapping,envMapCubeUVHeight:B,aoMap:I,lightMap:Be,bumpMap:zt,normalMap:Ht,displacementMap:f&&St,emissiveMap:re,normalMapObjectSpace:Ht&&v.normalMapType===yd,normalMapTangentSpace:Ht&&v.normalMapType===Cc,metalnessMap:xt,roughnessMap:R,anisotropy:M,anisotropyMap:lt,clearcoat:z,clearcoatMap:pt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:et,dispersion:Z,iridescence:j,iridescenceMap:mt,iridescenceThicknessMap:Ct,sheen:q,sheenColorMap:Rt,sheenRoughnessMap:gt,specularMap:Gt,specularColorMap:Ft,specularIntensityMap:ie,transmission:yt,transmissionMap:N,thicknessMap:ot,gradientMap:$,opaque:v.transparent===!1&&v.blending===ki&&v.alphaToCoverage===!1,alphaMap:K,alphaTest:dt,alphaHash:ct,combine:v.combine,mapUv:Qt&&_(v.map.channel),aoMapUv:I&&_(v.aoMap.channel),lightMapUv:Be&&_(v.lightMap.channel),bumpMapUv:zt&&_(v.bumpMap.channel),normalMapUv:Ht&&_(v.normalMap.channel),displacementMapUv:St&&_(v.displacementMap.channel),emissiveMapUv:re&&_(v.emissiveMap.channel),metalnessMapUv:xt&&_(v.metalnessMap.channel),roughnessMapUv:R&&_(v.roughnessMap.channel),anisotropyMapUv:lt&&_(v.anisotropyMap.channel),clearcoatMapUv:pt&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:gt&&_(v.sheenRoughnessMap.channel),specularMapUv:Gt&&_(v.specularMap.channel),specularColorMapUv:Ft&&_(v.specularColorMap.channel),specularIntensityMapUv:ie&&_(v.specularIntensityMap.channel),transmissionMapUv:N&&_(v.transmissionMap.channel),thicknessMapUv:ot&&_(v.thicknessMap.channel),alphaMapUv:K&&_(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ht||M),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!W.attributes.uv&&(Qt||K),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Tt,skinning:D.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Mt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:ae,decodeVideoTexture:Qt&&v.map.isVideoTexture===!0&&Yt.getTransfer(v.map.colorSpace)===te,decodeVideoTextureEmissive:re&&v.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(v.emissiveMap.colorSpace)===te,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===$e,flipSided:v.side===Ne,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:It&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&v.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function u(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const w in v.defines)y.push(w),y.push(v.defines[w]);return v.isRawShaderMaterial===!1&&(b(y,v),T(y,v),y.push(s.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function b(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function T(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function x(v){const y=g[v.type];let w;if(y){const L=rn[y];w=Kd.clone(L.uniforms)}else w=v.uniforms;return w}function P(v,y){let w;for(let L=0,D=d.length;L<D;L++){const O=d[L];if(O.cacheKey===y){w=O,++w.usedTimes;break}}return w===void 0&&(w=new Ng(s,y,v,r),d.push(w)),w}function C(v){if(--v.usedTimes===0){const y=d.indexOf(v);d[y]=d[d.length-1],d.pop(),v.destroy()}}function A(v){l.remove(v)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:P,releaseProgram:C,releaseShaderCache:A,programs:d,dispose:E}}function zg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Hg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Xl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function $l(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(h,f,p,g,_,m){let u=s[t];return u===void 0?(u={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},s[t]=u):(u.id=h.id,u.object=h,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=h.renderOrder,u.z=_,u.group=m),t++,u}function a(h,f,p,g,_,m){const u=o(h,f,p,g,_,m);p.transmission>0?n.push(u):p.transparent===!0?i.push(u):e.push(u)}function l(h,f,p,g,_,m){const u=o(h,f,p,g,_,m);p.transmission>0?n.unshift(u):p.transparent===!0?i.unshift(u):e.unshift(u)}function c(h,f){e.length>1&&e.sort(h||Hg),n.length>1&&n.sort(f||Xl),i.length>1&&i.sort(f||Xl)}function d(){for(let h=t,f=s.length;h<f;h++){const p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:d,sort:c}}function Gg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new $l,s.set(n,[o])):i>=r.length?(o=new $l,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Vg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Bt};break;case"SpotLight":e={position:new U,direction:new U,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Wg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Xg=0;function $g(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Yg(s){const t=new Vg,e=Wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,r=new se,o=new se;function a(c){let d=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,g=0,_=0,m=0,u=0,b=0,T=0,x=0,P=0,C=0,A=0;c.sort($g);for(let v=0,y=c.length;v<y;v++){const w=c[v],L=w.color,D=w.intensity,O=w.distance,W=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=L.r*D,h+=L.g*D,f+=L.b*D;else if(w.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(w.sh.coefficients[H],D);A++}else if(w.isDirectionalLight){const H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const X=w.shadow,B=e.get(w);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=w.shadow.matrix,b++}n.directional[p]=H,p++}else if(w.isSpotLight){const H=t.get(w);H.position.setFromMatrixPosition(w.matrixWorld),H.color.copy(L).multiplyScalar(D),H.distance=O,H.coneCos=Math.cos(w.angle),H.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),H.decay=w.decay,n.spot[_]=H;const X=w.shadow;if(w.map&&(n.spotLightMap[P]=w.map,P++,X.updateMatrices(w),w.castShadow&&C++),n.spotLightMatrix[_]=X.matrix,w.castShadow){const B=e.get(w);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=W,x++}_++}else if(w.isRectAreaLight){const H=t.get(w);H.color.copy(L).multiplyScalar(D),H.halfWidth.set(w.width*.5,0,0),H.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=H,m++}else if(w.isPointLight){const H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),H.distance=w.distance,H.decay=w.decay,w.castShadow){const X=w.shadow,B=e.get(w);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=w.shadow.matrix,T++}n.point[g]=H,g++}else if(w.isHemisphereLight){const H=t.get(w);H.skyColor.copy(w.color).multiplyScalar(D),H.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[u]=H,u++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=f;const E=n.hash;(E.directionalLength!==p||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==m||E.hemiLength!==u||E.numDirectionalShadows!==b||E.numPointShadows!==T||E.numSpotShadows!==x||E.numSpotMaps!==P||E.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=x+P-C,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,E.directionalLength=p,E.pointLength=g,E.spotLength=_,E.rectAreaLength=m,E.hemiLength=u,E.numDirectionalShadows=b,E.numPointShadows=T,E.numSpotShadows=x,E.numSpotMaps=P,E.numLightProbes=A,n.version=Xg++)}function l(c,d){let h=0,f=0,p=0,g=0,_=0;const m=d.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){const T=c[u];if(T.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),h++}else if(T.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(T.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(T.width*.5,0,0),x.halfHeight.set(0,T.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(T.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Yl(s){const t=new Yg(s),e=[],n=[];function i(d){c.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function qg(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Yl(s),t.set(i,[a])):r>=o.length?(a=new Yl(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kg=`uniform sampler2D shadow_pass;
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
}`;function jg(s,t,e){let n=new ya;const i=new ht,r=new ht,o=new ce,a=new yu({depthPacking:vd}),l=new xu,c={},d=e.maxTextureSize,h={[Bn]:Ne,[Ne]:Bn,[$e]:$e},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Zg,fragmentShader:Kg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Se;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new qt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let u=this.type;this.render=function(C,A,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const v=s.getRenderTarget(),y=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Fn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=u!==mn&&this.type===mn,O=u===mn&&this.type!==mn;for(let W=0,H=C.length;W<H;W++){const X=C[W],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);const J=B.getFrameExtents();if(i.multiply(J),r.copy(B.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/J.x),i.x=r.x*J.x,B.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/J.y),i.y=r.y*J.y,B.mapSize.y=r.y)),B.map===null||D===!0||O===!0){const ut=this.type!==mn?{minFilter:nn,magFilter:nn}:{};B.map!==null&&B.map.dispose(),B.map=new oi(i.x,i.y,ut),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const nt=B.getViewportCount();for(let ut=0;ut<nt;ut++){const Mt=B.getViewport(ut);o.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),L.viewport(o),B.updateMatrices(X,ut),n=B.getFrustum(),x(A,E,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===mn&&b(B,E),B.needsUpdate=!1}u=this.type,m.needsUpdate=!1,s.setRenderTarget(v,y,w)};function b(C,A){const E=t.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new oi(i.x,i.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(A,null,E,f,_,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(A,null,E,p,_,null)}function T(C,A,E,v){let y=null;const w=E.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(w!==void 0)y=w;else if(y=E.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const L=y.uuid,D=A.uuid;let O=c[L];O===void 0&&(O={},c[L]=O);let W=O[D];W===void 0&&(W=y.clone(),O[D]=W,A.addEventListener("dispose",P)),y=W}if(y.visible=A.visible,y.wireframe=A.wireframe,v===mn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const L=s.properties.get(y);L.light=E}return y}function x(C,A,E,v,y){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&y===mn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,C.matrixWorld);const D=t.update(C),O=C.material;if(Array.isArray(O)){const W=D.groups;for(let H=0,X=W.length;H<X;H++){const B=W[H],J=O[B.materialIndex];if(J&&J.visible){const nt=T(C,J,v,y);C.onBeforeShadow(s,C,A,E,D,nt,B),s.renderBufferDirect(E,null,D,nt,C,B),C.onAfterShadow(s,C,A,E,D,nt,B)}}}else if(O.visible){const W=T(C,O,v,y);C.onBeforeShadow(s,C,A,E,D,W,null),s.renderBufferDirect(E,null,D,W,C,null),C.onAfterShadow(s,C,A,E,D,W,null)}}const L=C.children;for(let D=0,O=L.length;D<O;D++)x(L[D],A,E,v,y)}function P(C){C.target.removeEventListener("dispose",P);for(const E in c){const v=c[E],y=C.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}const Jg={[go]:_o,[vo]:Mo,[yo]:So,[Hi]:xo,[_o]:go,[Mo]:vo,[So]:yo,[xo]:Hi};function Qg(s,t){function e(){let N=!1;const ot=new ce;let $=null;const K=new ce(0,0,0,0);return{setMask:function(dt){$!==dt&&!N&&(s.colorMask(dt,dt,dt,dt),$=dt)},setLocked:function(dt){N=dt},setClear:function(dt,ct,It,ae,be){be===!0&&(dt*=ae,ct*=ae,It*=ae),ot.set(dt,ct,It,ae),K.equals(ot)===!1&&(s.clearColor(dt,ct,It,ae),K.copy(ot))},reset:function(){N=!1,$=null,K.set(-1,0,0,0)}}}function n(){let N=!1,ot=!1,$=null,K=null,dt=null;return{setReversed:function(ct){if(ot!==ct){const It=t.get("EXT_clip_control");ot?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const ae=dt;dt=null,this.setClear(ae)}ot=ct},getReversed:function(){return ot},setTest:function(ct){ct?st(s.DEPTH_TEST):Tt(s.DEPTH_TEST)},setMask:function(ct){$!==ct&&!N&&(s.depthMask(ct),$=ct)},setFunc:function(ct){if(ot&&(ct=Jg[ct]),K!==ct){switch(ct){case go:s.depthFunc(s.NEVER);break;case _o:s.depthFunc(s.ALWAYS);break;case vo:s.depthFunc(s.LESS);break;case Hi:s.depthFunc(s.LEQUAL);break;case yo:s.depthFunc(s.EQUAL);break;case xo:s.depthFunc(s.GEQUAL);break;case Mo:s.depthFunc(s.GREATER);break;case So:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ct}},setLocked:function(ct){N=ct},setClear:function(ct){dt!==ct&&(ot&&(ct=1-ct),s.clearDepth(ct),dt=ct)},reset:function(){N=!1,$=null,K=null,dt=null,ot=!1}}}function i(){let N=!1,ot=null,$=null,K=null,dt=null,ct=null,It=null,ae=null,be=null;return{setTest:function(jt){N||(jt?st(s.STENCIL_TEST):Tt(s.STENCIL_TEST))},setMask:function(jt){ot!==jt&&!N&&(s.stencilMask(jt),ot=jt)},setFunc:function(jt,Ze,cn){($!==jt||K!==Ze||dt!==cn)&&(s.stencilFunc(jt,Ze,cn),$=jt,K=Ze,dt=cn)},setOp:function(jt,Ze,cn){(ct!==jt||It!==Ze||ae!==cn)&&(s.stencilOp(jt,Ze,cn),ct=jt,It=Ze,ae=cn)},setLocked:function(jt){N=jt},setClear:function(jt){be!==jt&&(s.clearStencil(jt),be=jt)},reset:function(){N=!1,ot=null,$=null,K=null,dt=null,ct=null,It=null,ae=null,be=null}}}const r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let d={},h={},f=new WeakMap,p=[],g=null,_=!1,m=null,u=null,b=null,T=null,x=null,P=null,C=null,A=new Bt(0,0,0),E=0,v=!1,y=null,w=null,L=null,D=null,O=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,X=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=X>=2);let J=null,nt={};const ut=s.getParameter(s.SCISSOR_BOX),Mt=s.getParameter(s.VIEWPORT),At=new ce().fromArray(ut),Y=new ce().fromArray(Mt);function tt(N,ot,$,K){const dt=new Uint8Array(4),ct=s.createTexture();s.bindTexture(N,ct),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<$;It++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(ot,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,dt):s.texImage2D(ot+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,dt);return ct}const it={};it[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),it[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),it[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(s.DEPTH_TEST),o.setFunc(Hi),zt(!1),Ht(Ha),st(s.CULL_FACE),I(Fn);function st(N){d[N]!==!0&&(s.enable(N),d[N]=!0)}function Tt(N){d[N]!==!1&&(s.disable(N),d[N]=!1)}function wt(N,ot){return h[N]!==ot?(s.bindFramebuffer(N,ot),h[N]=ot,N===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ot),N===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ot),!0):!1}function Lt(N,ot){let $=p,K=!1;if(N){$=f.get(ot),$===void 0&&($=[],f.set(ot,$));const dt=N.textures;if($.length!==dt.length||$[0]!==s.COLOR_ATTACHMENT0){for(let ct=0,It=dt.length;ct<It;ct++)$[ct]=s.COLOR_ATTACHMENT0+ct;$.length=dt.length,K=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,K=!0);K&&s.drawBuffers($)}function Qt(N){return g!==N?(s.useProgram(N),g=N,!0):!1}const Vt={[ei]:s.FUNC_ADD,[Xh]:s.FUNC_SUBTRACT,[$h]:s.FUNC_REVERSE_SUBTRACT};Vt[Yh]=s.MIN,Vt[qh]=s.MAX;const he={[Zh]:s.ZERO,[Kh]:s.ONE,[jh]:s.SRC_COLOR,[po]:s.SRC_ALPHA,[id]:s.SRC_ALPHA_SATURATE,[ed]:s.DST_COLOR,[Qh]:s.DST_ALPHA,[Jh]:s.ONE_MINUS_SRC_COLOR,[mo]:s.ONE_MINUS_SRC_ALPHA,[nd]:s.ONE_MINUS_DST_COLOR,[td]:s.ONE_MINUS_DST_ALPHA,[sd]:s.CONSTANT_COLOR,[rd]:s.ONE_MINUS_CONSTANT_COLOR,[od]:s.CONSTANT_ALPHA,[ad]:s.ONE_MINUS_CONSTANT_ALPHA};function I(N,ot,$,K,dt,ct,It,ae,be,jt){if(N===Fn){_===!0&&(Tt(s.BLEND),_=!1);return}if(_===!1&&(st(s.BLEND),_=!0),N!==Wh){if(N!==m||jt!==v){if((u!==ei||x!==ei)&&(s.blendEquation(s.FUNC_ADD),u=ei,x=ei),jt)switch(N){case ki:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ga:s.blendFunc(s.ONE,s.ONE);break;case Va:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wa:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ga:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Va:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wa:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,T=null,P=null,C=null,A.set(0,0,0),E=0,m=N,v=jt}return}dt=dt||ot,ct=ct||$,It=It||K,(ot!==u||dt!==x)&&(s.blendEquationSeparate(Vt[ot],Vt[dt]),u=ot,x=dt),($!==b||K!==T||ct!==P||It!==C)&&(s.blendFuncSeparate(he[$],he[K],he[ct],he[It]),b=$,T=K,P=ct,C=It),(ae.equals(A)===!1||be!==E)&&(s.blendColor(ae.r,ae.g,ae.b,be),A.copy(ae),E=be),m=N,v=!1}function Be(N,ot){N.side===$e?Tt(s.CULL_FACE):st(s.CULL_FACE);let $=N.side===Ne;ot&&($=!$),zt($),N.blending===ki&&N.transparent===!1?I(Fn):I(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const K=N.stencilWrite;a.setTest(K),K&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):Tt(s.SAMPLE_ALPHA_TO_COVERAGE)}function zt(N){y!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),y=N)}function Ht(N){N!==Hh?(st(s.CULL_FACE),N!==w&&(N===Ha?s.cullFace(s.BACK):N===Gh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Tt(s.CULL_FACE),w=N}function St(N){N!==L&&(H&&s.lineWidth(N),L=N)}function re(N,ot,$){N?(st(s.POLYGON_OFFSET_FILL),(D!==ot||O!==$)&&(s.polygonOffset(ot,$),D=ot,O=$)):Tt(s.POLYGON_OFFSET_FILL)}function xt(N){N?st(s.SCISSOR_TEST):Tt(s.SCISSOR_TEST)}function R(N){N===void 0&&(N=s.TEXTURE0+W-1),J!==N&&(s.activeTexture(N),J=N)}function M(N,ot,$){$===void 0&&(J===null?$=s.TEXTURE0+W-1:$=J);let K=nt[$];K===void 0&&(K={type:void 0,texture:void 0},nt[$]=K),(K.type!==N||K.texture!==ot)&&(J!==$&&(s.activeTexture($),J=$),s.bindTexture(N,ot||it[N]),K.type=N,K.texture=ot)}function z(){const N=nt[J];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(N){At.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),At.copy(N))}function gt(N){Y.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Y.copy(N))}function Gt(N,ot){let $=c.get(ot);$===void 0&&($=new WeakMap,c.set(ot,$));let K=$.get(N);K===void 0&&(K=s.getUniformBlockIndex(ot,N.name),$.set(N,K))}function Ft(N,ot){const K=c.get(ot).get(N);l.get(ot)!==K&&(s.uniformBlockBinding(ot,K,N.__bindingPointIndex),l.set(ot,K))}function ie(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},J=null,nt={},h={},f=new WeakMap,p=[],g=null,_=!1,m=null,u=null,b=null,T=null,x=null,P=null,C=null,A=new Bt(0,0,0),E=0,v=!1,y=null,w=null,L=null,D=null,O=null,At.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Tt,bindFramebuffer:wt,drawBuffers:Lt,useProgram:Qt,setBlending:I,setMaterial:Be,setFlipSided:zt,setCullFace:Ht,setLineWidth:St,setPolygonOffset:re,setScissorTest:xt,activeTexture:R,bindTexture:M,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:j,texImage2D:mt,texImage3D:Ct,updateUBOMapping:Gt,uniformBlockBinding:Ft,texStorage2D:Wt,texStorage3D:et,texSubImage2D:q,texSubImage3D:yt,compressedTexSubImage2D:lt,compressedTexSubImage3D:pt,scissor:Rt,viewport:gt,reset:ie}}function t0(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,d=new WeakMap;let h;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):fr("canvas")}function _(R,M,z){let Z=1;const j=xt(R);if((j.width>z||j.height>z)&&(Z=z/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const q=Math.floor(Z*j.width),yt=Math.floor(Z*j.height);h===void 0&&(h=g(q,yt));const lt=M?g(q,yt):h;return lt.width=q,lt.height=yt,lt.getContext("2d").drawImage(R,0,0,q,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+yt+")."),lt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function m(R){return R.generateMipmaps}function u(R){s.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(R,M,z,Z,j=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=M;if(M===s.RED&&(z===s.FLOAT&&(q=s.R32F),z===s.HALF_FLOAT&&(q=s.R16F),z===s.UNSIGNED_BYTE&&(q=s.R8)),M===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.R8UI),z===s.UNSIGNED_SHORT&&(q=s.R16UI),z===s.UNSIGNED_INT&&(q=s.R32UI),z===s.BYTE&&(q=s.R8I),z===s.SHORT&&(q=s.R16I),z===s.INT&&(q=s.R32I)),M===s.RG&&(z===s.FLOAT&&(q=s.RG32F),z===s.HALF_FLOAT&&(q=s.RG16F),z===s.UNSIGNED_BYTE&&(q=s.RG8)),M===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RG8UI),z===s.UNSIGNED_SHORT&&(q=s.RG16UI),z===s.UNSIGNED_INT&&(q=s.RG32UI),z===s.BYTE&&(q=s.RG8I),z===s.SHORT&&(q=s.RG16I),z===s.INT&&(q=s.RG32I)),M===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGB8UI),z===s.UNSIGNED_SHORT&&(q=s.RGB16UI),z===s.UNSIGNED_INT&&(q=s.RGB32UI),z===s.BYTE&&(q=s.RGB8I),z===s.SHORT&&(q=s.RGB16I),z===s.INT&&(q=s.RGB32I)),M===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),z===s.UNSIGNED_INT&&(q=s.RGBA32UI),z===s.BYTE&&(q=s.RGBA8I),z===s.SHORT&&(q=s.RGBA16I),z===s.INT&&(q=s.RGBA32I)),M===s.RGB&&z===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),M===s.RGBA){const yt=j?dr:Yt.getTransfer(Z);z===s.FLOAT&&(q=s.RGBA32F),z===s.HALF_FLOAT&&(q=s.RGBA16F),z===s.UNSIGNED_BYTE&&(q=yt===te?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(R,M){let z;return R?M===null||M===ri||M===Wi?z=s.DEPTH24_STENCIL8:M===_n?z=s.DEPTH32F_STENCIL8:M===hs&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ri||M===Wi?z=s.DEPTH_COMPONENT24:M===_n?z=s.DEPTH_COMPONENT32F:M===hs&&(z=s.DEPTH_COMPONENT16),z}function P(R,M){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==nn&&R.minFilter!==an?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function C(R){const M=R.target;M.removeEventListener("dispose",C),E(M),M.isVideoTexture&&d.delete(M)}function A(R){const M=R.target;M.removeEventListener("dispose",A),y(M)}function E(R){const M=n.get(R);if(M.__webglInit===void 0)return;const z=R.source,Z=f.get(z);if(Z){const j=Z[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&v(R),Object.keys(Z).length===0&&f.delete(z)}n.remove(R)}function v(R){const M=n.get(R);s.deleteTexture(M.__webglTexture);const z=R.source,Z=f.get(z);delete Z[M.__cacheKey],o.memory.textures--}function y(R){const M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let j=0;j<M.__webglFramebuffer[Z].length;j++)s.deleteFramebuffer(M.__webglFramebuffer[Z][j]);else s.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)s.deleteFramebuffer(M.__webglFramebuffer[Z]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const z=R.textures;for(let Z=0,j=z.length;Z<j;Z++){const q=n.get(z[Z]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(z[Z])}n.remove(R)}let w=0;function L(){w=0}function D(){const R=w;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),w+=1,R}function O(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function W(R,M){const z=n.get(R);if(R.isVideoTexture&&St(R),R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){const Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,R,M);return}}e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+M)}function H(R,M){const z=n.get(R);if(R.version>0&&z.__version!==R.version){Y(z,R,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+M)}function X(R,M){const z=n.get(R);if(R.version>0&&z.__version!==R.version){Y(z,R,M);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+M)}function B(R,M){const z=n.get(R);if(R.version>0&&z.__version!==R.version){tt(z,R,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+M)}const J={[Eo]:s.REPEAT,[gn]:s.CLAMP_TO_EDGE,[wo]:s.MIRRORED_REPEAT},nt={[nn]:s.NEAREST,[gd]:s.NEAREST_MIPMAP_NEAREST,[ys]:s.NEAREST_MIPMAP_LINEAR,[an]:s.LINEAR,[Rr]:s.LINEAR_MIPMAP_NEAREST,[ii]:s.LINEAR_MIPMAP_LINEAR},ut={[xd]:s.NEVER,[wd]:s.ALWAYS,[Md]:s.LESS,[Rc]:s.LEQUAL,[Sd]:s.EQUAL,[Ed]:s.GEQUAL,[bd]:s.GREATER,[Td]:s.NOTEQUAL};function Mt(R,M){if(M.type===_n&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===an||M.magFilter===Rr||M.magFilter===ys||M.magFilter===ii||M.minFilter===an||M.minFilter===Rr||M.minFilter===ys||M.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,J[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,J[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,J[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,nt[M.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,nt[M.minFilter]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,ut[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===nn||M.minFilter!==ys&&M.minFilter!==ii||M.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function At(R,M){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",C));const Z=M.source;let j=f.get(Z);j===void 0&&(j={},f.set(Z,j));const q=O(M);if(q!==R.__cacheKey){j[q]===void 0&&(j[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,z=!0),j[q].usedTimes++;const yt=j[R.__cacheKey];yt!==void 0&&(j[R.__cacheKey].usedTimes--,yt.usedTimes===0&&v(M)),R.__cacheKey=q,R.__webglTexture=j[q].texture}return z}function Y(R,M,z){let Z=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=s.TEXTURE_3D);const j=At(R,M),q=M.source;e.bindTexture(Z,R.__webglTexture,s.TEXTURE0+z);const yt=n.get(q);if(q.version!==yt.__version||j===!0){e.activeTexture(s.TEXTURE0+z);const lt=Yt.getPrimaries(Yt.workingColorSpace),pt=M.colorSpace===Un?null:Yt.getPrimaries(M.colorSpace),Wt=M.colorSpace===Un||lt===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let et=_(M.image,!1,i.maxTextureSize);et=re(M,et);const mt=r.convert(M.format,M.colorSpace),Ct=r.convert(M.type);let Rt=T(M.internalFormat,mt,Ct,M.colorSpace,M.isVideoTexture);Mt(Z,M);let gt;const Gt=M.mipmaps,Ft=M.isVideoTexture!==!0,ie=yt.__version===void 0||j===!0,N=q.dataReady,ot=P(M,et);if(M.isDepthTexture)Rt=x(M.format===Xi,M.type),ie&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,Rt,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,Rt,et.width,et.height,0,mt,Ct,null));else if(M.isDataTexture)if(Gt.length>0){Ft&&ie&&e.texStorage2D(s.TEXTURE_2D,ot,Rt,Gt[0].width,Gt[0].height);for(let $=0,K=Gt.length;$<K;$++)gt=Gt[$],Ft?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,gt.width,gt.height,mt,Ct,gt.data):e.texImage2D(s.TEXTURE_2D,$,Rt,gt.width,gt.height,0,mt,Ct,gt.data);M.generateMipmaps=!1}else Ft?(ie&&e.texStorage2D(s.TEXTURE_2D,ot,Rt,et.width,et.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,et.width,et.height,mt,Ct,et.data)):e.texImage2D(s.TEXTURE_2D,0,Rt,et.width,et.height,0,mt,Ct,et.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ft&&ie&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ot,Rt,Gt[0].width,Gt[0].height,et.depth);for(let $=0,K=Gt.length;$<K;$++)if(gt=Gt[$],M.format!==en)if(mt!==null)if(Ft){if(N)if(M.layerUpdates.size>0){const dt=bl(gt.width,gt.height,M.format,M.type);for(const ct of M.layerUpdates){const It=gt.data.subarray(ct*dt/gt.data.BYTES_PER_ELEMENT,(ct+1)*dt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,ct,gt.width,gt.height,1,mt,It)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,gt.width,gt.height,et.depth,mt,gt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Rt,gt.width,gt.height,et.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,gt.width,gt.height,et.depth,mt,Ct,gt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Rt,gt.width,gt.height,et.depth,0,mt,Ct,gt.data)}else{Ft&&ie&&e.texStorage2D(s.TEXTURE_2D,ot,Rt,Gt[0].width,Gt[0].height);for(let $=0,K=Gt.length;$<K;$++)gt=Gt[$],M.format!==en?mt!==null?Ft?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Rt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,gt.width,gt.height,mt,Ct,gt.data):e.texImage2D(s.TEXTURE_2D,$,Rt,gt.width,gt.height,0,mt,Ct,gt.data)}else if(M.isDataArrayTexture)if(Ft){if(ie&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ot,Rt,et.width,et.height,et.depth),N)if(M.layerUpdates.size>0){const $=bl(et.width,et.height,M.format,M.type);for(const K of M.layerUpdates){const dt=et.data.subarray(K*$/et.data.BYTES_PER_ELEMENT,(K+1)*$/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,et.width,et.height,1,mt,Ct,dt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,mt,Ct,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,et.width,et.height,et.depth,0,mt,Ct,et.data);else if(M.isData3DTexture)Ft?(ie&&e.texStorage3D(s.TEXTURE_3D,ot,Rt,et.width,et.height,et.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,mt,Ct,et.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,et.width,et.height,et.depth,0,mt,Ct,et.data);else if(M.isFramebufferTexture){if(ie)if(Ft)e.texStorage2D(s.TEXTURE_2D,ot,Rt,et.width,et.height);else{let $=et.width,K=et.height;for(let dt=0;dt<ot;dt++)e.texImage2D(s.TEXTURE_2D,dt,Rt,$,K,0,mt,Ct,null),$>>=1,K>>=1}}else if(Gt.length>0){if(Ft&&ie){const $=xt(Gt[0]);e.texStorage2D(s.TEXTURE_2D,ot,Rt,$.width,$.height)}for(let $=0,K=Gt.length;$<K;$++)gt=Gt[$],Ft?N&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,mt,Ct,gt):e.texImage2D(s.TEXTURE_2D,$,Rt,mt,Ct,gt);M.generateMipmaps=!1}else if(Ft){if(ie){const $=xt(et);e.texStorage2D(s.TEXTURE_2D,ot,Rt,$.width,$.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,Ct,et)}else e.texImage2D(s.TEXTURE_2D,0,Rt,mt,Ct,et);m(M)&&u(Z),yt.__version=q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function tt(R,M,z){if(M.image.length!==6)return;const Z=At(R,M),j=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+z);const q=n.get(j);if(j.version!==q.__version||Z===!0){e.activeTexture(s.TEXTURE0+z);const yt=Yt.getPrimaries(Yt.workingColorSpace),lt=M.colorSpace===Un?null:Yt.getPrimaries(M.colorSpace),pt=M.colorSpace===Un||yt===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const Wt=M.isCompressedTexture||M.image[0].isCompressedTexture,et=M.image[0]&&M.image[0].isDataTexture,mt=[];for(let K=0;K<6;K++)!Wt&&!et?mt[K]=_(M.image[K],!0,i.maxCubemapSize):mt[K]=et?M.image[K].image:M.image[K],mt[K]=re(M,mt[K]);const Ct=mt[0],Rt=r.convert(M.format,M.colorSpace),gt=r.convert(M.type),Gt=T(M.internalFormat,Rt,gt,M.colorSpace),Ft=M.isVideoTexture!==!0,ie=q.__version===void 0||Z===!0,N=j.dataReady;let ot=P(M,Ct);Mt(s.TEXTURE_CUBE_MAP,M);let $;if(Wt){Ft&&ie&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Gt,Ct.width,Ct.height);for(let K=0;K<6;K++){$=mt[K].mipmaps;for(let dt=0;dt<$.length;dt++){const ct=$[dt];M.format!==en?Rt!==null?Ft?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,0,0,ct.width,ct.height,Rt,ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,Gt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,0,0,ct.width,ct.height,Rt,gt,ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,Gt,ct.width,ct.height,0,Rt,gt,ct.data)}}}else{if($=M.mipmaps,Ft&&ie){$.length>0&&ot++;const K=xt(mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Gt,K.width,K.height)}for(let K=0;K<6;K++)if(et){Ft?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,mt[K].width,mt[K].height,Rt,gt,mt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Gt,mt[K].width,mt[K].height,0,Rt,gt,mt[K].data);for(let dt=0;dt<$.length;dt++){const It=$[dt].image[K].image;Ft?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,0,0,It.width,It.height,Rt,gt,It.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,Gt,It.width,It.height,0,Rt,gt,It.data)}}else{Ft?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Rt,gt,mt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Gt,Rt,gt,mt[K]);for(let dt=0;dt<$.length;dt++){const ct=$[dt];Ft?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,0,0,Rt,gt,ct.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,Gt,Rt,gt,ct.image[K])}}}m(M)&&u(s.TEXTURE_CUBE_MAP),q.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function it(R,M,z,Z,j,q){const yt=r.convert(z.format,z.colorSpace),lt=r.convert(z.type),pt=T(z.internalFormat,yt,lt,z.colorSpace),Wt=n.get(M),et=n.get(z);if(et.__renderTarget=M,!Wt.__hasExternalTextures){const mt=Math.max(1,M.width>>q),Ct=Math.max(1,M.height>>q);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,q,pt,mt,Ct,M.depth,0,yt,lt,null):e.texImage2D(j,q,pt,mt,Ct,0,yt,lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),Ht(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,j,et.__webglTexture,0,zt(M)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,j,et.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function st(R,M,z){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){const Z=M.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,q=x(M.stencilBuffer,j),yt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=zt(M);Ht(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,q,M.width,M.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,q,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,q,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,R)}else{const Z=M.textures;for(let j=0;j<Z.length;j++){const q=Z[j],yt=r.convert(q.format,q.colorSpace),lt=r.convert(q.type),pt=T(q.internalFormat,yt,lt,q.colorSpace),Wt=zt(M);z&&Ht(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,pt,M.width,M.height):Ht(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Wt,pt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,pt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Tt(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(M.depthTexture);Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);const j=Z.__webglTexture,q=zt(M);if(M.depthTexture.format===Oi)Ht(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(M.depthTexture.format===Xi)Ht(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function wt(R){const M=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const Z=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){const j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=Z}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Tt(M.__webglFramebuffer,R)}else if(z){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=s.createRenderbuffer(),st(M.__webglDepthbuffer[Z],R,!1);else{const j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),st(M.__webglDepthbuffer,R,!1);else{const Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,j)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(R,M,z){const Z=n.get(R);M!==void 0&&it(Z.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&wt(R)}function Qt(R){const M=R.texture,z=n.get(R),Z=n.get(M);R.addEventListener("dispose",A);const j=R.textures,q=R.isWebGLCubeRenderTarget===!0,yt=j.length>1;if(yt||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=M.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[lt]=[];for(let pt=0;pt<M.mipmaps.length;pt++)z.__webglFramebuffer[lt][pt]=s.createFramebuffer()}else z.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let lt=0;lt<M.mipmaps.length;lt++)z.__webglFramebuffer[lt]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(yt)for(let lt=0,pt=j.length;lt<pt;lt++){const Wt=n.get(j[lt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&Ht(R)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let lt=0;lt<j.length;lt++){const pt=j[lt];z.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[lt]);const Wt=r.convert(pt.format,pt.colorSpace),et=r.convert(pt.type),mt=T(pt.internalFormat,Wt,et,pt.colorSpace,R.isXRRenderTarget===!0),Ct=zt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct,mt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,z.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),st(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,M);for(let lt=0;lt<6;lt++)if(M.mipmaps&&M.mipmaps.length>0)for(let pt=0;pt<M.mipmaps.length;pt++)it(z.__webglFramebuffer[lt][pt],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,pt);else it(z.__webglFramebuffer[lt],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(M)&&u(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let lt=0,pt=j.length;lt<pt;lt++){const Wt=j[lt],et=n.get(Wt);e.bindTexture(s.TEXTURE_2D,et.__webglTexture),Mt(s.TEXTURE_2D,Wt),it(z.__webglFramebuffer,R,Wt,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,0),m(Wt)&&u(s.TEXTURE_2D)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,Z.__webglTexture),Mt(lt,M),M.mipmaps&&M.mipmaps.length>0)for(let pt=0;pt<M.mipmaps.length;pt++)it(z.__webglFramebuffer[pt],R,M,s.COLOR_ATTACHMENT0,lt,pt);else it(z.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,lt,0);m(M)&&u(lt),e.unbindTexture()}R.depthBuffer&&wt(R)}function Vt(R){const M=R.textures;for(let z=0,Z=M.length;z<Z;z++){const j=M[z];if(m(j)){const q=b(R),yt=n.get(j).__webglTexture;e.bindTexture(q,yt),u(q),e.unbindTexture()}}}const he=[],I=[];function Be(R){if(R.samples>0){if(Ht(R)===!1){const M=R.textures,z=R.width,Z=R.height;let j=s.COLOR_BUFFER_BIT;const q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=n.get(R),lt=M.length>1;if(lt)for(let pt=0;pt<M.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let pt=0;pt<M.length;pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[pt]);const Wt=n.get(M[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Wt,0)}s.blitFramebuffer(0,0,z,Z,0,0,z,Z,j,s.NEAREST),l===!0&&(he.length=0,I.length=0,he.push(s.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(he.push(q),I.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let pt=0;pt<M.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,yt.__webglColorRenderbuffer[pt]);const Wt=n.get(M[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,Wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function zt(R){return Math.min(i.maxSamples,R.samples)}function Ht(R){const M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function St(R){const M=o.render.frame;d.get(R)!==M&&(d.set(R,M),R.update())}function re(R,M){const z=R.colorSpace,Z=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==$i&&z!==Un&&(Yt.getTransfer(z)===te?(Z!==en||j!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function xt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=H,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=Lt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=Vt,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Ht}function e0(s,t){function e(n,i=Un){let r;const o=Yt.getTransfer(i);if(n===xn)return s.UNSIGNED_BYTE;if(n===fa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===pa)return s.UNSIGNED_SHORT_5_5_5_1;if(n===xc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===vc)return s.BYTE;if(n===yc)return s.SHORT;if(n===hs)return s.UNSIGNED_SHORT;if(n===ua)return s.INT;if(n===ri)return s.UNSIGNED_INT;if(n===_n)return s.FLOAT;if(n===ds)return s.HALF_FLOAT;if(n===Mc)return s.ALPHA;if(n===Sc)return s.RGB;if(n===en)return s.RGBA;if(n===bc)return s.LUMINANCE;if(n===Tc)return s.LUMINANCE_ALPHA;if(n===Oi)return s.DEPTH_COMPONENT;if(n===Xi)return s.DEPTH_STENCIL;if(n===Ec)return s.RED;if(n===ma)return s.RED_INTEGER;if(n===wc)return s.RG;if(n===ga)return s.RG_INTEGER;if(n===_a)return s.RGBA_INTEGER;if(n===Js||n===Qs||n===tr||n===er)if(o===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ao||n===Co||n===Ro||n===Po)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Do||n===Lo||n===Io)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Do||n===Lo)return o===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Io)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Uo||n===No||n===Fo||n===ko||n===Oo||n===Bo||n===zo||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===$o||n===Yo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===No)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ho)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Go)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$o)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nr||n===qo||n===Zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nr)return o===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===Ko||n===jo||n===Jo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const n0={type:"move"};class ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),u=this._getHandJoint(c,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(n0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const i0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s0=`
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

}`;class r0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Pe,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new zn({vertexShader:i0,fragmentShader:s0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qt(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class o0 extends li{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,f=null,p=null,g=null;const _=new r0,m=e.getContextAttributes();let u=null,b=null;const T=[],x=[],P=new ht;let C=null;const A=new Xe;A.viewport=new ce;const E=new Xe;E.viewport=new ce;const v=[A,E],y=new Tu;let w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=T[Y];return tt===void 0&&(tt=new ho,T[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=T[Y];return tt===void 0&&(tt=new ho,T[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=T[Y];return tt===void 0&&(tt=new ho,T[Y]=tt),tt.getHandSpace()};function D(Y){const tt=x.indexOf(Y.inputSource);if(tt===-1)return;const it=T[tt];it!==void 0&&(it.update(Y.inputSource,Y.frame,c||o),it.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",W);for(let Y=0;Y<T.length;Y++){const tt=x[Y];tt!==null&&(x[Y]=null,T[Y].disconnect(tt))}w=null,L=null,_.reset(),t.setRenderTarget(u),p=null,f=null,h=null,i=null,b=null,At.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(u=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",O),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(P),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let it=null,st=null,Tt=null;m.depth&&(Tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?Xi:Oi,st=m.stencil?Wi:ri);const wt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};h=new XRWebGLBinding(i,e),f=h.createProjectionLayer(wt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new oi(f.textureWidth,f.textureHeight,{format:en,type:xn,depthTexture:new Hc(f.textureWidth,f.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,it),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new oi(p.framebufferWidth,p.framebufferHeight,{format:en,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),At.setContext(i),At.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(Y){for(let tt=0;tt<Y.removed.length;tt++){const it=Y.removed[tt],st=x.indexOf(it);st>=0&&(x[st]=null,T[st].disconnect(it))}for(let tt=0;tt<Y.added.length;tt++){const it=Y.added[tt];let st=x.indexOf(it);if(st===-1){for(let wt=0;wt<T.length;wt++)if(wt>=x.length){x.push(it),st=wt;break}else if(x[wt]===null){x[wt]=it,st=wt;break}if(st===-1)break}const Tt=T[st];Tt&&Tt.connect(it)}}const H=new U,X=new U;function B(Y,tt,it){H.setFromMatrixPosition(tt.matrixWorld),X.setFromMatrixPosition(it.matrixWorld);const st=H.distanceTo(X),Tt=tt.projectionMatrix.elements,wt=it.projectionMatrix.elements,Lt=Tt[14]/(Tt[10]-1),Qt=Tt[14]/(Tt[10]+1),Vt=(Tt[9]+1)/Tt[5],he=(Tt[9]-1)/Tt[5],I=(Tt[8]-1)/Tt[0],Be=(wt[8]+1)/wt[0],zt=Lt*I,Ht=Lt*Be,St=st/(-I+Be),re=St*-I;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(re),Y.translateZ(St),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Tt[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const xt=Lt+St,R=Qt+St,M=zt-re,z=Ht+(st-re),Z=Vt*Qt/R*xt,j=he*Qt/R*xt;Y.projectionMatrix.makePerspective(M,z,Z,j,xt,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let tt=Y.near,it=Y.far;_.texture!==null&&(_.depthNear>0&&(tt=_.depthNear),_.depthFar>0&&(it=_.depthFar)),y.near=E.near=A.near=tt,y.far=E.far=A.far=it,(w!==y.near||L!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),w=y.near,L=y.far),A.layers.mask=Y.layers.mask|2,E.layers.mask=Y.layers.mask|4,y.layers.mask=A.layers.mask|E.layers.mask;const st=Y.parent,Tt=y.cameras;J(y,st);for(let wt=0;wt<Tt.length;wt++)J(Tt[wt],st);Tt.length===2?B(y,A,E):y.projectionMatrix.copy(A.projectionMatrix),nt(Y,y,st)};function nt(Y,tt,it){it===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(it.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ta*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ut=null;function Mt(Y,tt){if(d=tt.getViewerPose(c||o),g=tt,d!==null){const it=d.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let st=!1;it.length!==y.cameras.length&&(y.cameras.length=0,st=!0);for(let wt=0;wt<it.length;wt++){const Lt=it[wt];let Qt=null;if(p!==null)Qt=p.getViewport(Lt);else{const he=h.getViewSubImage(f,Lt);Qt=he.viewport,wt===0&&(t.setRenderTargetTextures(b,he.colorTexture,f.ignoreDepthValues?void 0:he.depthStencilTexture),t.setRenderTarget(b))}let Vt=v[wt];Vt===void 0&&(Vt=new Xe,Vt.layers.enable(wt),Vt.viewport=new ce,v[wt]=Vt),Vt.matrix.fromArray(Lt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Lt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),wt===0&&(y.matrix.copy(Vt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),st===!0&&y.cameras.push(Vt)}const Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){const wt=h.getDepthInformation(it[0]);wt&&wt.isValid&&wt.texture&&_.init(t,wt,i.renderState)}}for(let it=0;it<T.length;it++){const st=x[it],Tt=T[it];st!==null&&Tt!==void 0&&Tt.update(st,tt,c||o)}ut&&ut(Y,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const At=new qc;At.setAnimationLoop(Mt),this.setAnimationLoop=function(Y){ut=Y},this.dispose=function(){}}}const Zn=new ln,a0=new se;function l0(s,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Fc(s)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function i(m,u,b,T,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),h(m,u)):u.isMeshPhongMaterial?(r(m,u),d(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,x)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),_(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,b,T):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ne&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ne&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const b=t.get(u),T=b.envMap,x=b.envMapRotation;T&&(m.envMap.value=T,Zn.copy(x),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),m.envMapRotation.value.setFromMatrix4(a0.makeRotationFromEuler(Zn)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,b,T){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*b,m.scale.value=T*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function d(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function h(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,b){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ne&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){const b=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function c0(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,T){const x=T.program;n.uniformBlockBinding(b,x)}function c(b,T){let x=i[b.id];x===void 0&&(g(b),x=d(b),i[b.id]=x,b.addEventListener("dispose",m));const P=T.program;n.updateUBOMapping(b,P);const C=t.render.frame;r[b.id]!==C&&(f(b),r[b.id]=C)}function d(b){const T=h();b.__bindingPointIndex=T;const x=s.createBuffer(),P=b.__size,C=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,P,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,x),x}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const T=i[b.id],x=b.uniforms,P=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let C=0,A=x.length;C<A;C++){const E=Array.isArray(x[C])?x[C]:[x[C]];for(let v=0,y=E.length;v<y;v++){const w=E[v];if(p(w,C,v,P)===!0){const L=w.__offset,D=Array.isArray(w.value)?w.value:[w.value];let O=0;for(let W=0;W<D.length;W++){const H=D[W],X=_(H);typeof H=="number"||typeof H=="boolean"?(w.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,L+O,w.__data)):H.isMatrix3?(w.__data[0]=H.elements[0],w.__data[1]=H.elements[1],w.__data[2]=H.elements[2],w.__data[3]=0,w.__data[4]=H.elements[3],w.__data[5]=H.elements[4],w.__data[6]=H.elements[5],w.__data[7]=0,w.__data[8]=H.elements[6],w.__data[9]=H.elements[7],w.__data[10]=H.elements[8],w.__data[11]=0):(H.toArray(w.__data,O),O+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(b,T,x,P){const C=b.value,A=T+"_"+x;if(P[A]===void 0)return typeof C=="number"||typeof C=="boolean"?P[A]=C:P[A]=C.clone(),!0;{const E=P[A];if(typeof C=="number"||typeof C=="boolean"){if(E!==C)return P[A]=C,!0}else if(E.equals(C)===!1)return E.copy(C),!0}return!1}function g(b){const T=b.uniforms;let x=0;const P=16;for(let A=0,E=T.length;A<E;A++){const v=Array.isArray(T[A])?T[A]:[T[A]];for(let y=0,w=v.length;y<w;y++){const L=v[y],D=Array.isArray(L.value)?L.value:[L.value];for(let O=0,W=D.length;O<W;O++){const H=D[O],X=_(H),B=x%P,J=B%X.boundary,nt=B+J;x+=J,nt!==0&&P-nt<X.storage&&(x+=P-nt),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=X.storage}}}const C=x%P;return C>0&&(x+=P-C),b.__size=x,b.__cache={},this}function _(b){const T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function m(b){const T=b.target;T.removeEventListener("dispose",m);const x=o.indexOf(T.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function u(){for(const b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:l,update:c,dispose:u}}class h0{constructor(t={}){const{canvas:e=Rd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,u=null;const b=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this.toneMapping=kn,this.toneMappingExposure=1;const x=this;let P=!1,C=0,A=0,E=null,v=-1,y=null;const w=new ce,L=new ce;let D=null;const O=new Bt(0);let W=0,H=e.width,X=e.height,B=1,J=null,nt=null;const ut=new ce(0,0,H,X),Mt=new ce(0,0,H,X);let At=!1;const Y=new ya;let tt=!1,it=!1;this.transmissionResolutionScale=1;const st=new se,Tt=new se,wt=new U,Lt=new ce,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Vt=!1;function he(){return E===null?B:1}let I=n;function Be(S,F){return e.getContext(S,F)}try{const S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${da}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),I===null){const F="webgl2";if(I=Be(F,S),I===null)throw Be(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let zt,Ht,St,re,xt,R,M,z,Z,j,q,yt,lt,pt,Wt,et,mt,Ct,Rt,gt,Gt,Ft,ie,N;function ot(){zt=new ym(I),zt.init(),Ft=new e0(I,zt),Ht=new fm(I,zt,t,Ft),St=new Qg(I,zt),Ht.reverseDepthBuffer&&f&&St.buffers.depth.setReversed(!0),re=new Sm(I),xt=new zg,R=new t0(I,zt,St,xt,Ht,Ft,re),M=new mm(x),z=new vm(x),Z=new Cu(I),ie=new dm(I,Z),j=new xm(I,Z,re,ie),q=new Tm(I,j,Z,re),Rt=new bm(I,Ht,R),et=new pm(xt),yt=new Bg(x,M,z,zt,Ht,ie,et),lt=new l0(x,xt),pt=new Gg,Wt=new qg(zt),Ct=new hm(x,M,z,St,q,p,l),mt=new jg(x,q,Ht),N=new c0(I,re,Ht,St),gt=new um(I,zt,re),Gt=new Mm(I,zt,re),re.programs=yt.programs,x.capabilities=Ht,x.extensions=zt,x.properties=xt,x.renderLists=pt,x.shadowMap=mt,x.state=St,x.info=re}ot();const $=new o0(x,I);this.xr=$,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const S=zt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=zt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(S){S!==void 0&&(B=S,this.setSize(H,X,!1))},this.getSize=function(S){return S.set(H,X)},this.setSize=function(S,F,G=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,X=F,e.width=Math.floor(S*B),e.height=Math.floor(F*B),G===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(H*B,X*B).floor()},this.setDrawingBufferSize=function(S,F,G){H=S,X=F,B=G,e.width=Math.floor(S*G),e.height=Math.floor(F*G),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(w)},this.getViewport=function(S){return S.copy(ut)},this.setViewport=function(S,F,G,V){S.isVector4?ut.set(S.x,S.y,S.z,S.w):ut.set(S,F,G,V),St.viewport(w.copy(ut).multiplyScalar(B).round())},this.getScissor=function(S){return S.copy(Mt)},this.setScissor=function(S,F,G,V){S.isVector4?Mt.set(S.x,S.y,S.z,S.w):Mt.set(S,F,G,V),St.scissor(L.copy(Mt).multiplyScalar(B).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(S){St.setScissorTest(At=S)},this.setOpaqueSort=function(S){J=S},this.setTransparentSort=function(S){nt=S},this.getClearColor=function(S){return S.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(S=!0,F=!0,G=!0){let V=0;if(S){let k=!1;if(E!==null){const Q=E.texture.format;k=Q===_a||Q===ga||Q===ma}if(k){const Q=E.texture.type,at=Q===xn||Q===ri||Q===hs||Q===Wi||Q===fa||Q===pa,ft=Ct.getClearColor(),_t=Ct.getClearAlpha(),Pt=ft.r,Dt=ft.g,bt=ft.b;at?(g[0]=Pt,g[1]=Dt,g[2]=bt,g[3]=_t,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Pt,_[1]=Dt,_[2]=bt,_[3]=_t,I.clearBufferiv(I.COLOR,0,_))}else V|=I.COLOR_BUFFER_BIT}F&&(V|=I.DEPTH_BUFFER_BIT),G&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Ct.dispose(),pt.dispose(),Wt.dispose(),xt.dispose(),M.dispose(),z.dispose(),q.dispose(),ie.dispose(),N.dispose(),yt.dispose(),$.dispose(),$.removeEventListener("sessionstart",ba),$.removeEventListener("sessionend",Ta),Hn.stop()};function K(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const S=re.autoReset,F=mt.enabled,G=mt.autoUpdate,V=mt.needsUpdate,k=mt.type;ot(),re.autoReset=S,mt.enabled=F,mt.autoUpdate=G,mt.needsUpdate=V,mt.type=k}function ct(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function It(S){const F=S.target;F.removeEventListener("dispose",It),ae(F)}function ae(S){be(S),xt.remove(S)}function be(S){const F=xt.get(S).programs;F!==void 0&&(F.forEach(function(G){yt.releaseProgram(G)}),S.isShaderMaterial&&yt.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,G,V,k,Q){F===null&&(F=Qt);const at=k.isMesh&&k.matrixWorld.determinant()<0,ft=th(S,F,G,V,k);St.setMaterial(V,at);let _t=G.index,Pt=1;if(V.wireframe===!0){if(_t=j.getWireframeAttribute(G),_t===void 0)return;Pt=2}const Dt=G.drawRange,bt=G.attributes.position;let Xt=Dt.start*Pt,Zt=(Dt.start+Dt.count)*Pt;Q!==null&&(Xt=Math.max(Xt,Q.start*Pt),Zt=Math.min(Zt,(Q.start+Q.count)*Pt)),_t!==null?(Xt=Math.max(Xt,0),Zt=Math.min(Zt,_t.count)):bt!=null&&(Xt=Math.max(Xt,0),Zt=Math.min(Zt,bt.count));const ue=Zt-Xt;if(ue<0||ue===1/0)return;ie.setup(k,V,ft,G,_t);let le,$t=gt;if(_t!==null&&(le=Z.get(_t),$t=Gt,$t.setIndex(le)),k.isMesh)V.wireframe===!0?(St.setLineWidth(V.wireframeLinewidth*he()),$t.setMode(I.LINES)):$t.setMode(I.TRIANGLES);else if(k.isLine){let Et=V.linewidth;Et===void 0&&(Et=1),St.setLineWidth(Et*he()),k.isLineSegments?$t.setMode(I.LINES):k.isLineLoop?$t.setMode(I.LINE_LOOP):$t.setMode(I.LINE_STRIP)}else k.isPoints?$t.setMode(I.POINTS):k.isSprite&&$t.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)$t.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))$t.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Et=k._multiDrawStarts,xe=k._multiDrawCounts,Kt=k._multiDrawCount,Ke=_t?Z.get(_t).bytesPerElement:1,hi=xt.get(V).currentProgram.getUniforms();for(let Fe=0;Fe<Kt;Fe++)hi.setValue(I,"_gl_DrawID",Fe),$t.render(Et[Fe]/Ke,xe[Fe])}else if(k.isInstancedMesh)$t.renderInstances(Xt,ue,k.count);else if(G.isInstancedBufferGeometry){const Et=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,xe=Math.min(G.instanceCount,Et);$t.renderInstances(Xt,ue,xe)}else $t.render(Xt,ue)};function jt(S,F,G){S.transparent===!0&&S.side===$e&&S.forceSinglePass===!1?(S.side=Ne,S.needsUpdate=!0,ms(S,F,G),S.side=Bn,S.needsUpdate=!0,ms(S,F,G),S.side=$e):ms(S,F,G)}this.compile=function(S,F,G=null){G===null&&(G=S),u=Wt.get(G),u.init(F),T.push(u),G.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),S!==G&&S.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(u.pushLight(k),k.castShadow&&u.pushShadow(k))}),u.setupLights();const V=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const Q=k.material;if(Q)if(Array.isArray(Q))for(let at=0;at<Q.length;at++){const ft=Q[at];jt(ft,G,k),V.add(ft)}else jt(Q,G,k),V.add(Q)}),T.pop(),u=null,V},this.compileAsync=function(S,F,G=null){const V=this.compile(S,F,G);return new Promise(k=>{function Q(){if(V.forEach(function(at){xt.get(at).currentProgram.isReady()&&V.delete(at)}),V.size===0){k(S);return}setTimeout(Q,10)}zt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let Ze=null;function cn(S){Ze&&Ze(S)}function ba(){Hn.stop()}function Ta(){Hn.start()}const Hn=new qc;Hn.setAnimationLoop(cn),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(S){Ze=S,$.setAnimationLoop(S),S===null?Hn.stop():Hn.start()},$.addEventListener("sessionstart",ba),$.addEventListener("sessionend",Ta),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,F,E),u=Wt.get(S,T.length),u.init(F),T.push(u),Tt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Y.setFromProjectionMatrix(Tt),it=this.localClippingEnabled,tt=et.init(this.clippingPlanes,it),m=pt.get(S,b.length),m.init(),b.push(m),$.enabled===!0&&$.isPresenting===!0){const Q=x.xr.getDepthSensingMesh();Q!==null&&wr(Q,F,-1/0,x.sortObjects)}wr(S,F,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(J,nt),Vt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Vt&&Ct.addToRenderList(m,S),this.info.render.frame++,tt===!0&&et.beginShadows();const G=u.state.shadowsArray;mt.render(G,S,F),tt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,k=m.transmissive;if(u.setupLights(),F.isArrayCamera){const Q=F.cameras;if(k.length>0)for(let at=0,ft=Q.length;at<ft;at++){const _t=Q[at];wa(V,k,S,_t)}Vt&&Ct.render(S);for(let at=0,ft=Q.length;at<ft;at++){const _t=Q[at];Ea(m,S,_t,_t.viewport)}}else k.length>0&&wa(V,k,S,F),Vt&&Ct.render(S),Ea(m,S,F);E!==null&&A===0&&(R.updateMultisampleRenderTarget(E),R.updateRenderTargetMipmap(E)),S.isScene===!0&&S.onAfterRender(x,S,F),ie.resetDefaultState(),v=-1,y=null,T.pop(),T.length>0?(u=T[T.length-1],tt===!0&&et.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function wr(S,F,G,V){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Y.intersectsSprite(S)){V&&Lt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Tt);const at=q.update(S),ft=S.material;ft.visible&&m.push(S,at,ft,G,Lt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Y.intersectsObject(S))){const at=q.update(S),ft=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Lt.copy(S.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),Lt.copy(at.boundingSphere.center)),Lt.applyMatrix4(S.matrixWorld).applyMatrix4(Tt)),Array.isArray(ft)){const _t=at.groups;for(let Pt=0,Dt=_t.length;Pt<Dt;Pt++){const bt=_t[Pt],Xt=ft[bt.materialIndex];Xt&&Xt.visible&&m.push(S,at,Xt,G,Lt.z,bt)}}else ft.visible&&m.push(S,at,ft,G,Lt.z,null)}}const Q=S.children;for(let at=0,ft=Q.length;at<ft;at++)wr(Q[at],F,G,V)}function Ea(S,F,G,V){const k=S.opaque,Q=S.transmissive,at=S.transparent;u.setupLightsView(G),tt===!0&&et.setGlobalState(x.clippingPlanes,G),V&&St.viewport(w.copy(V)),k.length>0&&ps(k,F,G),Q.length>0&&ps(Q,F,G),at.length>0&&ps(at,F,G),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function wa(S,F,G,V){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[V.id]===void 0&&(u.state.transmissionRenderTarget[V.id]=new oi(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?ds:xn,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));const Q=u.state.transmissionRenderTarget[V.id],at=V.viewport||w;Q.setSize(at.z*x.transmissionResolutionScale,at.w*x.transmissionResolutionScale);const ft=x.getRenderTarget();x.setRenderTarget(Q),x.getClearColor(O),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),Vt&&Ct.render(G);const _t=x.toneMapping;x.toneMapping=kn;const Pt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),u.setupLightsView(V),tt===!0&&et.setGlobalState(x.clippingPlanes,V),ps(S,G,V),R.updateMultisampleRenderTarget(Q),R.updateRenderTargetMipmap(Q),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let bt=0,Xt=F.length;bt<Xt;bt++){const Zt=F[bt],ue=Zt.object,le=Zt.geometry,$t=Zt.material,Et=Zt.group;if($t.side===$e&&ue.layers.test(V.layers)){const xe=$t.side;$t.side=Ne,$t.needsUpdate=!0,Aa(ue,G,V,le,$t,Et),$t.side=xe,$t.needsUpdate=!0,Dt=!0}}Dt===!0&&(R.updateMultisampleRenderTarget(Q),R.updateRenderTargetMipmap(Q))}x.setRenderTarget(ft),x.setClearColor(O,W),Pt!==void 0&&(V.viewport=Pt),x.toneMapping=_t}function ps(S,F,G){const V=F.isScene===!0?F.overrideMaterial:null;for(let k=0,Q=S.length;k<Q;k++){const at=S[k],ft=at.object,_t=at.geometry,Pt=V===null?at.material:V,Dt=at.group;ft.layers.test(G.layers)&&Aa(ft,F,G,_t,Pt,Dt)}}function Aa(S,F,G,V,k,Q){S.onBeforeRender(x,F,G,V,k,Q),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(x,F,G,V,S,Q),k.transparent===!0&&k.side===$e&&k.forceSinglePass===!1?(k.side=Ne,k.needsUpdate=!0,x.renderBufferDirect(G,F,V,k,S,Q),k.side=Bn,k.needsUpdate=!0,x.renderBufferDirect(G,F,V,k,S,Q),k.side=$e):x.renderBufferDirect(G,F,V,k,S,Q),S.onAfterRender(x,F,G,V,k,Q)}function ms(S,F,G){F.isScene!==!0&&(F=Qt);const V=xt.get(S),k=u.state.lights,Q=u.state.shadowsArray,at=k.state.version,ft=yt.getParameters(S,k.state,Q,F,G),_t=yt.getProgramCacheKey(ft);let Pt=V.programs;V.environment=S.isMeshStandardMaterial?F.environment:null,V.fog=F.fog,V.envMap=(S.isMeshStandardMaterial?z:M).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Pt===void 0&&(S.addEventListener("dispose",It),Pt=new Map,V.programs=Pt);let Dt=Pt.get(_t);if(Dt!==void 0){if(V.currentProgram===Dt&&V.lightsStateVersion===at)return Ra(S,ft),Dt}else ft.uniforms=yt.getUniforms(S),S.onBeforeCompile(ft,x),Dt=yt.acquireProgram(ft,_t),Pt.set(_t,Dt),V.uniforms=ft.uniforms;const bt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(bt.clippingPlanes=et.uniform),Ra(S,ft),V.needsLights=nh(S),V.lightsStateVersion=at,V.needsLights&&(bt.ambientLightColor.value=k.state.ambient,bt.lightProbe.value=k.state.probe,bt.directionalLights.value=k.state.directional,bt.directionalLightShadows.value=k.state.directionalShadow,bt.spotLights.value=k.state.spot,bt.spotLightShadows.value=k.state.spotShadow,bt.rectAreaLights.value=k.state.rectArea,bt.ltc_1.value=k.state.rectAreaLTC1,bt.ltc_2.value=k.state.rectAreaLTC2,bt.pointLights.value=k.state.point,bt.pointLightShadows.value=k.state.pointShadow,bt.hemisphereLights.value=k.state.hemi,bt.directionalShadowMap.value=k.state.directionalShadowMap,bt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,bt.spotShadowMap.value=k.state.spotShadowMap,bt.spotLightMatrix.value=k.state.spotLightMatrix,bt.spotLightMap.value=k.state.spotLightMap,bt.pointShadowMap.value=k.state.pointShadowMap,bt.pointShadowMatrix.value=k.state.pointShadowMatrix),V.currentProgram=Dt,V.uniformsList=null,Dt}function Ca(S){if(S.uniformsList===null){const F=S.currentProgram.getUniforms();S.uniformsList=sr.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function Ra(S,F){const G=xt.get(S);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function th(S,F,G,V,k){F.isScene!==!0&&(F=Qt),R.resetTextureUnits();const Q=F.fog,at=V.isMeshStandardMaterial?F.environment:null,ft=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:$i,_t=(V.isMeshStandardMaterial?z:M).get(V.envMap||at),Pt=V.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Dt=!!G.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),bt=!!G.morphAttributes.position,Xt=!!G.morphAttributes.normal,Zt=!!G.morphAttributes.color;let ue=kn;V.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ue=x.toneMapping);const le=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,$t=le!==void 0?le.length:0,Et=xt.get(V),xe=u.state.lights;if(tt===!0&&(it===!0||S!==y)){const Ae=S===y&&V.id===v;et.setState(V,S,Ae)}let Kt=!1;V.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==xe.state.version||Et.outputColorSpace!==ft||k.isBatchedMesh&&Et.batching===!1||!k.isBatchedMesh&&Et.batching===!0||k.isBatchedMesh&&Et.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Et.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Et.instancing===!1||!k.isInstancedMesh&&Et.instancing===!0||k.isSkinnedMesh&&Et.skinning===!1||!k.isSkinnedMesh&&Et.skinning===!0||k.isInstancedMesh&&Et.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Et.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Et.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Et.instancingMorph===!1&&k.morphTexture!==null||Et.envMap!==_t||V.fog===!0&&Et.fog!==Q||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==et.numPlanes||Et.numIntersection!==et.numIntersection)||Et.vertexAlphas!==Pt||Et.vertexTangents!==Dt||Et.morphTargets!==bt||Et.morphNormals!==Xt||Et.morphColors!==Zt||Et.toneMapping!==ue||Et.morphTargetsCount!==$t)&&(Kt=!0):(Kt=!0,Et.__version=V.version);let Ke=Et.currentProgram;Kt===!0&&(Ke=ms(V,F,k));let hi=!1,Fe=!1,Zi=!1;const oe=Ke.getUniforms(),ze=Et.uniforms;if(St.useProgram(Ke.program)&&(hi=!0,Fe=!0,Zi=!0),V.id!==v&&(v=V.id,Fe=!0),hi||y!==S){St.buffers.depth.getReversed()?(st.copy(S.projectionMatrix),Dd(st),Ld(st),oe.setValue(I,"projectionMatrix",st)):oe.setValue(I,"projectionMatrix",S.projectionMatrix),oe.setValue(I,"viewMatrix",S.matrixWorldInverse);const De=oe.map.cameraPosition;De!==void 0&&De.setValue(I,wt.setFromMatrixPosition(S.matrixWorld)),Ht.logarithmicDepthBuffer&&oe.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&oe.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,Fe=!0,Zi=!0)}if(k.isSkinnedMesh){oe.setOptional(I,k,"bindMatrix"),oe.setOptional(I,k,"bindMatrixInverse");const Ae=k.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),oe.setValue(I,"boneTexture",Ae.boneTexture,R))}k.isBatchedMesh&&(oe.setOptional(I,k,"batchingTexture"),oe.setValue(I,"batchingTexture",k._matricesTexture,R),oe.setOptional(I,k,"batchingIdTexture"),oe.setValue(I,"batchingIdTexture",k._indirectTexture,R),oe.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&oe.setValue(I,"batchingColorTexture",k._colorsTexture,R));const He=G.morphAttributes;if((He.position!==void 0||He.normal!==void 0||He.color!==void 0)&&Rt.update(k,G,Ke),(Fe||Et.receiveShadow!==k.receiveShadow)&&(Et.receiveShadow=k.receiveShadow,oe.setValue(I,"receiveShadow",k.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ze.envMap.value=_t,ze.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&F.environment!==null&&(ze.envMapIntensity.value=F.environmentIntensity),Fe&&(oe.setValue(I,"toneMappingExposure",x.toneMappingExposure),Et.needsLights&&eh(ze,Zi),Q&&V.fog===!0&&lt.refreshFogUniforms(ze,Q),lt.refreshMaterialUniforms(ze,V,B,X,u.state.transmissionRenderTarget[S.id]),sr.upload(I,Ca(Et),ze,R)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(sr.upload(I,Ca(Et),ze,R),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&oe.setValue(I,"center",k.center),oe.setValue(I,"modelViewMatrix",k.modelViewMatrix),oe.setValue(I,"normalMatrix",k.normalMatrix),oe.setValue(I,"modelMatrix",k.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Ae=V.uniformsGroups;for(let De=0,Ar=Ae.length;De<Ar;De++){const Gn=Ae[De];N.update(Gn,Ke),N.bind(Gn,Ke)}}return Ke}function eh(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function nh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(S,F,G){xt.get(S.texture).__webglTexture=F,xt.get(S.depthTexture).__webglTexture=G;const V=xt.get(S);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=G===void 0,V.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,F){const G=xt.get(S);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};const ih=I.createFramebuffer();this.setRenderTarget=function(S,F=0,G=0){E=S,C=F,A=G;let V=!0,k=null,Q=!1,at=!1;if(S){const _t=xt.get(S);if(_t.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(_t.__webglFramebuffer===void 0)R.setupRenderTarget(S);else if(_t.__hasExternalTextures)R.rebindTextures(S,xt.get(S.texture).__webglTexture,xt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const bt=S.depthTexture;if(_t.__boundDepthTexture!==bt){if(bt!==null&&xt.has(bt)&&(S.width!==bt.image.width||S.height!==bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(S)}}const Pt=S.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(at=!0);const Dt=xt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Dt[F])?k=Dt[F][G]:k=Dt[F],Q=!0):S.samples>0&&R.useMultisampledRTT(S)===!1?k=xt.get(S).__webglMultisampledFramebuffer:Array.isArray(Dt)?k=Dt[G]:k=Dt,w.copy(S.viewport),L.copy(S.scissor),D=S.scissorTest}else w.copy(ut).multiplyScalar(B).floor(),L.copy(Mt).multiplyScalar(B).floor(),D=At;if(G!==0&&(k=ih),St.bindFramebuffer(I.FRAMEBUFFER,k)&&V&&St.drawBuffers(S,k),St.viewport(w),St.scissor(L),St.setScissorTest(D),Q){const _t=xt.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,_t.__webglTexture,G)}else if(at){const _t=xt.get(S.texture),Pt=F;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.__webglTexture,G,Pt)}else if(S!==null&&G!==0){const _t=xt.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_t.__webglTexture,G)}v=-1},this.readRenderTargetPixels=function(S,F,G,V,k,Q,at){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=xt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&at!==void 0&&(ft=ft[at]),ft){St.bindFramebuffer(I.FRAMEBUFFER,ft);try{const _t=S.texture,Pt=_t.format,Dt=_t.type;if(!Ht.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ht.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-V&&G>=0&&G<=S.height-k&&I.readPixels(F,G,V,k,Ft.convert(Pt),Ft.convert(Dt),Q)}finally{const _t=E!==null?xt.get(E).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(S,F,G,V,k,Q,at){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=xt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&at!==void 0&&(ft=ft[at]),ft){const _t=S.texture,Pt=_t.format,Dt=_t.type;if(!Ht.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ht.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=S.width-V&&G>=0&&G<=S.height-k){St.bindFramebuffer(I.FRAMEBUFFER,ft);const bt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,bt),I.bufferData(I.PIXEL_PACK_BUFFER,Q.byteLength,I.STREAM_READ),I.readPixels(F,G,V,k,Ft.convert(Pt),Ft.convert(Dt),0);const Xt=E!==null?xt.get(E).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,Xt);const Zt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Pd(I,Zt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,bt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Q),I.deleteBuffer(bt),I.deleteSync(Zt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,F=null,G=0){S.isTexture!==!0&&(Pi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,S=arguments[1]);const V=Math.pow(2,-G),k=Math.floor(S.image.width*V),Q=Math.floor(S.image.height*V),at=F!==null?F.x:0,ft=F!==null?F.y:0;R.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,at,ft,k,Q),St.unbindTexture()};const sh=I.createFramebuffer(),rh=I.createFramebuffer();this.copyTextureToTexture=function(S,F,G=null,V=null,k=0,Q=null){S.isTexture!==!0&&(Pi("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,S=arguments[1],F=arguments[2],Q=arguments[3]||0,G=null),Q===null&&(k!==0?(Pi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=k,k=0):Q=0);let at,ft,_t,Pt,Dt,bt,Xt,Zt,ue;const le=S.isCompressedTexture?S.mipmaps[Q]:S.image;if(G!==null)at=G.max.x-G.min.x,ft=G.max.y-G.min.y,_t=G.isBox3?G.max.z-G.min.z:1,Pt=G.min.x,Dt=G.min.y,bt=G.isBox3?G.min.z:0;else{const He=Math.pow(2,-k);at=Math.floor(le.width*He),ft=Math.floor(le.height*He),S.isDataArrayTexture?_t=le.depth:S.isData3DTexture?_t=Math.floor(le.depth*He):_t=1,Pt=0,Dt=0,bt=0}V!==null?(Xt=V.x,Zt=V.y,ue=V.z):(Xt=0,Zt=0,ue=0);const $t=Ft.convert(F.format),Et=Ft.convert(F.type);let xe;F.isData3DTexture?(R.setTexture3D(F,0),xe=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),xe=I.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),xe=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const Kt=I.getParameter(I.UNPACK_ROW_LENGTH),Ke=I.getParameter(I.UNPACK_IMAGE_HEIGHT),hi=I.getParameter(I.UNPACK_SKIP_PIXELS),Fe=I.getParameter(I.UNPACK_SKIP_ROWS),Zi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,le.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,le.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Dt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,bt);const oe=S.isDataArrayTexture||S.isData3DTexture,ze=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){const He=xt.get(S),Ae=xt.get(F),De=xt.get(He.__renderTarget),Ar=xt.get(Ae.__renderTarget);St.bindFramebuffer(I.READ_FRAMEBUFFER,De.__webglFramebuffer),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ar.__webglFramebuffer);for(let Gn=0;Gn<_t;Gn++)oe&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.get(S).__webglTexture,k,bt+Gn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.get(F).__webglTexture,Q,ue+Gn)),I.blitFramebuffer(Pt,Dt,at,ft,Xt,Zt,at,ft,I.DEPTH_BUFFER_BIT,I.NEAREST);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||xt.has(S)){const He=xt.get(S),Ae=xt.get(F);St.bindFramebuffer(I.READ_FRAMEBUFFER,sh),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,rh);for(let De=0;De<_t;De++)oe?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,He.__webglTexture,k,bt+De):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,He.__webglTexture,k),ze?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ae.__webglTexture,Q,ue+De):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ae.__webglTexture,Q),k!==0?I.blitFramebuffer(Pt,Dt,at,ft,Xt,Zt,at,ft,I.COLOR_BUFFER_BIT,I.NEAREST):ze?I.copyTexSubImage3D(xe,Q,Xt,Zt,ue+De,Pt,Dt,at,ft):I.copyTexSubImage2D(xe,Q,Xt,Zt,Pt,Dt,at,ft);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ze?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(xe,Q,Xt,Zt,ue,at,ft,_t,$t,Et,le.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(xe,Q,Xt,Zt,ue,at,ft,_t,$t,le.data):I.texSubImage3D(xe,Q,Xt,Zt,ue,at,ft,_t,$t,Et,le):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Q,Xt,Zt,at,ft,$t,Et,le.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Q,Xt,Zt,le.width,le.height,$t,le.data):I.texSubImage2D(I.TEXTURE_2D,Q,Xt,Zt,at,ft,$t,Et,le);I.pixelStorei(I.UNPACK_ROW_LENGTH,Kt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ke),I.pixelStorei(I.UNPACK_SKIP_PIXELS,hi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Fe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zi),Q===0&&F.generateMipmaps&&I.generateMipmap(xe),St.unbindTexture()},this.copyTextureToTexture3D=function(S,F,G=null,V=null,k=0){return S.isTexture!==!0&&(Pi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,V=arguments[1]||null,S=arguments[2],F=arguments[3],k=arguments[4]||0),Pi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,F,G,V,k)},this.initRenderTarget=function(S){xt.get(S).__webglFramebuffer===void 0&&R.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?R.setTextureCube(S,0):S.isData3DTexture?R.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?R.setTexture2DArray(S,0):R.setTexture2D(S,0),St.unbindTexture()},this.resetState=function(){C=0,A=0,E=null,St.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}}const ql={type:"change"},Sa={type:"start"},Qc={type:"end"},$s=new Tr,Zl=new Dn,d0=Math.cos(70*Cd.DEG2RAD),me=new U,Ie=2*Math.PI,ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},uo=1e-6;class u0 extends wu{constructor(t,e=null){super(t,e),this.state=ne.NONE,this.enabled=!0,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fi.ROTATE,MIDDLE:Fi.DOLLY,RIGHT:Fi.PAN},this.touches={ONE:Nn.ROTATE,TWO:Nn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new ai,this._lastTargetPosition=new U,this._quat=new ai().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Sl,this._sphericalDelta=new Sl,this._scale=1,this._panOffset=new U,this._rotateStart=new ht,this._rotateEnd=new ht,this._rotateDelta=new ht,this._panStart=new ht,this._panEnd=new ht,this._panDelta=new ht,this._dollyStart=new ht,this._dollyEnd=new ht,this._dollyDelta=new ht,this._dollyDirection=new U,this._mouse=new ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=p0.bind(this),this._onPointerDown=f0.bind(this),this._onPointerUp=m0.bind(this),this._onContextMenu=S0.bind(this),this._onMouseWheel=v0.bind(this),this._onKeyDown=y0.bind(this),this._onTouchStart=x0.bind(this),this._onTouchMove=M0.bind(this),this._onMouseDown=g0.bind(this),this._onMouseMove=_0.bind(this),this._interceptControlDown=b0.bind(this),this._interceptControlUp=T0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ql),this.update(),this.state=ne.NONE}update(t=null){const e=this.object.position;me.copy(e).sub(this.target),me.applyQuaternion(this._quat),this._spherical.setFromVector3(me),this.autoRotate&&this.state===ne.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Ie:n>Math.PI&&(n-=Ie),i<-Math.PI?i+=Ie:i>Math.PI&&(i-=Ie),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(me.setFromSpherical(this._spherical),me.applyQuaternion(this._quatInverse),e.copy(this.target).add(me),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=me.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=me.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):($s.origin.copy(this.object.position),$s.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot($s.direction))<d0?this.object.lookAt(this.target):(Zl.setFromNormalAndCoplanarPoint(this.object.up,this.target),$s.intersectPlane(Zl,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>uo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>uo||this._lastTargetPosition.distanceToSquared(this.target)>uo?(this.dispatchEvent(ql),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ie/60*this.autoRotateSpeed*t:Ie/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){me.setFromMatrixColumn(e,0),me.multiplyScalar(-t),this._panOffset.add(me)}_panUp(t,e){this.screenSpacePanning===!0?me.setFromMatrixColumn(e,1):(me.setFromMatrixColumn(e,0),me.crossVectors(this.object.up,me)),me.multiplyScalar(t),this._panOffset.add(me)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;me.copy(i).sub(this.target);let r=me.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ie*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ie*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Ie*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Ie*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Ie*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Ie*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ie*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ie*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),i=.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ht,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function f0(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function p0(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function m0(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qc),this.state=ne.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function g0(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Fi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ne.DOLLY;break;case Fi.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ne.ROTATE}break;case Fi.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ne.PAN}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(Sa)}function _0(s){switch(this.state){case ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function v0(s){this.enabled===!1||this.enableZoom===!1||this.state!==ne.NONE||(s.preventDefault(),this.dispatchEvent(Sa),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Qc))}function y0(s){this.enabled!==!1&&this._handleKeyDown(s)}function x0(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Nn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ne.TOUCH_ROTATE;break;case Nn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ne.TOUCH_PAN;break;default:this.state=ne.NONE}break;case 2:switch(this.touches.TWO){case Nn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ne.TOUCH_DOLLY_PAN;break;case Nn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ne.TOUCH_DOLLY_ROTATE;break;default:this.state=ne.NONE}break;default:this.state=ne.NONE}this.state!==ne.NONE&&this.dispatchEvent(Sa)}function M0(s){switch(this._trackPointer(s),this.state){case ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ne.NONE}}function S0(s){this.enabled!==!1&&s.preventDefault()}function b0(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function T0(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Me=40,E0=42,Ys=-2.8,qs=1024;class w0{container;grid;callbacks;state;geoRenderer=null;renderer=null;scene;camera;controls;terrainGeo;terrainMat;terrainMesh;skirtGeos=null;texCanvas;texCtx;baseReliefCanvas;terrainTexture;contourCache=new Map;lastTextureKey="";lastExaggeration=-1;landmarksGroup;markersGroup;transectGroup;routeGroup;waterGroup;inspectGroup;hoverGroup;transect=null;route=[];markers=[];inspectPoint=null;hoverPoint=null;waterDrops=[];markerHitMeshes=[];dropletGeo;dropletMat;pointerDownPos=null;activePointers=new Set;raycaster=new Eu;resizeObserver;rafId=null;destroyed=!1;constructor(t){this.container=t.container,this.grid=t.grid,this.state={...t.initialState},this.callbacks=t.callbacks,this.texCanvas=document.createElement("canvas"),this.texCanvas.width=qs,this.texCanvas.height=qs;const e=this.texCanvas.getContext("2d");if(!e)throw new Error("Failed to create 3D texture canvas context");this.texCtx=e,this.baseReliefCanvas=uc(this.grid,.22),this.container.innerHTML="";try{this.initThree()}catch(n){this.renderFallbackMessage(n instanceof Error?n.message:"WebGL unavailable"),this.resizeObserver=new ResizeObserver(()=>{});return}this.resizeObserver=new ResizeObserver(()=>{this.resize()}),this.resizeObserver.observe(this.container),this.updateTerrainGeometry(),this.rebuildTexture(!0),this.rebuildLandmarks(),this.resize(),this.startLoop()}renderFallbackMessage(t){const e=document.createElement("div");e.style.cssText="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;color:#334155;background:#eef2f6;font-family:Sarabun,sans-serif;",e.innerHTML=`<div style="font-weight:700;font-size:16px;margin-bottom:6px;">ไม่สามารถเปิดมุมมอง 3 มิติ (WebGL) ได้บนอุปกรณ์นี้</div><div style="font-size:13px;color:#64748b;">กรุณาใช้มุมมองแผนที่ 2 มิติ (${t})</div>`,this.container.appendChild(e)}initThree(){const t=new h0({antialias:!0,alpha:!1,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.toneMapping=gc,t.toneMappingExposure=1.04;const e=t.domElement;e.className="topo3d-canvas",e.style.width="100%",e.style.height="100%",e.style.display="block",e.style.touchAction="none",e.style.userSelect="none",e.setAttribute("aria-label","แบบจำลองภูมิประเทศ 3 มิติ พื้นที่ศึกษาจังหวัดยะลา"),this.container.appendChild(e),this.renderer=t,this.scene=new eu,this.scene.background=new Bt("#e6eef5"),this.camera=new Xe(42,1,.2,320),this.camera.position.set(0,31,41),this.controls=new u0(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.target.set(0,1.8,0),this.controls.minPolarAngle=.14,this.controls.maxPolarAngle=Math.PI*.47,this.controls.minDistance=12,this.controls.maxDistance=95,this.controls.screenSpacePanning=!1,this.controls.touches={ONE:Nn.ROTATE,TWO:Nn.DOLLY_PAN},this.controls.update();const n=new Mu(16317439,8154980,.92);this.scene.add(n);const i=new yl(16775920,1.15);i.position.set(-28,44,-24),this.scene.add(i);const r=new yl(14412542,.32);r.position.set(26,20,28),this.scene.add(r);const o=new qt(new si(Me*1.12,Me*1.12),new Pn({color:"#cbd5e1",transparent:!0,opacity:.45}));o.rotation.x=-Math.PI/2,o.position.y=Ys-.04,this.scene.add(o);const a=this.grid.gridSize-1;this.terrainGeo=new si(Me,Me,a,a),this.terrainGeo.rotateX(-Math.PI/2),this.terrainTexture=new ml(this.texCanvas),this.terrainTexture.colorSpace=Ue,this.terrainTexture.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),this.terrainTexture.wrapS=gn,this.terrainTexture.wrapT=gn,this.terrainMat=new Ve({map:this.terrainTexture,roughness:.86,metalness:.02}),this.terrainMesh=new qt(this.terrainGeo,this.terrainMat),this.scene.add(this.terrainMesh),this.buildSideSkirts(),this.buildNorthIndicator(),this.landmarksGroup=new tn,this.markersGroup=new tn,this.transectGroup=new tn,this.routeGroup=new tn,this.waterGroup=new tn,this.inspectGroup=new tn,this.hoverGroup=new tn,this.scene.add(this.landmarksGroup,this.markersGroup,this.transectGroup,this.routeGroup,this.waterGroup,this.inspectGroup,this.hoverGroup),this.dropletGeo=new Ln(.28,12,10),this.dropletMat=new Ve({color:"#38bdf8",emissive:"#0284c7",emissiveIntensity:.5,roughness:.2}),e.addEventListener("pointerdown",this.handlePointerDown),e.addEventListener("pointerup",this.handlePointerUp),e.addEventListener("pointercancel",this.handlePointerCancel)}buildSideSkirts(){const t=this.grid.gridSize,e=()=>{const c=new Float32Array(t*2*3),d=[];for(let f=0;f<t-1;f++){const p=f*2,g=f*2+1,_=(f+1)*2,m=(f+1)*2+1;d.push(p,g,_,_,g,m)}const h=new Se;return h.setAttribute("position",new qe(c,3)),h.setIndex(d),h},n=new Ve({color:"#4a403a",roughness:.94,metalness:.04,side:$e}),i=e(),r=e(),o=e(),a=e();this.skirtGeos={north:i,south:r,west:o,east:a},this.scene.add(new qt(i,n),new qt(r,n),new qt(o,n),new qt(a,n));const l=new qt(new si(Me,Me),new Ve({color:"#332c28",roughness:.98}));l.rotation.x=Math.PI/2,l.position.y=Ys,this.scene.add(l)}buildNorthIndicator(){const t=this.createBadgeSprite("N ทิศเหนือ","#0f172a","#ffffff",160,44);t.position.set(0,Ys+1.2,-Me*.5-2.4),t.scale.set(5.4,1.5,1),this.scene.add(t)}elevToY(t){const e=Math.max(.5,this.state.verticalExaggeration);return(t-E0)/this.grid.worldSize*Me*1.45*e}worldTo3D(t,e,n=0){const i=(t/this.grid.worldSize-.5)*Me,r=(.5-e/this.grid.worldSize)*Me,o=this.elevToY(de(t,e))+n;return new U(i,o,r)}threeToWorld(t){const e=(t.x/Me+.5)*this.grid.worldSize,n=(.5-t.z/Me)*this.grid.worldSize;return{x:Math.max(0,Math.min(this.grid.worldSize,e)),y:Math.max(0,Math.min(this.grid.worldSize,n))}}updateTerrainGeometry(){if(!this.renderer||!this.terrainGeo)return;const{gridSize:t,elevations:e}=this.grid,n=this.terrainGeo.attributes.position;for(let i=0;i<t;i++){const r=t-1-i;for(let o=0;o<t;o++){const a=i*t+o,l=e[r*t+o];n.setY(a,this.elevToY(l))}}if(n.needsUpdate=!0,this.terrainGeo.computeVertexNormals(),this.terrainGeo.computeBoundingSphere(),this.skirtGeos){const i=Me*.5,r=(o,a)=>{const l=o.attributes.position;for(let c=0;c<t;c++){const{x:d,z:h,elev:f}=a(c),p=this.elevToY(f);l.setXYZ(c*2,d,p,h),l.setXYZ(c*2+1,d,Ys,h)}l.needsUpdate=!0,o.computeVertexNormals()};r(this.skirtGeos.north,o=>({x:(o/(t-1)-.5)*Me,z:-i,elev:e[(t-1)*t+o]})),r(this.skirtGeos.south,o=>({x:(o/(t-1)-.5)*Me,z:i,elev:e[o]})),r(this.skirtGeos.west,o=>({x:-i,z:(.5-o/(t-1))*Me,elev:e[o*t]})),r(this.skirtGeos.east,o=>({x:i,z:(.5-o/(t-1))*Me,elev:e[o*t+(t-1)]}))}this.lastExaggeration=this.state.verticalExaggeration}getContours(t){let e=this.contourCache.get(t);return e||(e=fc(this.grid,t),this.contourCache.set(t,e)),e}getTextureKey(){const t=this.state;return[t.contourInterval,t.showHydrology?1:0,t.showLandforms?1:0,t.showGeology?1:0,Math.round(t.geologyOpacity*100),t.showFaults?1:0,t.showStrikeDip?1:0,t.showLandslideRisk?1:0,this.geoRenderer?1:0].join("|")}rebuildTexture(t=!1){if(!this.renderer)return;const e=this.getTextureKey();if(!t&&e===this.lastTextureKey)return;this.lastTextureKey=e;const n=this.texCtx,i=qs,r=qs,o=this.grid.worldSize,a=i/o,l=h=>({cx:h.x*a,cy:(o-h.y)*a});n.clearRect(0,0,i,r),n.imageSmoothingEnabled=!0,n.drawImage(this.baseReliefCanvas,0,0,i,r),this.geoRenderer&&(this.state.showGeology||this.state.showLandslideRisk)&&this.geoRenderer.paintGeologyOnTextureCanvas(n,i,r,this.state,this.grid),n.save(),n.strokeStyle="rgba(30, 41, 59, 0.12)",n.lineWidth=1,n.beginPath();for(let h=500;h<o;h+=500){const f=h*a,p=(o-h)*a;n.moveTo(f,0),n.lineTo(f,r),n.moveTo(0,p),n.lineTo(i,p)}n.stroke(),n.restore();const c=this.getContours(this.state.contourInterval),d=this.state.showGeology||this.state.showLandslideRisk;n.save(),n.lineCap="round",n.strokeStyle=d?"rgba(30, 18, 8, 0.56)":"rgba(102, 62, 28, 0.55)",n.lineWidth=1.25,n.beginPath();for(const h of c)if(!h.isIndex)for(const f of h.segments)n.moveTo(f.x1*a,(o-f.y1)*a),n.lineTo(f.x2*a,(o-f.y2)*a);n.stroke(),n.strokeStyle=d?"rgba(20, 12, 6, 0.88)":"rgba(78, 42, 16, 0.86)",n.lineWidth=2.6,n.beginPath();for(const h of c)if(h.isIndex)for(const f of h.segments)n.moveTo(f.x1*a,(o-f.y1)*a),n.lineTo(f.x2*a,(o-f.y2)*a);if(n.stroke(),n.restore(),this.state.showLandforms){n.save(),n.strokeStyle="rgba(146, 54, 34, 0.88)",n.lineWidth=3.2,n.setLineDash([12,9]);for(const h of this.grid.ridges)n.beginPath(),h.points.forEach((f,p)=>{const g=l(f);p===0?n.moveTo(g.cx,g.cy):n.lineTo(g.cx,g.cy)}),n.stroke();n.restore()}if(this.state.showHydrology){n.save(),n.lineCap="round",n.lineJoin="round";for(const h of this.grid.streams){if(h.points.length<2)continue;const f=h.points.map(l);n.beginPath(),f.forEach((p,g)=>g===0?n.moveTo(p.cx,p.cy):n.lineTo(p.cx,p.cy)),n.strokeStyle="rgba(255, 255, 255, 0.88)",n.lineWidth=h.isMain?10:7,n.stroke(),n.strokeStyle=h.isMain?"#0284c7":"#2563eb",n.lineWidth=h.isMain?6:4,n.stroke()}n.restore()}this.geoRenderer&&(this.state.showFaults||this.state.showStrikeDip)&&(n.save(),this.geoRenderer.paintStructuralSymbols(n,i,r,o,this.state,l),n.restore()),this.terrainTexture.needsUpdate=!0}clearGroup(t){for(;t.children.length>0;){const e=t.children[0];t.remove(e),e.traverse(n=>{if(n instanceof qt||n instanceof Qr){if(n.geometry&&n.geometry!==this.dropletGeo&&n.geometry.dispose(),n.material&&n.material!==this.dropletMat){const i=Array.isArray(n.material)?n.material:[n.material];for(const r of i)r.dispose()}}else n instanceof ul&&(n.material.map&&n.material.map.dispose(),n.material.dispose())})}}createBadgeSprite(t,e,n,i=256,r=64){const o=document.createElement("canvas");o.width=i,o.height=r;const a=o.getContext("2d"),l=r*.36;a.fillStyle=e,a.strokeStyle="#ffffff",a.lineWidth=4,a.beginPath(),a.moveTo(l+2,2),a.arcTo(i-2,2,i-2,r-2,l),a.arcTo(i-2,r-2,2,r-2,l),a.arcTo(2,r-2,2,2,l),a.arcTo(2,2,i-2,2,l),a.closePath(),a.fill(),a.stroke(),a.font=`700 ${Math.round(r*.46)}px 'Sarabun', system-ui, sans-serif`,a.fillStyle=n,a.textAlign="center",a.textBaseline="middle",a.fillText(t,i*.5,r*.52);const c=new ml(o);c.colorSpace=Ue;const d=new Bc({map:c,transparent:!0,depthTest:!1}),h=new ul(d);return h.renderOrder=20,h}rebuildLandmarks(){if(this.renderer&&(this.clearGroup(this.landmarksGroup),!!this.state.showLandmarks))for(const t of this.grid.landmarks){const e=this.worldTo3D(t.x,t.y,.05),n=t.category==="peak"?1.8:1.5,i=t.category==="village"?"#0f766e":t.category==="shelter"?"#1d4ed8":t.category==="peak"?"#92400e":"#0284c7",r=new qt(new Di(.06,.06,n,8),new Pn({color:"#ffffff"}));r.position.set(e.x,e.y+n*.5,e.z),this.landmarksGroup.add(r);const o=new qt(new Ln(.28,12,10),new Ve({color:i,roughness:.35}));o.position.set(e.x,e.y+n,e.z),this.landmarksGroup.add(o);const a=this.createBadgeSprite(t.shortLabel,i,"#ffffff",320,56);a.position.set(e.x,e.y+n+.95,e.z),a.scale.set(5.4,.96,1),this.landmarksGroup.add(a)}}rebuildMarkers(){if(this.renderer){this.clearGroup(this.markersGroup),this.markerHitMeshes=[];for(const t of this.markers){const e=this.worldTo3D(t.x,t.y,.08),n=t.selected?2.8:2.2,i=new qt(new Di(.09,.09,n,10),new Pn({color:"#ffffff"}));i.position.set(e.x,e.y+n*.5,e.z),this.markersGroup.add(i);const r=new qt(new Ln(t.selected?.62:.48,16,14),new Ve({color:t.color,emissive:t.color,emissiveIntensity:t.selected?.45:.18,roughness:.25}));if(r.position.set(e.x,e.y+n,e.z),this.markersGroup.add(r),this.markerHitMeshes.push({mesh:r,marker:t}),t.selected){const c=new qt(new _r(.75,1.08,24),new Pn({color:t.color,side:$e,transparent:!0,opacity:.85}));c.rotation.x=-Math.PI/2,c.position.set(e.x,e.y+.12,e.z),this.markersGroup.add(c)}const o=t.label.trim(),a=t.badge&&!o.startsWith(t.badge)?`${t.badge} ${o}`:o,l=this.createBadgeSprite(a,t.color,"#ffffff",300,58);l.position.set(e.x,e.y+n+1.15,e.z),l.scale.set(5.4,1.05,1),this.markersGroup.add(l)}}}rebuildTransect(){if(!this.renderer||(this.clearGroup(this.transectGroup),!this.transect))return;const{start:t,end:e}=this.transect;if(Math.hypot(e.x-t.x,e.y-t.y)<20)return;const i=96,r=[];for(let d=0;d<=i;d++){const h=d/i,f=t.x+(e.x-t.x)*h,p=t.y+(e.y-t.y)*h;r.push(this.worldTo3D(f,p,.22))}const o=new Vc(r),a=new vr(o,i,.14,8,!1),l=new Ve({color:"#7c3aed",emissive:"#6d28d9",emissiveIntensity:.35,roughness:.3});this.transectGroup.add(new qt(a,l));const c=[{pt:t,label:"A"},{pt:e,label:"B"}];for(const d of c){const h=this.worldTo3D(d.pt.x,d.pt.y,.08),f=2.6,p=new qt(new Di(.1,.1,f,10),new Ve({color:"#7c3aed",emissive:"#5b21b6",emissiveIntensity:.3}));p.position.set(h.x,h.y+f*.5,h.z),this.transectGroup.add(p);const g=this.createBadgeSprite(d.label,"#7c3aed","#ffffff",96,96);g.position.set(h.x,h.y+f+.65,h.z),g.scale.set(1.65,1.65,1),this.transectGroup.add(g)}}rebuildRoute(){if(this.renderer&&(this.clearGroup(this.routeGroup),this.route.length!==0)){if(this.route.length>=2)for(let t=0;t<this.route.length-1;t++){const e=this.route[t],n=this.route[t+1],i=Math.hypot(n.x-e.x,n.y-e.y),r=Math.max(4,Math.ceil(i/45));for(let o=0;o<r;o++){const a=o/r,l=(o+1)/r,c=e.x+(n.x-e.x)*a,d=e.y+(n.y-e.y)*a,h=e.x+(n.x-e.x)*l,f=e.y+(n.y-e.y)*l,p=Math.hypot(h-c,f-d)||1,g=de(c,d),_=de(h,f),m=Math.atan(Math.abs(_-g)/p)*180/Math.PI,u=we((c+h)*.5,(d+f)*.5).slopeDeg,b=Math.max(m,u*.88),T=os(b),x=this.worldTo3D(c,d,.28),P=this.worldTo3D(h,f,.28),C=new Wc(x,P),A=new qt(new vr(C,2,.16,6,!1),new Ve({color:T,emissive:T,emissiveIntensity:.25,roughness:.35}));this.routeGroup.add(A)}}this.route.forEach((t,e)=>{const n=this.worldTo3D(t.x,t.y,.34),i=e===0,r=e===this.route.length-1&&this.route.length>1,o=i?"#0f766e":r?"#2563eb":"#1e293b",a=new qt(new Ln(i||r?.38:.26,12,10),new Ve({color:o,roughness:.3}));a.position.copy(n),this.routeGroup.add(a)})}}rebuildInspect(){if(!this.renderer||(this.clearGroup(this.inspectGroup),!this.inspectPoint))return;const t=this.worldTo3D(this.inspectPoint.x,this.inspectPoint.y,.08),e=2,n=new qt(new _r(.45,.72,24),new Pn({color:"#0f766e",side:$e}));n.rotation.x=-Math.PI/2,n.position.set(t.x,t.y+.08,t.z),this.inspectGroup.add(n);const i=new qt(new Di(.07,.07,e,8),new Pn({color:"#0f766e"}));i.position.set(t.x,t.y+e*.5,t.z),this.inspectGroup.add(i);const r=new qt(new Ln(.32,14,12),new Ve({color:"#14b8a6",emissive:"#0f766e",emissiveIntensity:.4}));r.position.set(t.x,t.y+e,t.z),this.inspectGroup.add(r)}rebuildHover(){if(!this.renderer||(this.clearGroup(this.hoverGroup),!this.hoverPoint))return;const t=this.worldTo3D(this.hoverPoint.x,this.hoverPoint.y,.42),e=new qt(new Ln(.42,16,14),new Ve({color:"#f97316",emissive:"#ea580c",emissiveIntensity:.65,roughness:.2}));e.position.copy(t),this.hoverGroup.add(e);const n=new Se().setFromPoints([this.worldTo3D(this.hoverPoint.x,this.hoverPoint.y,.04),t]),i=new Qr(n,new ea({color:"#f97316"}));this.hoverGroup.add(i)}rebuildWaterDropGeometries(){if(this.renderer)for(const t of this.waterDrops){const e=t.path.map(n=>this.worldTo3D(n.x,n.y,.16));t.line.geometry.dispose(),t.line.geometry=new Se().setFromPoints(e)}}rebuildAllOverlays(){this.rebuildLandmarks(),this.rebuildMarkers(),this.rebuildTransect(),this.rebuildRoute(),this.rebuildInspect(),this.rebuildHover(),this.rebuildWaterDropGeometries()}sampleDropAtDist(t,e){for(let n=1;n<t.cumDist.length;n++)if(t.cumDist[n]>=e){const i=t.cumDist[n-1],r=t.cumDist[n],o=(e-i)/(r-i||1);return{x:t.path[n-1].x+(t.path[n].x-t.path[n-1].x)*o,y:t.path[n-1].y+(t.path[n].y-t.path[n-1].y)*o}}return t.path[t.path.length-1]}animateWaterDrops(t){for(const n of this.waterDrops){const i=(t-n.startTime)/1e3,r=Math.max(100,n.totalDist),o=n.droplets.length;for(let a=0;a<o;a++){const l=(i*420+a*r/o)%r,c=this.sampleDropAtDist(n,l),d=this.worldTo3D(c.x,c.y,.34);n.droplets[a].position.copy(d)}}}setState(t){const e=Math.abs(t.verticalExaggeration-this.lastExaggeration)>1e-4,n=t.showLandmarks!==this.state.showLandmarks;this.state={...t},this.renderer&&(e?(this.updateTerrainGeometry(),this.rebuildAllOverlays()):n&&this.rebuildLandmarks(),this.rebuildTexture(!1))}setGeoRenderer(t){this.geoRenderer=t,this.rebuildTexture(!0)}setTransect(t){this.transect=t?{start:{...t.start},end:{...t.end}}:null,this.rebuildTransect()}setRoute(t){this.route=t.map(e=>({...e})),this.rebuildRoute()}setMarkers(t){this.markers=t.map(e=>({...e})),this.rebuildMarkers()}setInspectPoint(t){this.inspectPoint=t?{...t}:null,this.rebuildInspect()}setHoverPoint(t){this.hoverPoint=t?{...t}:null,this.rebuildHover()}addWaterDrop(t){if(!this.renderer)return;const e={x:Math.max(0,Math.min(this.grid.worldSize,t.x)),y:Math.max(0,Math.min(this.grid.worldSize,t.y))},n=performance.now(),i=this.waterDrops[this.waterDrops.length-1];if(i&&n-i.startTime<250&&Math.hypot(i.start.x-e.x,i.start.y-e.y)<12)return;const r=Kl(e);if(r.length<2)return;const o=[0];let a=0;for(let g=1;g<r.length;g++)a+=Math.hypot(r[g].x-r[g-1].x,r[g].y-r[g-1].y),o.push(a);if(this.waterDrops.length>=10){const g=this.waterDrops.shift();this.waterGroup.remove(g.line),g.line.geometry.dispose(),g.line.material.dispose();for(const _ of g.droplets)this.waterGroup.remove(_)}const l=r.map(g=>this.worldTo3D(g.x,g.y,.16)),c=new Se().setFromPoints(l),d=new ea({color:"#0ea5e9"}),h=new Qr(c,d);this.waterGroup.add(h);const f=Math.max(1,Math.min(3,Math.floor(a/520)+1)),p=[];for(let g=0;g<f;g++){const _=new qt(this.dropletGeo,this.dropletMat);_.position.copy(l[0]),this.waterGroup.add(_),p.push(_)}this.waterDrops.push({start:e,path:r,cumDist:o,totalDist:a,startTime:n,line:h,droplets:p})}clearWaterDrops(){if(this.renderer){for(const t of this.waterDrops){this.waterGroup.remove(t.line),t.line.geometry.dispose(),t.line.material.dispose();for(const e of t.droplets)this.waterGroup.remove(e)}this.waterDrops=[]}}resetCamera(){this.renderer&&(this.camera.position.set(0,31,41),this.controls.target.set(0,1.8,0),this.controls.update())}resize(){if(this.destroyed||!this.renderer)return;const t=this.container.getBoundingClientRect(),e=Math.floor(t.width),n=Math.floor(t.height);e<4||n<4||(this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,n,!1),this.controls.update(),this.renderer.render(this.scene,this.camera))}destroy(){if(this.destroyed=!0,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.resizeObserver.disconnect(),this.renderer){const t=this.renderer.domElement;t.removeEventListener("pointerdown",this.handlePointerDown),t.removeEventListener("pointerup",this.handlePointerUp),t.removeEventListener("pointercancel",this.handlePointerCancel),this.clearWaterDrops(),this.clearGroup(this.landmarksGroup),this.clearGroup(this.markersGroup),this.clearGroup(this.transectGroup),this.clearGroup(this.routeGroup),this.clearGroup(this.inspectGroup),this.clearGroup(this.hoverGroup),this.terrainGeo.dispose(),this.terrainMat.dispose(),this.terrainTexture.dispose(),this.dropletGeo.dispose(),this.dropletMat.dispose(),this.skirtGeos&&(this.skirtGeos.north.dispose(),this.skirtGeos.south.dispose(),this.skirtGeos.west.dispose(),this.skirtGeos.east.dispose()),this.controls.dispose(),this.renderer.dispose(),t.parentElement===this.container&&this.container.removeChild(t),this.renderer=null}}handlePointerDown=t=>{this.activePointers.add(t.pointerId),this.activePointers.size===1?this.pointerDownPos={id:t.pointerId,x:t.clientX,y:t.clientY,time:performance.now()}:this.pointerDownPos=null};handlePointerCancel=t=>{this.activePointers.delete(t.pointerId),this.pointerDownPos?.id===t.pointerId&&(this.pointerDownPos=null)};handlePointerUp=t=>{this.activePointers.delete(t.pointerId);const e=this.pointerDownPos;if(this.pointerDownPos=null,!e||e.id!==t.pointerId||!this.renderer)return;const n=Math.hypot(t.clientX-e.x,t.clientY-e.y),i=performance.now()-e.time;if(n>=6||i>500)return;const o=this.renderer.domElement.getBoundingClientRect();if(o.width<=0||o.height<=0)return;const a=new ht((t.clientX-o.left)/o.width*2-1,-((t.clientY-o.top)/o.height)*2+1);this.raycaster.setFromCamera(a,this.camera);const l=this.state.activeTool;if(l==="pick_site"&&this.markerHitMeshes.length>0){const h=this.markerHitMeshes.map(p=>p.mesh),f=this.raycaster.intersectObjects(h,!1);if(f.length>0){const p=this.markerHitMeshes.find(g=>g.mesh===f[0].object);if(p){const g={x:p.marker.x,y:p.marker.y};this.setInspectPoint(g),this.callbacks.onPickSite?.(p.marker.id,g);return}}}const c=this.raycaster.intersectObject(this.terrainMesh,!1);if(c.length===0)return;const d=this.threeToWorld(c[0].point);if(l==="inspect")this.setInspectPoint(d),this.callbacks.onInspectPoint?.(d);else if(l==="water_drop")this.addWaterDrop(d),this.callbacks.onWaterDrop?.(d);else if(l==="pick_site"){let h=null,f=320;for(const p of this.markers){const g=Math.hypot(d.x-p.x,d.y-p.y);g<f&&(f=g,h=p)}if(h){const p={x:h.x,y:h.y};this.setInspectPoint(p),this.callbacks.onPickSite?.(h.id,p)}else this.setInspectPoint(d),this.callbacks.onPickSite?.(null,d)}else if(l==="route"){let h=d,f=260;for(const g of cs){if(g.category!=="village"&&g.category!=="shelter")continue;const _=Math.hypot(d.x-g.x,d.y-g.y);_<f&&(f=_,h={x:g.x,y:g.y})}const p=this.route[this.route.length-1];if(!p||Math.hypot(p.x-h.x,p.y-h.y)>25){const g=[...this.route,h];this.setRoute(g),this.callbacks.onRouteChange?.(g)}}else this.setInspectPoint(d),this.callbacks.onInspectPoint?.(d)};startLoop(){const t=e=>{if(this.destroyed||!this.renderer)return;this.rafId=requestAnimationFrame(t),this.waterDrops.length>0&&this.animateWaterDrops(e),this.controls.update();const n=new ht;this.renderer.getSize(n),n.x>0&&n.y>0&&this.renderer.render(this.scene,this.camera)};this.rafId=requestAnimationFrame(t)}}function vt(s){const t=document.getElementById(s);if(!t)throw new Error(`Missing required DOM element #${s}`);return t}class A0{grid=ch();geoOverlay=new Nh(ti);state={viewMode:"split",activeMission:"explore",activeTool:"inspect",contourInterval:20,showContourLabels:!0,showHydrology:!0,showLandforms:!0,showLandmarks:!0,showGeology:!1,geologyOpacity:.65,showFaults:!0,showStrikeDip:!1,showLandslideRisk:!1,verticalExaggeration:1.8};currentTransect=hr[0].transect;currentRoute=[];currentSection=null;currentProfileSamples=[];activeChartTab="profile";activeSidebarTab="pbl";lastInspectPoint={x:2070,y:2450};topo2d;topo3d;profileChart;geoCrossSection;pblPanel;viewportStage=vt("viewport-stage");chartDrawer=vt("chart-drawer");chartHintEl=vt("chart-context-hint");liveTelemetryEl=vt("live-telemetry");badge2dMetaEl=vt("badge-2d-meta");badge3dVeEl=vt("badge-3d-ve");sidebarEl=vt("inspector-sidebar");sidebarScrimEl=vt("sidebar-scrim");btnToggleSidebar=vt("btn-toggle-sidebar");btnQuickGeo=vt("btn-quick-geo");geoLegendEl=vt("geo-legend-container");pointInspectorEl=vt("point-inspector-container");helpDialog=vt("help-dialog");worksheetDialog=vt("worksheet-dialog");worksheetPreviewEl=vt("worksheet-report-preview");worksheetCopyStatusEl=vt("worksheet-copy-status");constructor(){const t=n=>({onInspectPoint:i=>this.handleInspectPoint(i,!1),onTransectChange:i=>this.setTransect(i),onRouteChange:i=>this.handleRouteFromMap(i),onWaterDrop:i=>this.handleWaterDrop(i,n),onPickSite:(i,r)=>this.handlePickSite(i,r)});this.topo2d=new Bh({container:vt("topo2d-container"),grid:this.grid,initialState:{...this.state},callbacks:t("2d")}),this.topo2d.setGeoRenderer(this.geoOverlay),this.topo3d=new w0({container:vt("topo3d-container"),grid:this.grid,initialState:{...this.state},callbacks:t("3d")}),this.topo3d.setGeoRenderer(this.geoOverlay),this.profileChart=new zh({container:vt("profile-chart-container"),onHoverDist:(n,i)=>this.handleProfileHover(n,i)}),this.geoCrossSection=new Ih(vt("geo-cross-section-container"),ti,n=>this.handleSubsurfaceHover(n));const e={getState:()=>({...this.state}),patchState:n=>this.patchState(n),setMissionMarkers:n=>{this.topo2d.setMarkers(n),this.topo3d.setMarkers(n)},setTransect:n=>{n&&this.setTransect(n)},setRoute:n=>{this.setRoute(n,!1)},clearWaterDrops:()=>{this.topo2d.clearWaterDrops(),this.topo3d.clearWaterDrops()},focusPoint:n=>{this.handleInspectPoint(n,!1)},openWorksheetDialog:(n,i)=>{this.openWorksheetModal(i)}};this.pblPanel=new Fh(vt("tab-panel-pbl"),e,ti),this.geoLegendEl.innerHTML=this.geoOverlay.renderLegendHTML(null),this.bindUIControls(),this.syncControlsToState(),this.setTransect(this.currentTransect),this.handleInspectPoint(this.lastInspectPoint,!1),requestAnimationFrame(()=>{this.resizeAllViews()})}patchState(t){const e=this.state.viewMode;this.state={...this.state,...t},this.topo2d.setState({...this.state}),this.topo3d.setState({...this.state}),this.syncControlsToState(),t.viewMode&&t.viewMode!==e&&(this.viewportStage.dataset.viewMode=this.state.viewMode,requestAnimationFrame(()=>{this.topo2d.resize(),this.topo3d.resize()}))}setMission(t){document.querySelectorAll("[data-mission]").forEach(e=>{const n=e.dataset.mission===t;e.classList.toggle("is-active",n),e.setAttribute("aria-selected",String(n))}),this.setSidebarTab("pbl"),t==="mission3"?this.setChartTab("subsurface"):this.setChartTab("profile"),this.pblPanel.setMission(t),this.resizeAllViews()}setTransect(t){if(this.currentTransect={start:{...t.start},end:{...t.end}},this.topo2d.setTransect(this.currentTransect),this.topo3d.setTransect(this.currentTransect),this.currentSection=ti.sampleSubsurfaceCrossSection(this.currentTransect.start,this.currentTransect.end,120),this.geoCrossSection.update(this.currentSection,null),!(this.state.activeMission==="mission1"&&this.currentRoute.length>=2)){const e=Pa(this.currentTransect.start,this.currentTransect.end,120);this.currentProfileSamples=e,this.profileChart.update(e,"ภาพตัดขวางภูมิประเทศตามแนว A → B"),this.chartHintEl.textContent="แนวตัดขวาง A–B (ลากจุด A หรือ B บนแผนที่ 2D เพื่อเปลี่ยนแนว)"}}setRoute(t,e=!0){if(this.currentRoute=t.map(n=>({x:n.x,y:n.y})),this.topo2d.setRoute(this.currentRoute),this.topo3d.setRoute(this.currentRoute),this.currentRoute.length>=2){const n=Rn(this.currentRoute);this.currentProfileSamples=n.samples,this.profileChart.update(n.samples,`โปรไฟล์ความสูงและความลาดชันเส้นทางอพยพ (${Math.round(n.totalDistM).toLocaleString("th-TH")} ม.)`),this.chartHintEl.textContent="กำลังแสดงความลาดชันตามเส้นทางอพยพ (สีแดง = ชัน > 22°)"}else{const n=Pa(this.currentTransect.start,this.currentTransect.end,120);this.currentProfileSamples=n,this.profileChart.update(n,"ภาพตัดขวางภูมิประเทศตามแนว A → B"),this.chartHintEl.textContent="แนวตัดขวาง A–B (ลากจุด A หรือ B บนแผนที่ 2D เพื่อเปลี่ยนแนว)"}e&&this.pblPanel.onRouteUpdated(this.currentRoute)}handleRouteFromMap(t){this.setRoute(t,!0)}handleWaterDrop(t,e){e==="2d"?this.topo3d.addWaterDrop(t):this.topo2d.addWaterDrop(t),this.handleInspectPoint(t,!1),this.pblPanel.onWaterDropped(t)}handlePickSite(t,e){this.handleInspectPoint(e,!1),this.pblPanel.onSitePicked(t,e)}handleInspectPoint(t,e=!1){this.lastInspectPoint={x:t.x,y:t.y},this.topo2d.setInspectPoint(this.lastInspectPoint),this.topo3d.setInspectPoint(this.lastInspectPoint);const n=we(t.x,t.y),i=ti.getGeologyAtPoint(t.x,t.y);this.liveTelemetryEl.textContent=`สูง ${Math.round(n.elevation)} ม. • ชัน ${n.slopeDeg.toFixed(1)}° • ${i.rockUnit.dmrCode} (${i.landslide.labelThai})`,this.pointInspectorEl.innerHTML=this.geoOverlay.renderPointInspectorHTML(t.x,t.y),this.geoLegendEl.innerHTML=this.geoOverlay.renderLegendHTML(i.rockUnit.id),this.pblPanel.onPointInspected(t),e&&this.setSidebarTab("inspect")}handleProfileHover(t,e){if(t===null||!e){this.topo2d.setHoverPoint(null),this.topo3d.setHoverPoint(null),this.currentSection&&this.geoCrossSection.update(this.currentSection,null);return}const n={x:e.x,y:e.y};this.topo2d.setHoverPoint(n),this.topo3d.setHoverPoint(n),this.currentSection&&!(this.state.activeMission==="mission1"&&this.currentRoute.length>=2)&&this.geoCrossSection.update(this.currentSection,t)}handleSubsurfaceHover(t){if(t===null||!this.currentSection||this.currentSection.columns.length===0){this.topo2d.setHoverPoint(null),this.topo3d.setHoverPoint(null),this.profileChart.setHighlightDist(null);return}let e=this.currentSection.columns[0],n=Math.abs(e.distM-t);for(const r of this.currentSection.columns){const o=Math.abs(r.distM-t);o<n&&(n=o,e=r)}const i={x:e.x,y:e.y};this.topo2d.setHoverPoint(i),this.topo3d.setHoverPoint(i),this.state.activeMission==="mission1"&&this.currentRoute.length>=2||this.profileChart.setHighlightDist(t)}setChartTab(t){this.activeChartTab=t,document.querySelectorAll("[data-chart-tab]").forEach(e=>{const n=e.dataset.chartTab===t;e.classList.toggle("is-active",n),e.setAttribute("aria-selected",String(n))}),vt("profile-chart-container").classList.toggle("is-active",t==="profile"),vt("geo-cross-section-container").classList.toggle("is-active",t==="subsurface"),this.chartDrawer.dataset.collapsed==="true"&&this.toggleChartDrawer(!1),requestAnimationFrame(()=>{t==="profile"?this.profileChart.resize():this.geoCrossSection.resize()})}toggleChartDrawer(t){const e=t??this.chartDrawer.dataset.collapsed!=="true";this.chartDrawer.dataset.collapsed=String(e),vt("btn-collapse-chart").setAttribute("aria-expanded",String(!e)),requestAnimationFrame(()=>{this.resizeAllViews()})}setSidebarTab(t){this.activeSidebarTab=t,document.querySelectorAll("[data-sidebar-tab]").forEach(e=>{const n=e.dataset.sidebarTab===t;e.classList.toggle("is-active",n),e.setAttribute("aria-selected",String(n))}),vt("tab-panel-pbl").classList.toggle("is-active",t==="pbl"),vt("tab-panel-layers").classList.toggle("is-active",t==="layers"),vt("tab-panel-inspect").classList.toggle("is-active",t==="inspect")}setMobileDrawerOpen(t){this.sidebarEl.classList.toggle("is-drawer-open",t),this.sidebarScrimEl.hidden=!t,this.btnToggleSidebar.setAttribute("aria-expanded",String(t))}syncControlsToState(){document.querySelectorAll("[data-view]").forEach(t=>{const e=t.dataset.view===this.state.viewMode;t.classList.toggle("is-active",e),t.setAttribute("aria-pressed",String(e))}),this.viewportStage.dataset.viewMode=this.state.viewMode,document.querySelectorAll("[data-tool]").forEach(t=>{const e=t.dataset.tool===this.state.activeTool;t.classList.toggle("is-active",e),t.setAttribute("aria-pressed",String(e))}),document.querySelectorAll("[data-contour]").forEach(t=>{const e=Number(t.dataset.contour)===this.state.contourInterval;t.classList.toggle("is-active",e),t.setAttribute("aria-pressed",String(e))}),vt("toggle-contour-labels").checked=this.state.showContourLabels,vt("toggle-hydrology").checked=this.state.showHydrology,vt("toggle-landforms").checked=this.state.showLandforms,vt("toggle-landmarks").checked=this.state.showLandmarks,vt("toggle-geology").checked=this.state.showGeology,vt("toggle-faults").checked=this.state.showFaults,vt("toggle-strike-dip").checked=this.state.showStrikeDip,vt("toggle-landslide-risk").checked=this.state.showLandslideRisk,this.btnQuickGeo.setAttribute("aria-pressed",String(this.state.showGeology)),vt("slider-ve").value=String(this.state.verticalExaggeration),vt("output-ve").textContent=`${this.state.verticalExaggeration.toFixed(1)}×`,this.badge3dVeEl.textContent=`ขยายแกนตั้ง ${this.state.verticalExaggeration.toFixed(1)}×`,vt("slider-geo-opacity").value=String(this.state.geologyOpacity),vt("output-geo-opacity").textContent=`${Math.round(this.state.geologyOpacity*100)}%`,this.badge2dMetaEl.textContent=`ช่วงชั้น ${this.state.contourInterval} ม. • 1:50,000`}buildFullWorksheetText(t){const e=vt("student-name").value.trim()||"................................................",n=vt("student-class").value.trim()||"ม.4/...",i=vt("student-no").value.trim()||"......",r=vt("student-group").value.trim()||"......",o=new Date().toLocaleDateString("th-TH",{year:"numeric",month:"long",day:"numeric"});return[`ชื่อ–สกุล/สมาชิก: ${e}`,`ชั้น/ห้อง: ${n}   เลขที่: ${i}   กลุ่มที่: ${r}   วันที่: ${o}`,""].join(`
`)+(t??this.pblPanel.getWorksheetReportText())}openWorksheetModal(t){this.worksheetCopyStatusEl.textContent="",this.worksheetPreviewEl.textContent=this.buildFullWorksheetText(t),this.worksheetDialog.open||this.worksheetDialog.showModal()}installSafariDialogBackdropFallback(t){t.addEventListener("click",e=>{if(e.target!==t)return;const n=t.getBoundingClientRect();(e.clientX<n.left||e.clientX>n.right||e.clientY<n.top||e.clientY>n.bottom)&&t.close()})}resizeAllViews(){this.topo2d.resize(),this.topo3d.resize(),this.chartDrawer.dataset.collapsed!=="true"&&(this.activeChartTab==="profile"?this.profileChart.resize():this.geoCrossSection.resize())}bindUIControls(){document.querySelectorAll("[data-mission]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.mission;this.setMission(n)})}),document.querySelectorAll("[data-view]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.view;this.patchState({viewMode:n})})}),document.querySelectorAll("[data-tool]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.tool;this.patchState({activeTool:n})})}),this.btnQuickGeo.addEventListener("click",()=>{this.patchState({showGeology:!this.state.showGeology})}),vt("btn-clear-water").addEventListener("click",()=>{this.topo2d.clearWaterDrops(),this.topo3d.clearWaterDrops()}),vt("btn-reset-3d").addEventListener("click",()=>{this.topo3d.resetCamera()}),document.querySelectorAll("[data-chart-tab]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.chartTab;this.setChartTab(n)})}),vt("btn-collapse-chart").addEventListener("click",()=>{this.toggleChartDrawer()}),document.querySelectorAll("[data-sidebar-tab]").forEach(e=>{e.addEventListener("click",()=>{const n=e.dataset.sidebarTab;this.setSidebarTab(n)})}),this.btnToggleSidebar.addEventListener("click",()=>{const e=this.sidebarEl.classList.contains("is-drawer-open");this.setMobileDrawerOpen(!e)}),vt("btn-close-sidebar").addEventListener("click",()=>{this.setMobileDrawerOpen(!1)}),this.sidebarScrimEl.addEventListener("click",()=>{this.setMobileDrawerOpen(!1)}),window.addEventListener("keydown",e=>{e.key==="Escape"&&this.sidebarEl.classList.contains("is-drawer-open")&&this.setMobileDrawerOpen(!1)}),document.querySelectorAll("[data-contour]").forEach(e=>{e.addEventListener("click",()=>{const n=Number(e.dataset.contour);this.patchState({contourInterval:n})})}),vt("toggle-contour-labels").addEventListener("change",e=>{this.patchState({showContourLabels:e.target.checked})}),vt("toggle-hydrology").addEventListener("change",e=>{this.patchState({showHydrology:e.target.checked})}),vt("toggle-landforms").addEventListener("change",e=>{this.patchState({showLandforms:e.target.checked})}),vt("toggle-landmarks").addEventListener("change",e=>{this.patchState({showLandmarks:e.target.checked})}),vt("toggle-geology").addEventListener("change",e=>{this.patchState({showGeology:e.target.checked})}),vt("toggle-faults").addEventListener("change",e=>{this.patchState({showFaults:e.target.checked})}),vt("toggle-strike-dip").addEventListener("change",e=>{this.patchState({showStrikeDip:e.target.checked})}),vt("toggle-landslide-risk").addEventListener("change",e=>{this.patchState({showLandslideRisk:e.target.checked})}),vt("slider-ve").addEventListener("input",e=>{const n=Number(e.target.value);this.patchState({verticalExaggeration:n})}),vt("slider-geo-opacity").addEventListener("input",e=>{const n=Number(e.target.value);this.patchState({geologyOpacity:n})}),this.installSafariDialogBackdropFallback(this.helpDialog),this.installSafariDialogBackdropFallback(this.worksheetDialog),vt("btn-open-help").addEventListener("click",()=>{this.helpDialog.open||this.helpDialog.showModal()}),vt("btn-open-worksheet").addEventListener("click",()=>{this.openWorksheetModal()}),["student-name","student-class","student-no","student-group"].forEach(e=>{vt(e).addEventListener("input",()=>{this.worksheetPreviewEl.textContent=this.buildFullWorksheetText()})}),vt("btn-copy-worksheet").addEventListener("click",async()=>{const e=this.worksheetPreviewEl.textContent??"";try{await navigator.clipboard.writeText(e),this.worksheetCopyStatusEl.textContent="คัดลอกข้อความสรุปเรียบร้อยแล้ว!"}catch{const n=document.createElement("textarea");n.value=e,n.style.position="fixed",n.style.opacity="0",document.body.appendChild(n),n.select(),document.execCommand("copy"),document.body.removeChild(n),this.worksheetCopyStatusEl.textContent="คัดลอกข้อความสรุปเรียบร้อยแล้ว!"}}),vt("btn-print-worksheet").addEventListener("click",()=>{window.print()});let t=null;window.addEventListener("resize",()=>{window.innerWidth>=960&&this.sidebarEl.classList.contains("is-drawer-open")&&this.setMobileDrawerOpen(!1),t!==null&&window.clearTimeout(t),t=window.setTimeout(()=>{this.resizeAllViews()},80)})}}document.addEventListener("DOMContentLoaded",()=>{new A0});
