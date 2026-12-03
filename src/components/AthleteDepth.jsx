import { useEffect, useRef, useState } from 'react';

/*
 * Depth-parallax version of the hero athlete (the "fake 3D" photo technique:
 * akella/fake3d, Codrops 2019). The colour cutout and an AI depth map
 * (Depth Anything V2) are sampled in a fragment shader; each pixel shifts with
 * the pointer by an amount set by its depth, and a soft lime rim light follows
 * the pointer across the depth-derived surface normals.
 *
 * Plain WebGL 1, no libraries, ~2 KB. Renders only when the pointer moves.
 * The <img> stays underneath as the LCP element and fallback; this canvas only
 * fades in once both textures are on the GPU. Any failure leaves the image.
 */

const VERT = `
attribute vec2 p;
varying vec2 uv;
void main() {
  uv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const FRAG = `
precision mediump float;
uniform sampler2D img;
uniform sampler2D dep;
uniform vec2 mouse;
uniform vec2 texel;
varying vec2 uv;
void main() {
  float d = texture2D(dep, uv).r;
  vec2 st = uv + mouse * (d - 0.45) * vec2(0.022, 0.014);
  vec4 c = texture2D(img, st);
  float dx = texture2D(dep, st + vec2(texel.x, 0.0)).r - texture2D(dep, st - vec2(texel.x, 0.0)).r;
  float dy = texture2D(dep, st + vec2(0.0, texel.y)).r - texture2D(dep, st - vec2(0.0, texel.y)).r;
  vec3 n = normalize(vec3(-dx * 6.0, dy * 6.0, 1.0));
  vec3 l = normalize(vec3(-0.55 + mouse.x * 0.5, 0.35 - mouse.y * 0.4, 0.6));
  float rim = pow(max(dot(n, l), 0.0), 6.0) * (1.0 - n.z) * 2.2;
  c.rgb += vec3(0.78, 0.95, 0.41) * rim * 0.16 * c.a;
  gl_FragColor = c;
}`;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const im = new Image();
    im.decoding = 'async';
    im.onload = () => resolve(im);
    im.onerror = reject;
    im.src = src;
  });
}

function AthleteDepth({ src, depth, className, onReady }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  const readyRef = useRef(onReady);
  readyRef.current = onReady;

  useEffect(() => {
    if (readyRef.current) readyRef.current(ready);
  }, [ready]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return undefined;

    let disposed = false;
    let raf = 0;
    let visible = true;
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let intro = 0;

    const compile = (type, code) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, code);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };

    let prog;
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
    } catch (e) {
      return undefined;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uMouse = gl.getUniformLocation(prog, 'mouse');
    const uTexel = gl.getUniformLocation(prog, 'texel');

    const texture = (unit, image) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (w && h && (canvas.width !== w || canvas.height !== h)) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };

    const draw = () => {
      raf = 0;
      if (disposed) return;
      // Short sweep on first show so the depth reads without a mouse
      if (intro < 1) {
        intro = Math.min(intro + 1 / 90, 1);
        const k = Math.sin(intro * Math.PI);
        tx += (Math.cos(intro * Math.PI) * -0.6 * k - tx) * 0.2;
      }
      mx += (tx - mx) * 0.08;
      my += (ty - my) * 0.08;
      resize();
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uMouse, mx, my);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (visible && (intro < 1 || Math.abs(tx - mx) > 0.002 || Math.abs(ty - my) > 0.002)) {
        raf = requestAnimationFrame(draw);
      }
    };
    const queue = () => {
      if (!raf && visible && !disposed) raf = requestAnimationFrame(draw);
    };

    const onPointer = (e) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      queue();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      queue();
    });
    const onLost = (e) => {
      e.preventDefault();
      disposed = true;
      setReady(false);
    };

    Promise.all([loadImage(src), loadImage(depth)])
      .then(([im, dm]) => {
        if (disposed) return;
        texture(1, dm);
        texture(0, im);
        gl.uniform1i(gl.getUniformLocation(prog, 'img'), 0);
        gl.uniform1i(gl.getUniformLocation(prog, 'dep'), 1);
        gl.uniform2f(uTexel, 2 / dm.naturalWidth, 2 / dm.naturalHeight);
        resize();
        draw();
        setReady(true);
        window.addEventListener('pointermove', onPointer, { passive: true });
        window.addEventListener('resize', queue);
        io.observe(canvas);
      })
      .catch(() => {});
    canvas.addEventListener('webglcontextlost', onLost);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', queue);
      canvas.removeEventListener('webglcontextlost', onLost);
      const lose = gl.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
    };
  }, [src, depth]);

  return <canvas ref={ref} className={`${className}${ready ? ' is-ready' : ''}`} aria-hidden="true" />;
}

export default AthleteDepth;
