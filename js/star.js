{
const st=document.getElementById('stage');
try{
 if(!window.THREE)throw 0;
 const R=new THREE.WebGLRenderer({antialias:true,alpha:true});
 R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(34,1,.1,100);cam.position.set(0,0,8.4);
 sc.add(new THREE.HemisphereLight(0xffffff,0x351011,2));
 const k=new THREE.DirectionalLight(0xffffff,3.2);k.position.set(-3.5,5,6);sc.add(k);
 const rim=new THREE.DirectionalLight(0xffe8d7,2.2);rim.position.set(4,1.5,-4);sc.add(rim);
 const p=new THREE.PointLight(0xffffff,30,18);p.position.set(1,-3,4);sc.add(p);
 const s=new THREE.Shape();s.moveTo(0,2.12);
 s.bezierCurveTo(.02,.72,.72,.02,2.12,0);s.bezierCurveTo(.72,-.02,.02,-.72,0,-2.12);
 s.bezierCurveTo(-.02,-.72,-.72,-.02,-2.12,0);s.bezierCurveTo(-.72,.02,-.02,.72,0,2.12);
 const g=new THREE.ExtrudeGeometry(s,{depth:.34,bevelEnabled:true,bevelSegments:8,steps:1,bevelSize:.13,bevelThickness:.13,curveSegments:32});g.center();
 const star=new THREE.Mesh(g,new THREE.MeshPhysicalMaterial({color:0xf7f5f0,metalness:.18,roughness:.19,clearcoat:1,clearcoatRoughness:.12}));
 sc.add(star);
 st.prepend(R.domElement);document.getElementById('flat').remove();st.querySelector('.hint').hidden=false;
 const c=R.domElement,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let drag=false,lx=0,ly=0,tx=-.12,ty=.28,vx=0,vy=0,t=0;
 c.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY;c.setPointerCapture(e.pointerId)});
 c.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-lx,dy=e.clientY-ly;ty+=dx*.008;tx+=dy*.008;vy=dx*.0008;vx=dy*.0008;lx=e.clientX;ly=e.clientY});
 const stop=()=>drag=false;c.addEventListener('pointerup',stop);c.addEventListener('pointercancel',stop);
 const size=()=>{const w=st.clientWidth;R.setSize(w,w,false);cam.aspect=1;cam.updateProjectionMatrix()};
 const ro=new ResizeObserver(size);ro.observe(st);size();
 let vis=true;const io=new IntersectionObserver(es=>vis=es[0].isIntersecting);io.observe(st);
 const loop=()=>{requestAnimationFrame(loop);if(!vis)return;
  if(!drag){ty+=vy;tx+=vx;vx*=.965;vy*=.965;if(!still){t+=.01;ty+=.004}}
  star.rotation.x+=(tx+(still?0:Math.sin(t)*.08)-star.rotation.x)*.12;star.rotation.y+=(ty-star.rotation.y)*.12;R.render(sc,cam)};
 loop();
}catch(e){}
}
