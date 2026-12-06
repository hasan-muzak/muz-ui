/**
 * A fragment shader on a canvas, with plain WebGL: one triangle over the whole canvas and
 * the uniforms the program has. No library: this is all a background needs.
 */

export type UniformInput = number | boolean | readonly number[]

export interface ShaderRenderer {
  /** Draw one frame with these uniforms. Names the program does not have are skipped. */
  draw: (uniforms: Record<string, UniformInput>) => void
  dispose: () => void
}

const VERTEX_1 = `attribute vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }`
const VERTEX_3 = `#version 300 es
in vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }`

/** Whether a fragment shader is GLSL ES 3.0, which needs WebGL 2. */
export function isGlsl3(fragment: string): boolean {
  return /^\s*#version\s+300\s+es/.test(fragment)
}

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | string {
  const shader = gl.createShader(type)
  if (!shader)
    return 'Could not create a shader.'
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader) ?? 'The shader did not compile.'
    gl.deleteShader(shader)
    return log
  }
  return shader
}

/**
 * Set up `fragment` on `canvas`. Returns the renderer, or the reason it could not be made:
 * no WebGL, or the compiler's log.
 */
export function createRenderer(canvas: HTMLCanvasElement, fragment: string): ShaderRenderer | string {
  const options: WebGLContextAttributes = {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
    powerPreference: 'low-power',
  }
  const three = isGlsl3(fragment)
  const context = (three
    ? canvas.getContext('webgl2', options)
    : canvas.getContext('webgl2', options) ?? canvas.getContext('webgl', options)) as WebGLRenderingContext | null
  if (!context)
    return three ? 'WebGL 2 is not available.' : 'WebGL is not available.'
  const gl = context

  const vertex = compile(gl, gl.VERTEX_SHADER, three ? VERTEX_3 : VERTEX_1)
  if (typeof vertex === 'string')
    return vertex
  const frag = compile(gl, gl.FRAGMENT_SHADER, fragment)
  if (typeof frag === 'string') {
    gl.deleteShader(vertex)
    return frag
  }
  const program = gl.createProgram()!
  gl.attachShader(program, vertex)
  gl.attachShader(program, frag)
  gl.bindAttribLocation(program, 0, 'a_position')
  gl.linkProgram(program)
  gl.deleteShader(vertex)
  gl.deleteShader(frag)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(program) ?? 'The shader did not link.'
    gl.deleteProgram(program)
    return log
  }
  gl.useProgram(program)

  // One triangle larger than the canvas covers every pixel once.
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

  const uniforms = new Map<string, { location: WebGLUniformLocation, type: number }>()
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number
  for (let i = 0; i < count; i++) {
    const info = gl.getActiveUniform(program, i)
    const location = info && gl.getUniformLocation(program, info.name)
    if (info && location)
      uniforms.set(info.name.replace(/\[0\]$/, ''), { location, type: info.type })
  }

  function set(location: WebGLUniformLocation, type: number, value: UniformInput): void {
    const list = typeof value === 'number' || typeof value === 'boolean'
      ? [
          Number(value),
        ]
      : [...value]
    switch (type) {
      case gl.FLOAT: return gl.uniform1f(location, list[0] ?? 0)
      case gl.FLOAT_VEC2: return gl.uniform2f(location, list[0] ?? 0, list[1] ?? 0)
      case gl.FLOAT_VEC3: return gl.uniform3f(location, list[0] ?? 0, list[1] ?? 0, list[2] ?? 0)
      case gl.FLOAT_VEC4: return gl.uniform4f(location, list[0] ?? 0, list[1] ?? 0, list[2] ?? 0, list[3] ?? 1)
      case gl.INT:
      case gl.BOOL: return gl.uniform1i(location, Math.round(list[0] ?? 0))
    }
  }

  return {
    draw(values) {
      if (gl.isContextLost())
        return
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
      for (const [name, value] of Object.entries(values)) {
        const uniform = uniforms.get(name)
        if (uniform)
          set(uniform.location, uniform.type, value)
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose() {
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}
