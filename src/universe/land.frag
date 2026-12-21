#version 300 es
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
}
