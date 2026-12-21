#version 300 es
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
}
