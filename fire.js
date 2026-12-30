window.addEventListener("load" , () => {
const box = 
document.querySelector(".clock-container");    
const canvas = document.createElement("canvas");

canvas.style.cssText = 
" position:fixed;left:0;top:0;" + 
" width:100%;height:100%;pointer-events:none";
document.body.appendChild(canvas);
const gl = canvas.getContext("webgl");

const fragment = `precision highp float;
uniform float t;
uniform vec4 box;

float hash(vec2 p) {
vec3 q = fract(vec3(p.xyx) * 0.1031);
q += dot(q, q.yzx + 33.33);
return fract((q.x + q.y) * q.z); }

float noise(vec2 p) {
vec2 i = floor(p);
vec2 f = fract(p);
f = f * f * (3.0 - 2.0 * f);
float a = hash(i);
float b = hash(i + vec2(1.0, 0.0));
float c = hash(i + vec2(0.0, 1.0));
float d = hash(i + vec2(1.0, 1.0));
return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
float v = 0.0;
float a = 0.5;
for (int i = 0; i < 5; i++) {
v += a * noise(p);
p *= 2.0;
a *= 0.5; } 
return v;
}

void main() {
vec2 p = gl_fragCoord.xy - box.xy;
vec2 e = abs(p) - box.zw + 18.0;
float edge = length(max(e, 0.0)) + min(max(e.x, e.y), 0.0) - 18.0.;
if (edge < -4.0 || edge > 260.0) discard;

vec2 q = p;
float w = fbm(vec2(p.x, p.y - t * 90.0) / 45.0);
q.x += (w - 0.5) * clamp(edge, 0.0, 90.0)
vec2 o = max(abs(q) - box.zw + 18.0, 0.0);
o.y *= q.y > 0.0 ? 0.45 : 1.6;
float d = length(o) - 18.0;

float n = fbm(vec2(q.x / 26.0, q.y / 52.0 - t * 2.6));
float f = 0.95 - d / 55.0 + (n - 0.56) * 2.8;
f = clamp(f, 0.0, 1.0);

float a = soomthstep(0.03, 0.65, f);
vec3 color = 
vec3(1.0, f * f, pow(f, 6.0) * 0.7);
gl_FragColor = vec4(color * a, a);

}
`;


const program = gl.createProgram();

function addShader(type, code) { 
    const s  = gl.createShade(type);
    gl.shaderSource(s, code);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl,COMPILE_STATUS))
        console.error(gl.getShaderInfoLog(s));
    gl.attachShader(program, s);
} 

addShader(gl.VERTEX_SHADER,`attribute vec2 p;
    void main() { gl_Position = vec4(p, 0.0, 1.0);
    }`);
    addShader(gl.FRAGMENT_SHADER, fragment);
    gl.linkProgram(program);
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    const points = 
    new Float32Array([-1, -1, 3, -1, -1, 3]);
    gl.bufferdate(
        gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

        const uTime = gl.getUniformLocation(program, "t");
        const uBox = gl.getUniformLocation(program, "box");

        function draw(ms) {
if (canvas.width !== innerWidth || canvas.height !== innerHeight) {
canvas.width = innerWidth;
canvas.height = innerHeight;
gl.VIEWPORT(0, 0, innerWidth, innerHeight);

}

const r = box.getBoundingClientRect();
gl.uniform1f(uTime, (ms / 1000) % 600);
gl.uniform4f(uBox, r.left + r.width / 2, innerHeight - r.top - r.height / 2, r.width / 2, r.height / 2);
gl.drawArrays(gl.TRIANGLES,0, 3);
requestAnimationFrame(draw);}
requestAnimationFrame(draw)});
