import * as THREE from 'three';

// A superfície ondula com o tempo de vida de cada chama (a escala vem do
// BombManager). O centro incandescente e as bordas usam a normal em vista.
export function flameMaterial(color) {
  return new THREE.ShaderMaterial({
    uniforms: { edge: { value: new THREE.Color(color) } },
    vertexShader: `
      varying float heat;
      varying vec3 vNormal;
      void main() {
        vec3 p = position;
        float phase = length(modelMatrix[1].xyz) * 13. + modelMatrix[3].x;
        float waves = sin(17. * p.x + phase) * cos(16. * p.z - phase)
                    + sin(24. * p.y - phase + modelMatrix[3].z);
        heat = .5 + .25 * waves;
        vNormal = normalMatrix * normal;
        p *= 1. + .12 * waves;
        p.y += max(p.y, 0.) * heat;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
      }
    `,
    fragmentShader: `
      uniform vec3 edge;
      varying float heat;
      varying vec3 vNormal;
      void main() {
        float t = max(0., normalize(vNormal).z) * .7 + heat * .52;
        vec3 color = mix(edge, vec3(1., .9, .22), smoothstep(.32, .99, t));
        gl_FragColor = vec4(color + .7 * smoothstep(.94, 1.2, t), 1.);
        #include <colorspace_fragment>
      }
    `,
  });
}
