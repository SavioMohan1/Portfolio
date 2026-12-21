const I=`#version 300 es
precision highp float;
out vec4 color;
uniform vec2 size, mouse;
uniform float t, travel, mode;
uniform sampler2D grain;

float n(vec2 p){return texture(grain,(p+.5)/256.).r;}
float fb(vec2 p){
 float a=.52,s=0.;
 for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.65,1.23,-1.23,1.65)*p;a*=.49;}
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
 if (r<1.005) {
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
 }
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

`,D=`#version 300 es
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
`,P=`#version 300 es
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
`,q=`#version 300 es
void main(){
 vec2 xy=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
 gl_Position=vec4(xy,1.,1.);
}`;function R(t){const h=Math.sin(t*32.11+13.2)*43758.545;return h-Math.floor(h)}function U(t){const k=new Float32Array(34680),p=new Uint32Array(11323*6),u=(n,s,o)=>n+(s-n)*o;function T(n,s){const o=Math.floor(n),r=Math.floor(s),a=o+7919*r;return u(u(R(a),R(a+1),n-o),u(R(a+7919),R(a+7920),n-o),s-r)}let g=0;for(let n=0;n<68;n++){const s=.64*Math.pow(10,n/67);for(let o=0;o<170;o++){const r=n*170+o,a=(o/169-.5)*3.7;let A=0;for(let v=1;v<120;v*=2)A+=(.5-Math.abs(T((a*4.9+3.3)*v,(s*.81+1)*v)-.5))/Math.pow(v,.86);const y=.052*Math.cos(Math.log(s)*8.4-1.5),b=-.58+.26*Math.log(s+.5)/1.93+y+.226*A+.12*Math.min(1,Math.abs(a-.21)*2.4);k.set([s*a,s*(n===0?-1.1:b-.225),s],3*r),n&&o&&(p.set([r-170-1,r-170,r,r,r-1,r-170-1],g),g+=6)}}const f=t.createBuffer(),x=t.createBuffer();return t.bindBuffer(t.ARRAY_BUFFER,f),t.bufferData(t.ARRAY_BUFFER,k,t.STATIC_DRAW),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,x),t.bufferData(t.ELEMENT_ARRAY_BUFFER,p,t.STATIC_DRAW),{vertices:f,elements:x,count:g}}function N(t){const h=t.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"low-power"});if(!h)return;const e=h,k=(i,w)=>{const c=e.createProgram();for(const[z,_]of[[e.VERTEX_SHADER,i],[e.FRAGMENT_SHADER,w]]){const l=e.createShader(z);if(e.shaderSource(l,_),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(l));e.attachShader(c,l),e.deleteShader(l)}if(e.bindAttribLocation(c,0,"pos"),e.linkProgram(c),!e.getProgramParameter(c,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(c));const d=z=>e.getUniformLocation(c,z);return{p:c,size:d("size"),mouse:d("mouse"),time:d("t"),travel:d("travel"),mode:d("mode")}},p=k(q,I),u=k(P,D),T=U(e),g=e.createTexture();e.bindTexture(e.TEXTURE_2D,g),e.texImage2D(e.TEXTURE_2D,0,e.R8,256,256,0,e.RED,e.UNSIGNED_BYTE,Uint8Array.from({length:65536},(i,w)=>R(w)*256)),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR);const f=t.parentElement,x=matchMedia("(prefers-reduced-motion: reduce)");let n=0;const s=()=>{n=performance.now()+140};window.addEventListener("scroll",s,{passive:!0});let o=0,r=1e3/30,a=0,A=0,y=0,b=0,v=!1;function E(){cancelAnimationFrame(b),o=0,y=0,v&&!document.hidden&&(b=requestAnimationFrame(L))}const F=new IntersectionObserver(([i])=>{v=i.intersectionRatio>.001,E()},{threshold:[0,.001]});F.observe(f);function L(i){const w=Math.min(.08,(i-y)/1e3),c=x.matches;if(c||(b=requestAnimationFrame(L)),!c&&i+.8<o)return;!c&&y&&i>n&&r<50&&(a=w>.05?a+1:Math.max(0,a-1),a>=5&&(r=1e3/15));const d=i<n?1e3/15:r;o=i-o>d?i+d:o+d,y=i,c||(A+=w);const z=(innerWidth<700?185e3:365e3)*(r>50?.65:1),_=Math.min(devicePixelRatio,1.5,Math.sqrt(z/(f.clientWidth*f.clientHeight))),l=Math.round(f.clientWidth*_),M=Math.round(f.clientHeight*_);(t.width!==l||t.height!==M)&&(t.width=l,t.height=M),e.viewport(0,0,l,M),e.clear(e.DEPTH_BUFFER_BIT);for(const m of[p,u])e.useProgram(m.p),e.uniform2f(m.size,l,M),e.uniform2f(m.mouse,0,0),e.uniform1f(m.time,A),e.uniform1f(m.mode,0),e.uniform1f(m.travel,0),m===p?(e.disable(e.DEPTH_TEST),e.disableVertexAttribArray(0),e.drawArrays(e.TRIANGLES,0,3)):(e.enable(e.DEPTH_TEST),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0),e.drawElements(e.TRIANGLES,T.count,e.UNSIGNED_INT,0));t.classList.contains("ready")||t.classList.add("ready")}const S=new ResizeObserver(E);return S.observe(f),x.addEventListener("change",E),document.addEventListener("visibilitychange",E),()=>{cancelAnimationFrame(b),window.removeEventListener("scroll",s),F.disconnect(),S.disconnect(),x.removeEventListener("change",E),document.removeEventListener("visibilitychange",E),e.deleteProgram(p.p),e.deleteProgram(u.p),e.deleteBuffer(T.vertices),e.deleteBuffer(T.elements),e.deleteTexture(g)}}export{N as run};
