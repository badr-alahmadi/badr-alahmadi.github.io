
{
  const ts=[["Prep: prepare the files",71.7,3.1],["Steps 1–3: SASO form",53.6,37.9],["Steps 4–6: per visit",10.9,9.1],["Total per machine",136.2,50.1]];
  const max=136.2;
  const _ts=document.getElementById("ts");if(_ts)_ts.innerHTML=ts.map(([n,b,a])=>`<div class="row"><div class="lab">${n}<span>${b} s → ${a} s</span></div><div class="bar"><i class="b" style="width:${b/max*100}%"></i></div><div class="bar" style="margin-top:3px"><i class="a" style="width:${Math.max(a/max*100,0.8)}%"></i></div></div>`).join("");
  const B=[["B1","Poor dust and impurity isolation","cause"],["B2","Lack of precise pressure control","cause"],["B3","Lack of precise temperature control","cause"],["B4","Inconsistent chemical concentration","cause"],["B5","Low lignin removal efficiency","effect"],["B6","Heterogeneous raw material","cause"],["B7","Imprecise pre-treatment","cause"],["B8","Weak operational safety","effect"],["B9","Loss of fibre flexibility","effect"],["B10","Bleaching difficulties","effect"],["B11","Scaling-up limitations","effect"],["B12","Primitive mechanical refining (blender)","effect"],["B13","Inconsistent manual sheet forming","effect"]];
  const _b=document.getElementById("b13");if(_b)_b.innerHTML=B.map(([c,n,t])=>`<div><code>${c}</code>${n}<i class="${t}">${t}</i></div>`).join("");
  const LV=[[1,["B11 Scaling-up limitations"]],[2,["B8 Weak safety","B9 Fibre flexibility","B10 Bleaching"]],[3,["B13 Manual sheet forming"]],[4,["B12 Mechanical refining"]],[5,["B5 Lignin removal"]],[6,["B2 Pressure control","B3 Temperature control","B4 Chemical concentration"]],[7,["B1 Dust and impurity isolation"]],[8,["B7 Imprecise pre-treatment"]],[9,["B6 Heterogeneous raw material"]]];
  const DRV=new Set(["B1","B2","B3","B4","B6","B7"]);
  const _i=document.getElementById("ism");if(_i)_i.innerHTML=LV.map(([l,bs])=>`<div class="lv"><span>Level ${l}</span><div>${bs.map(b=>`<i class="${DRV.has(b.split(" ")[0])?"drv":""}">${b}</i>`).join("")}</div></div>`).join("");
}
