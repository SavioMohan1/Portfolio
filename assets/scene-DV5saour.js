const z=`#version 300 es
precision highp float;
out vec4 color;
uniform vec2 size, mouse;
uniform float t, travel, mode;
uniform sampler2D grain;

float n(vec2 p){return texture(grain,(p+.5)/256.).r;}
float fb(vec2 p){
 float a=.52,s=0.;
 for(int i=0;i<6;i++){s+=a*n(p);p=mat2(1.65,1.23,-1.23,1.65)*p;a*=.49;}
 return s;
}
float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float stars(vec2 p,float scale){
 vec2 cell=floor(p*scale);
 float h=hash(cell);
 vec2 d=fract(p*scale)-.12-.76*vec2(hash(cell+93.),hash(cell-26.));
 float r=length(d);
 return step(.71,h)*(.52+.43*sin(94.*h+t*(.4+h)))*(.2+.8*hash(cell-2.))*(exp(-r*r*340.)+.13*exp(-r*10.));
}
void main(){
 vec2 uv=gl_FragCoord.xy/size;
 float ratio=size.x/size.y;
 
 // The orbital center is locked to the middle of the viewport.
 float radius=min(.26,ratio*.31);
 vec2 p=(uv-.5)*vec2(ratio,1.);
 float a=.35+.20*t+.06*sin(t*.7);
 vec2 v=mat2(cos(a),-sin(a),sin(a),cos(a))*p/radius;
 float r=length(v);
 vec2 q=uv*vec2(ratio,1.)+mouse*.007;
 vec3 sky=vec3(.012,.012,.048);
 float horizon=exp(-abs(uv.y-.323+travel*.14)*5.3);
 float neb=fb(q*4.+vec2(.012*t,4.));
 float wisps=fb(q*vec2(5.,13.)+neb+.007*t);
 float milky=exp(-abs(p.y-.43*p.x+.24*(neb-.5)) * 5.);
 sky+=vec3(.34,.21,.74)*milky*pow(neb+wisps*.45,3.);
 sky+=vec3(.43,.29,.87)*horizon*(.63+wisps);
 sky+=vec3(.45,.24,.72)*pow(horizon,3.);
 sky+=vec3(.42,.29,.82)*exp(-max(0.,r-1.)*2.25);
 sky+=vec3(.75,.8,1.)*(stars(q+.001*t,41.)+stars(q-.002*t,82.)*.7+stars(q,156.)*.49);
 // Streaks fall at different intervals in the distant sky.
 for(int i=0;i<5;i++){
 float age=mod(t+float(i)*2.91,7.3);
 vec2 trail=(q-vec2(ratio*(.28+.18*float(i))-.44*age,.94-.114*float(i)-.238*age));
 float lx=dot(trail,vec2(.88,.475));
 float ly=dot(trail,vec2(-.475,.88));
 sky+=vec3(.84,.80,1.)*smoothstep(0.,.22,age)*(1.-smoothstep(.46,1.25,age))*exp(-abs(ly)*1300.-abs(lx)*mix(450.,16.,step(0.,lx)));
 }
 // A glancing light source just outside the planet.
 vec2 light=normalize(vec2(-.86,.47));
 float side=max(0.,dot(v/max(r,.001),light));
 float flare=length(v-light);
 sky+=vec3(.96,.78,1.)*(.3*exp(-flare*3.)+.67*exp(-flare*14.));
 float z=sqrt(max(0.,1.-r*r));
 vec3 normal=vec3(v,z);
 float lon=atan(normal.x,normal.z)+.24*t;
 vec2 rock=vec2(lon,asin(clamp(v.y,-1.,1.)))*4.;
 float cloud=fb(rock+fb(rock*3.));
 float grit=fb(rock*11.+cloud);
 float lit=max(0.,dot(normal,normalize(vec3(light,-.66)))+.23*(cloud-.5));
 vec3 planet=vec3(.018,.012,.055)+vec3(.108,.061,.22)*(1.-z)*(.3+cloud);
 planet+=vec3(.85,.63,1.2)*lit*(.14+.94*cloud*grit);
 planet+=vec3(.61,.43,1.)*pow(1.-z,3.)*(.36+side);
 planet+=vec3(.25,.12,.38)*pow(max(0.,-v.y),3.);
 sky=mix(planet,sky,smoothstep(.995,1.005,r));
 sky+=vec3(.8,.65,1.)*(.23+side)*exp(-abs(r-1.)*83.);
 sky+=vec3(.72,.47,.97)*exp(-abs(r-1.)*13.)*(.12+side);
 // Intersect the sightline with a tilted annulus. Its back half hides behind the sphere.
 float tilt=.194+.044*sin(t*.72);
 vec2 disk=vec2(v.x,v.y/tilt);
 float d=length(disk);
 float bands=n(vec2(d*80.,1.))*.47+n(vec2(d*297.,21.))*.26+n(vec2(d*21.,31.))*.27;
 float ring=smoothstep(1.19,1.6,d)*(1.-smoothstep(1.69,2.16,d))*(.2+bands);
 ring*=1.-.82*smoothstep(1.73,1.75,d)*(1.-smoothstep(1.79,1.8,d));
 ring+=.32*exp(-abs(d-2.04)*130.)+.6*exp(-abs(d-1.36)*160.)+.22*exp(-abs(d-2.27)*190.);
 ring*=smoothstep(0.,.02,-v.y)+step(0.,v.y)*smoothstep(.994,1.005,r);
 float dust=n(disk*116.+t*.04);
 sky+=mix(vec3(.52,.38,.86),vec3(.94,.84,1.),(1.-smoothstep(-1.4,1.6,v.x)))*ring*(.58+dust*.55);
 // A comet sweeps along the annulus and disappears behind the planet.
 float phase=t*1.64;
 vec2 comet=vec2(cos(phase),sin(phase)*tilt)*1.83;
 float arc=mod(phase-atan(disk.y,disk.x+.00001),6.283185);
 float glow=exp(-length(v-comet)*36.);
 float tail=exp(-abs(d-1.83)*65.-arc*2.8);
 sky+=vec3(.86,.72,1.)*(glow*2.+tail)*max(step(v.y,0.),smoothstep(.994,1.005,r));
 sky+=(hash(gl_FragCoord.xy)-.5)*.027;
 color=vec4(sky,1.);
}

`,R=`#version 300 es
precision highp float;
in vec3 world;
out vec4 color;
uniform vec2 size;
uniform float t;
uniform sampler2D grain;
void main(){
 vec3 N=normalize(cross(dFdx(world),dFdy(world)));
 vec3 L=normalize(vec3(.29*size.x/size.y*7.-world.x,1.,7.-world.z));
 float shade=pow(max(.0,dot(N,L)),2.);
 float crags=texture(grain,world.xy*1.56).r;
 float fog=smoothstep(.8,6.7,world.z);
 vec3 rock=vec3(.009,.008,.029)+vec3(.19,.123,.32)*fog*fog;
 rock+=vec3(.45,.3,.64)*shade*(.23+.77*crags)*(.15+fog);
 float mist=texture(grain,world.xy*.024+t*.00087).r;
 rock+=vec3(.19,.1,.26)*fog*mist;
 color=vec4(rock,1.);
}\r
`,_=`#version 300 es
precision highp float;
in vec3 pos;
uniform vec2 size,mouse;
uniform float t,travel;
out vec3 world;
void main(){
 world=pos;
 float depth=pos.z;
 float ratio=size.x/size.y;
 vec2 offset=vec2(mouse.x*.09+sin(t*.17)*.05,mouse.y*.04+travel*.31);
 gl_Position=vec4(2.*(pos.xy-offset)/vec2(ratio,1.),depth-1.,depth);
}\r
`,M=`#version 300 es
void main(){
 vec2 xy=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 gl_Position=vec4(xy,1.,1.);
}`;function k(t){const h=Math.sin(t*32.11+13.2)*43758.545;return h-Math.floor(h)}function F(t){const b=new Float32Array(78e3),m=new Uint32Array(259*99*6),p=(n,s,o)=>n+(s-n)*o;function E(n,s){const o=Math.floor(n),i=Math.floor(s),r=o+7919*i;return p(p(k(r),k(r+1),n-o),p(k(r+7919),k(r+7920),n-o),s-i)}let u=0;for(let n=0;n<100;n++){const s=.64*Math.pow(10,n/99);for(let o=0;o<260;o++){const i=n*260+o,r=(o/259-.5)*3.7;let w=0;for(let c=1;c<120;c*=2)w+=(.5-Math.abs(E((r*4.9+3.3)*c,(s*.81+1)*c)-.5))/Math.pow(c,.86);const T=.052*Math.cos(Math.log(s)*8.4-1.5),A=-.58+.26*Math.log(s+.5)/1.93+T+.226*w+.12*Math.min(1,Math.abs(r-.21)*2.4);b.set([s*r,s*(n===0?-1.1:A-.225),s],3*i),n&&o&&(m.set([i-260-1,i-260,i,i,i-1,i-260-1],u),u+=6)}}const f=t.createBuffer(),x=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,f),t.bufferData(t.ARRAY_BUFFER,b,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,x),t.bufferData(t.ELEMENT_ARRAY_BUFFER,m,t.STATIC_DRAW),{vertices:f,elements:x,count:u}}function S(t){const h=t.getContext("webgl2",{alpha:!1,antialias:!1});if(!h)return;const e=h,b=(c,g)=>{const l=e.createProgram();for(const[v,y]of[[e.VERTEX_SHADER,c],[e.FRAGMENT_SHADER,g]]){const a=e.createShader(v);if(e.shaderSource(a,y),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(a));e.attachShader(l,a),e.deleteShader(a)}if(e.bindAttribLocation(l,0,"pos"),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(l));const d=v=>e.getUniformLocation(l,v);return{p:l,size:d("size"),mouse:d("mouse"),time:d("t"),travel:d("travel"),mode:d("mode")}},m=b(M,z),p=b(_,R),E=F(e),u=e.createTexture();e.bindTexture(e.TEXTURE_2D,u),e.texImage2D(e.TEXTURE_2D,0,e.R8,256,256,0,e.RED,e.UNSIGNED_BYTE,Uint8Array.from({length:65536},(c,g)=>k(g)*256)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR);const f=t.parentElement,x=matchMedia("(prefers-reduced-motion: reduce)");let n=0,s=0,o=0,i=!1;function r(){cancelAnimationFrame(o),i&&!document.hidden&&(o=requestAnimationFrame(T))}const w=new IntersectionObserver(([c])=>{i=c.intersectionRatio>.001,r()},{threshold:[0,.001]});w.observe(f);function T(c){const g=Math.min(.08,(c-s)/1e3),l=x.matches;if(l||(o=requestAnimationFrame(T)),!l&&g<(innerWidth<700?.064:.039))return;s=c,l||(n+=g);const d=Math.min(devicePixelRatio,1.5,Math.sqrt(72e4/(f.clientWidth*f.clientHeight))),v=Math.round(f.clientWidth*d),y=Math.round(f.clientHeight*d);(t.width!==v||t.height!==y)&&(t.width=v,t.height=y),e.viewport(0,0,v,y),e.clear(e.DEPTH_BUFFER_BIT);for(const a of[m,p])e.useProgram(a.p),e.uniform2f(a.size,v,y),e.uniform2f(a.mouse,0,0),e.uniform1f(a.time,n),e.uniform1f(a.mode,0),e.uniform1f(a.travel,0),a===m?(e.disable(e.DEPTH_TEST),e.disableVertexAttribArray(0),e.drawArrays(e.TRIANGLES,0,3)):(e.enable(e.DEPTH_TEST),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0),e.drawElements(e.TRIANGLES,E.count,e.UNSIGNED_INT,0));t.classList.add("ready")}const A=new ResizeObserver(r);return A.observe(f),x.addEventListener("change",r),document.addEventListener("visibilitychange",r),()=>{cancelAnimationFrame(o),w.disconnect(),A.disconnect(),x.removeEventListener("change",r),document.removeEventListener("visibilitychange",r),e.deleteProgram(m.p),e.deleteProgram(p.p),e.deleteBuffer(E.vertices),e.deleteBuffer(E.elements),e.deleteTexture(u)}}export{S as run};
