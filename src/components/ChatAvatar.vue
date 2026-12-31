<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";

/**
 * Avatar orb ported/adapted from the Vue portfolio Avatar.vue:
 * WebGL ring/spoke shader driven by an audio level. Colour comes
 * from the hub avatar profile theme (database); while TTS plays,
 * an AnalyserNode on the audio element drives the animation.
 */
const props = withDefaults(defineProps<{
  color?: string;
  speaking?: boolean;
  audioElement?: HTMLAudioElement | null;
}>(), { color: "#5B5BD6", speaking: false, audioElement: null });

const canvas = ref<HTMLCanvasElement | null>(null);
let raf = 0;
let level = 0.12;
let audioContext: AudioContext | null = null;
let analyser: AnalyserNode | null = null;
let source: MediaElementAudioSourceNode | null = null;
let frequencyData: Uint8Array | null = null;
const attached = new WeakSet<HTMLAudioElement>();

function hexToRgb(hex: string): [number, number, number] {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return [0.36, 0.36, 0.84];
  const n = parseInt(m[1], 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function attachAudio(element: HTMLAudioElement) {
  if (attached.has(element)) return;
  attached.add(element);
  try {
    audioContext ??= new AudioContext();
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.84;
    frequencyData = new Uint8Array(analyser.frequencyBinCount);
    source?.disconnect();
    source = audioContext.createMediaElementSource(element);
    source.connect(analyser);
    analyser.connect(audioContext.destination);
  } catch (error) {
    console.warn("Avatar audio element could not be connected", error);
  }
}

watch(() => props.audioElement, (el) => { if (el) attachAudio(el); });

// The context is created on mount (no gesture), so it starts suspended;
// createMediaElementSource reroutes the element through it, meaning a
// suspended context = silent TTS even when play() succeeds. Resume on
// any user gesture and whenever speaking starts.
function resumeAudio() { audioContext?.resume().catch(() => {}); }
watch(() => props.speaking, (s) => { if (s) resumeAudio(); });

onMounted(() => {
  window.addEventListener("pointerdown", resumeAudio);
  window.addEventListener("keydown", resumeAudio);
  const el = canvas.value;
  if (!el) return;
  const gl = el.getContext("webgl", { alpha: true });
  if (!gl) return;

  const compile = (type: number, src: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    return shader;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, `
    attribute vec2 position;
    void main() { gl_Position = vec4(position, 0.0, 1.0); }
  `));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, `
    precision mediump float;
    uniform vec2 resolution;
    uniform float time;
    uniform float audio;
    uniform vec3 primaryColor;
    float ring(vec2 uv, float radius, float thickness) {
      return smoothstep(thickness, 0.0, abs(length(uv) - radius));
    }
    float spokes(vec2 uv, float count, float speed) {
      float angle = atan(uv.y, uv.x) + time * speed;
      return smoothstep(0.965, 1.0, abs(sin(angle * count)));
    }
    void main() {
      vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
      float pulse = 0.08 + audio * 0.2;
      float core = ring(uv, 0.22 + pulse, 0.03 + audio * 0.02);
      float inner = ring(uv, 0.42 + sin(time * 1.7) * 0.025, 0.013);
      float outer = ring(uv, 0.72 + audio * 0.08, 0.018);
      float halo = smoothstep(0.95 + audio * 0.15, 0.18, length(uv));
      float radial = spokes(uv, 18.0, 0.38) * outer;
      float fine = spokes(uv, 54.0, -0.22) * ring(uv, 0.58, 0.02);
      float glow = core * 1.5 + inner + outer * 1.4 + radial + fine * 0.7;
      vec3 base = clamp(primaryColor, 0.0, 1.0);
      vec3 color = base * (0.18 + audio * 0.08) * halo
        + min(base * (1.35 + audio * 0.35), vec3(1.0)) * glow
        + min(base * 1.6, vec3(1.0)) * core;
      gl_FragColor = vec4(color, smoothstep(1.05, 0.2, length(uv)));
    }
  `));
  gl.linkProgram(program);
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uResolution = gl.getUniformLocation(program, "resolution");
  const uTime = gl.getUniformLocation(program, "time");
  const uAudio = gl.getUniformLocation(program, "audio");
  const uColor = gl.getUniformLocation(program, "primaryColor");
  const start = performance.now();

  const frame = () => {
    const size = el.clientWidth * window.devicePixelRatio;
    if (el.width !== size) { el.width = size; el.height = size; }
    gl.viewport(0, 0, el.width, el.height);

    let target = 0.12 + Math.sin(performance.now() / 520) * 0.04;
    if (props.speaking && analyser && frequencyData) {
      analyser.getByteFrequencyData(frequencyData as Uint8Array<ArrayBuffer>);
      const sum = frequencyData.reduce((total, value) => total + value, 0);
      target = Math.min(sum / frequencyData.length / 155, 1);
    } else if (props.speaking) {
      target = 0.45 + Math.sin(performance.now() / 140) * 0.2;
    }
    level = level * 0.82 + target * 0.18;

    gl.uniform2f(uResolution, el.width, el.height);
    gl.uniform1f(uTime, (performance.now() - start) / 1000);
    gl.uniform1f(uAudio, level);
    const [r, g, b] = hexToRgb(props.color);
    gl.uniform3f(uColor, r, g, b);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    raf = requestAnimationFrame(frame);
  };
  frame();
});

onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  window.removeEventListener("pointerdown", resumeAudio);
  window.removeEventListener("keydown", resumeAudio);
});
</script>

<template>
  <canvas ref="canvas" class="avatar" aria-label="Avatar" />
</template>

<style scoped>
.avatar { width: 100%; height: 100%; display: block; }
</style>
