'use client';
import { useEffect,useRef } from 'react';

export default function DesignScenes({design}){
  const ref=useRef(null);
  useEffect(()=>{
    if(!['liquid','terrain'].includes(design))return;
    const canvas=ref.current;if(!canvas)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible=true,raf=0,gl=null,ctx=null,program=null,buffer=null,started=performance.now();
    const resize=()=>{const box=canvas.getBoundingClientRect(),scale=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.max(1,Math.round(box.width*scale));canvas.height=Math.max(1,Math.round(box.height*scale));if(gl)gl.viewport(0,0,canvas.width,canvas.height);};
    if(design==='liquid'){
      gl=canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'});
      if(!gl)return;
      const shader=(type,source)=>{const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);return gl.getShaderParameter(s,gl.COMPILE_STATUS)?s:null};
      const vs=shader(gl.VERTEX_SHADER,'attribute vec2 a; varying vec2 uv; void main(){uv=a*.5+.5;gl_Position=vec4(a,0.,1.);}');
      const fs=shader(gl.FRAGMENT_SHADER,'precision mediump float; varying vec2 uv; uniform vec2 res; uniform float t; void main(){vec2 p=(uv-.5)*vec2(res.x/res.y,1.);float r=length(p);float a=atan(p.y,p.x);float w=.026*sin(a*5.+t*1.2)+.018*sin(a*8.-t*.8)+.012*sin(p.x*19.+t);float edge=.345+w;float mask=1.-smoothstep(edge-.012,edge+.012,r);if(mask<.005)discard;float z=sqrt(max(.025,1.-pow(r/edge,2.)));vec3 n=normalize(vec3(p/edge,z));vec3 l=normalize(vec3(-.45,.62,.82));float diffuse=max(dot(n,l),0.);float spec=pow(max(dot(reflect(-l,n),vec3(0.,0.,1.)),0.),32.);float rim=pow(1.-z,2.);vec3 base=mix(vec3(.19,.075,.025),vec3(.91,.42,.075),.35+.25*sin(a*3.+t));vec3 col=base*(.35+.8*diffuse)+vec3(1.,.77,.42)*spec*.95+vec3(.24,.27,.31)*rim*.55;gl_FragColor=vec4(col,mask);}');
      if(!vs||!fs)return;
      program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
      buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.useProgram(program);const loc=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);resize();
    }else{ctx=canvas.getContext('2d');if(!ctx)return;resize();}
    const draw=now=>{
      if(!visible)return;const t=(now-started)/1000;
      if(gl){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.useProgram(program);gl.uniform2f(gl.getUniformLocation(program,'res'),canvas.width,canvas.height);gl.uniform1f(gl.getUniformLocation(program,'t'),t);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);}
      else if(ctx){const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);ctx.lineWidth=1;ctx.strokeStyle='rgba(255,159,28,.38)';const rows=20,cols=34;for(let r=0;r<=rows;r++){ctx.beginPath();for(let c=0;c<=cols;c++){const u=c/cols,v=r/rows,x=w*(.08+u*.84),z=v,y=h*(.32+z*.58)+Math.sin(u*9+t*1.25+z*5)*h*.055*(1-z*.65);if(c===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();}for(let c=0;c<=cols;c++){ctx.beginPath();for(let r=0;r<=rows;r++){const u=c/cols,v=r/rows,x=w*(.08+u*.84),z=v,y=h*(.32+z*.58)+Math.sin(u*9+t*1.25+z*5)*h*.055*(1-z*.65);if(r===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();}}
      if(!reduced)raf=requestAnimationFrame(draw);
    };
    const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible&&!reduced&&!raf)raf=requestAnimationFrame(draw);if(!visible&&raf){cancelAnimationFrame(raf);raf=0;}});io.observe(canvas);if(!reduced)raf=requestAnimationFrame(draw);else draw(performance.now());
    const ro=new ResizeObserver(resize);ro.observe(canvas);
    return()=>{cancelAnimationFrame(raf);io.disconnect();ro.disconnect();if(gl&&buffer)gl.deleteBuffer(buffer);if(gl&&program)gl.deleteProgram(program);};
  },[design]);
  if(design==='liquid')return <div className="liquid-scene" aria-hidden="true"><div className="liquid-orb"/><canvas ref={ref} className="design-canvas design-canvas-liquid"/></div>;
  if(design==='terrain')return <canvas ref={ref} className="design-canvas design-canvas-terrain" aria-hidden="true"/>;
  if(design==='layers')return <div className="layers-scene" aria-hidden="true"><div className="layer layer-wire"><b>WIREFRAME</b></div><div className="layer layer-code"><b>CODE</b><i>&lt;Build /&gt;</i></div><div className="layer layer-design"><b>DESIGN</b><i>Clear by design.</i></div></div>;
  return null;
}
