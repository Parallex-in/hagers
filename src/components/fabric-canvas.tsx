"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Procedural "cloth in slow motion" — a WebGL fbm shader shaded like soft
 * fabric folds. Stands in for stock fabric video: ~3KB, seamless, and always
 * on-palette. Pauses offscreen; renders a single still frame under
 * prefers-reduced-motion or when WebGL is unavailable (falls back to c1).
 */
export function FabricCanvas({
  c1,
  c2,
  speed = 1,
  className,
}: {
  /** base colour, css hex */
  c1: string;
  /** highlight colour, css hex */
  c2: string;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false });
    if (!gl) return;

    const vs = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
    const fs = `
precision mediump float;
uniform vec2 r;uniform float t;uniform vec3 a;uniform vec3 b;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,w=.5;
  for(int i=0;i<5;i++){v+=w*n(p);p=p*2.03+vec2(1.7,9.2);w*=.55;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/r; vec2 p=uv*vec2(r.x/r.y,1.)*1.4;
  vec2 q=vec2(fbm(p+vec2(0.,t*.05)),fbm(p+vec2(5.2,1.3)-t*.04));
  vec2 w=p+1.7*q+vec2(t*.025,-t*.018);
  float f=fbm(w);
  float e=.02;
  float fx=fbm(w+vec2(e,0.))-f;
  float fy=fbm(w+vec2(0.,e))-f;
  vec3 nrm=normalize(vec3(-fx/e*.22,-fy/e*.22,1.));
  vec3 L=normalize(vec3(-.4,.55,.72));
  float dif=clamp(dot(nrm,L),0.,1.);
  float spec=pow(clamp(dot(reflect(-L,nrm),vec3(0.,0.,1.)),0.,1.),40.)*.09;
  vec3 col=mix(a,b,smoothstep(.12,.88,f));
  col*= .82+.26*dif; col+=spec;
  gl_FragColor=vec4(col,1.);}`;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const hex = (c: string): [number, number, number] => [
      parseInt(c.slice(1, 3), 16) / 255,
      parseInt(c.slice(3, 5), 16) / 255,
      parseInt(c.slice(5, 7), 16) / 255,
    ];
    gl.uniform3fv(gl.getUniformLocation(prog, "a"), hex(c1));
    gl.uniform3fv(gl.getUniformLocation(prog, "b"), hex(c2));
    const uR = gl.getUniformLocation(prog, "r");
    const uT = gl.getUniformLocation(prog, "t");

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uR, canvas.width, canvas.height);
    };

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    const t0 = performance.now() + Math.random() * 4000;
    const frame = () => {
      resize();
      gl.uniform1f(uT, ((performance.now() - t0) / 1000) * speed);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still && visible) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [c1, c2, speed]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn("h-full w-full", className)}
      style={{ background: c1 }}
    />
  );
}
