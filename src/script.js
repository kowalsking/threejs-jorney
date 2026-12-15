import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import GUI from 'lil-gui'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'

/**
 * Base
 */
// Debug
const gui = new GUI()

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()
const movingParts = []

// Axes helper
// const axesHelper = new THREE.AxesHelper()
// scene.add(axesHelper)

/**
 * Textures
 */
const textureLoader = new THREE.TextureLoader()
const matcapTexture = textureLoader.load('/textures/matcaps/7.png')

/**
 * Fonts
 */

const fontLoader = new FontLoader()

fontLoader.load('/fonts/helvetiker_regular.typeface.json', (font) => {
  const textGeometry = new TextGeometry('Dmytro Kozlenko', {
    font: font,
    size: 0.5,
    depth: 0.2,
    curveSegments: 5,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.02,
    bevelOffset: 0,
    bevelSegments: 5,
  })

  textGeometry.computeBoundingBox()
  // textGeometry.translate(
  //   -(textGeometry.boundingBox.max.x - 0.02) * 0.5,
  //   -(textGeometry.boundingBox.max.y - 0.04) * 0.5,
  //   -(textGeometry.boundingBox.max.z - 0.03) * 0.5,
  // )
  const center = textGeometry.center()
  console.log(textGeometry.boundingBox, center)

  const material = new THREE.MeshMatcapMaterial()
  material.matcap = matcapTexture
  material.side = THREE.DoubleSide
  // textMaterial.wireframe = true
  const text = new THREE.Mesh(textGeometry, material)
  scene.add(text)

  const donutGeometry = new THREE.TorusGeometry(0.3, 0.2, 20, 45)

  const distance = {
    max: 10,
    min: 3,
  }

  for (let i = 0; i < 300; i++) {
    const donut = new THREE.Mesh(donutGeometry, material)
    movingParts.push(donut)

    donut.position.randomDirection()

    const radius = distance.min + Math.random() * (distance.max - distance.min)
    donut.position.multiplyScalar(radius)
    // donut.position.x = (Math.random() - 0.5) * (Math.random() * 7 + 3)
    // donut.position.y = (Math.random() - 0.5) * (Math.random() * 7 + 3)
    // donut.position.z = (Math.random() - 0.5) * (Math.random() * 7 + 3)

    // donut.position.x = 2
    // donut.position.y = 1
    // donut.position.z   = 1

    donut.rotation.x = Math.random() * Math.PI
    donut.rotation.y = Math.random() * Math.PI

    const scale = Math.random()
    donut.scale.set(scale, scale, scale)

    scene.add(donut)
  }
})

/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
}

window.addEventListener('resize', () => {
  // Update sizes
  sizes.width = window.innerWidth
  sizes.height = window.innerHeight

  // Update camera
  camera.aspect = sizes.width / sizes.height
  camera.updateProjectionMatrix()

  // Update renderer
  renderer.setSize(sizes.width, sizes.height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  100,
)
camera.position.x = 1
camera.position.y = 1
camera.position.z = 2
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()

const randFloat = (min, max) => Math.random() * (max - min) + min
const rotationSpeed = {
  x: randFloat(-1, 1),
  y: randFloat(-1.5, 1.5),
  z: randFloat(-0.5, 0.5),
}

const tick = () => {
  const elapsedTime = clock.getDelta()

  // Update controls
  controls.update()

  movingParts.forEach((part) => {
    // part.rotation.x += Math.sin(elapsedTime * rotationSpeed.x)
    part.rotation.y += Math.sin(elapsedTime * rotationSpeed.y)
    // part.rotation.z += Math.sin(elapsedTime * rotationSpeed.z)
  })

  // Render
  renderer.render(scene, camera)

  // Call tick again on the next frame
  window.requestAnimationFrame(tick)
}

tick()
