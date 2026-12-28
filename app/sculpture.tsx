"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OrbitSketch } from "./studio-marks";

const vertexSource = `attribute vec2 aPosition;
void main(){gl_Position=vec4(aPosition,0.,1.);}`;
const fragmentSource = `precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform float uMode;
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smoothMin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float map(vec3 p){
  p.xy=turn(uTime*.19)*p.xy;
  p.xz=turn(sin(uTime*.38)*.75)*p.xz;
  p.yz=turn(-.28+.36*sin(uTime*.42))*p.yz;
  float pulse=sin(uTime*.65)*.035;
  vec3 q=p;
  q.x+=sin(p.y*2.6+uTime*.45)*.12;
  float liquid=smoothMin(length(q-vec3(.35,.22,.0))-.77,length(q-vec3(-.4,-.26,.1))-.72,.55);
  liquid+=sin(q.x*4.+uTime*.5)*sin(q.y*4.-uTime*.3)*sin(q.z*4.)*.035;
  vec3 r=p;r.xy=turn(.45)*r.xy;r.yz=turn(.7)*r.yz;
  float orbit=length(vec2(length(r.xy)-.77,r.z))-(.26+pulse);
  float angle=atan(p.y,p.x);
  float bloom=length(p)-( .8+.16*cos(angle*5.+uTime*.14)*pow(length(p.xy)/max(length(p),.001),3.) );
  float first=mix(liquid,orbit,smoothstep(0.,1.,uMode));
  return mix(first,bloom,smoothstep(1.,2.,uMode));
}
vec3 normal(vec3 p){vec2 e=vec2(.002,0.);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}
vec3 environment(vec3 r){
  vec3 base=mix(vec3(.09),vec3(.37),smoothstep(-.8,.8,r.y));
  float strip=pow(max(0.,1.-abs(r.y-.34)*3.3),3.);
  float second=pow(max(0.,1.-abs(r.x+r.y*.4+.28)*3.8),6.);
  float dark=pow(max(0.,1.-abs(r.y+.25)*4.),8.);
  base+=vec3(1.7*strip+.9*second);
  base*=1.-dark*.85;
  return base+vec3(.6,.64,.68)*pow(max(0.,r.x*.6-r.z*.7),6.)*.65;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uResolution)/min(uResolution.x,uResolution.y);
  vec3 ro=vec3(0.,0.,3.6),rd=normalize(vec3(uv*2.85,-3.6));
  float travel=0.;bool hit=false;
  for(int i=0;i<64;i++){float d=map(ro+rd*travel);if(d<.0007){hit=true;break;}travel+=d*.8;if(travel>6.)break;}
  vec3 color=vec3(0.);float alpha=0.;
  if(hit){
    vec3 p=ro+rd*travel,n=normal(p),r=reflect(rd,n);
    float fresnel=pow(1.-max(0.,dot(n,-rd)),3.);
    float diffuse=max(0.,dot(n,normalize(vec3(-.7,1.,2.))));
    color=environment(r)*(.7+diffuse*.35);
    color+=vec3(.9,.93,.97)*fresnel*.45;
    color=pow(color,vec3(.85));alpha=1.;
  }
  gl_FragColor=vec4(color,alpha);
}`;

function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    powerPreference: "low-power",
    premultipliedAlpha: false,
  });
  if (!gl) return;
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const vertex = compile(gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) {
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
    if (program) gl.deleteProgram(program);
    return;
  }
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.bindAttribLocation(program, 0, "aPosition");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    gl.deleteProgram(program);
    return;
  }
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  const buffer = gl.createBuffer();
  if (!buffer) {
    gl.deleteProgram(program);
    return;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  gl.useProgram(program);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const uniforms = {
    resolution: gl.getUniformLocation(program, "uResolution"),
    time: gl.getUniformLocation(program, "uTime"),
    mode: gl.getUniformLocation(program, "uMode"),
  };

  return {
    draw(progress: number) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
      gl.uniform1f(uniforms.time, progress * 26);
      // Orbit, bloom and liquid share a continuous surface in the shader.
      gl.uniform1f(
        uniforms.mode,
        1 + Math.sin((progress - 0.16) * Math.PI * 3),
      );
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}

export function ScrollSculpture() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const shape = canvas?.parentElement;
    const frame = shape?.closest(".site-frame");
    const footer = frame?.querySelector("footer");
    if (!canvas || !shape || !frame || !footer) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      let renderer: ReturnType<typeof createRenderer> | null = null;
      const showSketch = () => {
        renderer = undefined;
        delete canvas.dataset.ready;
      };
      canvas.addEventListener("webglcontextlost", showSketch);

      // Measure the persistent frame so route transitions don't move the endpoints.
      const path = gsap.timeline({
        defaults: { ease: "sine.inOut" },
        scrollTrigger: {
          start: 0,
          end: () => Math.max(innerHeight, footer.offsetTop - innerHeight),
          scrub: 0.45,
        },
      });
      path
        .set(shape, {
          xPercent: -50,
          yPercent: -50,
          x: "-46vw",
          y: "35vh",
          rotation: -35,
          scale: 0.65,
          opacity: 0,
        })
        .to(shape, {
          x: "-32vw",
          y: "-11vh",
          rotation: 0,
          scale: 0.92,
          opacity: 1,
          duration: 16,
        })
        .to(shape, {
          x: "32vw",
          y: "-16vh",
          rotation: 55,
          scale: 1.16,
          duration: 22,
        })
        .to(shape, {
          x: "20vw",
          y: "19vh",
          rotation: 110,
          scale: 0.8,
          duration: 16,
        })
        .to(shape, {
          x: "-28vw",
          y: "0vh",
          rotation: 160,
          scale: 1.1,
          duration: 19,
        })
        .to(shape, {
          x: "18vw",
          y: "-18vh",
          rotation: 210,
          scale: 0.92,
          duration: 15,
        })
        .to(shape, {
          x: "43vw",
          y: "-30vh",
          rotation: 245,
          scale: 0.65,
          opacity: 0,
          duration: 12,
        });

      // Defer WebGL until the first scroll and leave the GPU idle between updates.
      const draw = () => {
        const progress = path.progress();
        if (progress <= 0 || progress >= 1) return;
        if (renderer === null) {
          renderer = createRenderer(canvas);
          if (renderer) canvas.dataset.ready = "";
        }
        renderer?.draw(progress);
      };
      path.eventCallback("onUpdate", draw);
      const resize = new ResizeObserver(() => {
        const size = Math.min(shape.clientWidth, 480);
        if (canvas.width !== size || canvas.height !== size) {
          canvas.width = canvas.height = size;
          draw();
        }
        path.scrollTrigger?.refresh();
      });
      resize.observe(shape);
      resize.observe(frame);
      return () => {
        resize.disconnect();
        canvas.removeEventListener("webglcontextlost", showSketch);
        showSketch();
        renderer?.dispose();
      };
    });
    return () => media.revert();
  }, []);

  return (
    <div className="sculpture-backdrop" aria-hidden="true">
      <div className="sculpture-form">
        <canvas ref={canvasRef} />
        <OrbitSketch />
      </div>
    </div>
  );
}
