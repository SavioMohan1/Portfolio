#version 300 es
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

