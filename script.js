
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
gsap.registerPlugin(ScrollTrigger,ScrollSmoother,SplitText);


ScrollSmoother.create({
  wrapper: "#smooth-wrapper",
  content: "#smooth-content",
  smooth: 2,
  effects: true,
});
window.addEventListener("load", () => {
    ScrollTrigger.refresh();
});

// Cena
const cena = new THREE.Scene();

// Câmera
const isMobile =  window.innerWidth <= 430;
const cam = new THREE.PerspectiveCamera(
    40,
    isMobile 
    ? window.innerWidth / window.innerHeight 
    : window.innerWidth / window.innerHeight * 0.5,
    0.1,
    1000
);cam.position.z = 3;

// Luzes
const direcional = new THREE.DirectionalLight("white",50);
const ambiente = new THREE.AmbientLight("white",2.2);
cena.add(direcional);

// Renderizador
window.addEventListener("resize", () => {

const mobile = window.innerWidth <= 430;
  
  cam.aspect = mobile 
    ? window.innerWidth / window.innerHeight 
    : window.innerWidth / window.innerHeight * 0.5;
    cam.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);

});
const divcubo = document.querySelector('.cubo');
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
divcubo.appendChild(renderer.domElement);

// colocando o modelo 3D
let cubo = null;

const loader = new GLTFLoader();

loader.load("cubo.glb",
  (objetoCarregado) => {
    cubo = objetoCarregado.scene; 
    cubo.position.set(0.67, 0.67, 0);
    cubo.rotation.set(0, -0.5, -0.3);
    cena.add(cubo);

    if (isMobile) {
  cubo.position.set(0.3, 0.8, 0); // ← x negativo = esquerda, y positivo = cima
  cubo.scale.set(1.5, 1.5, 1.5);
      gsap.to(cubo.position, {
    y: -0.1,
    x: 0,
    ease: "slow(0.2,0.2,false)",    
    scrollTrigger: {
        trigger: ".cubo h2",
        start: "top top",
        end: "90% bottom",
        scrub: 2,
    }
});
} else {
  cubo.position.set(0.67, 0.67, 0); // desktop intocado
  cubo.scale.set(1.2, 1.2, 1.2);
gsap.to(cubo.position, {
    y: -0.8,
    x: -0.5,
    ease: "slow(0.7,0.7,false)",    
    scrollTrigger: {
        trigger: ".cubo",
        start: "top top",
        end: "90% bottom",
        scrub: 2,
    }
});
}
  },
  undefined,
  (erro) => console.error("Erro ao carregar o modelo:", erro)
);



// Loop de animação
function animate() {
  requestAnimationFrame(animate);

  if (cubo) {
    cubo.rotation.y += 0.03;
  }

  renderer.render(cena, cam);
}

animate();



// animação pre loader



function animarpagina() {
    //animações da section hero 
gsap.from(".hero",{
    opacity: 0,
    duration: 1,
})

}

const tl = gsap.timeline({
    onComplete(){
        animarpagina()
        gsap.to("#prelod",{
        opacity:0,
        duration:3,
        onComplete(){
        gsap.to("#prelod",{
           display:"none",
          })
        }
      })
    }
});

tl.to("#prelod, path",{
    strokeDashoffset: 0,
    duration: 3,

})
tl.to("#prelod, path",{
    fill: "blue",
    strokeDashoffset:0,

})



// animação do trailer
gsap.from(".iframe",{
  opacity:0.0,
  filter: 'blur(10px)',
  rotateX: "92deg",
  scaleX: 1.5,
  top: 0,
  scrollTrigger:{
    trigger:".esquerda",
    scrub:5,
    start:"60% top",
    end:"bottom bottom",
  }
})

gsap.from('h1',{
    opacity:0,
    duration:7,
    y: 100,
    filter: 'blur(60px)',
    stagger:.6,
    
})

gsap.from('h2',{
    opacity:0,
    duration:8,
    y: 100,
    filter: 'blur(60px)',
    stagger:.6,
    scrollTrigger:{
    trigger:".iframe",
    scrub:5,
    start:"95% 40%",
    end:"bottom bottom",
  }
    
})

 // animacao dos textos 

 const textoSplit = document.querySelectorAll(".animate");

textoSplit.forEach((textoUnicoSplit)=>{
    const split = SplitText.create(textoUnicoSplit,{
        type: "words, chars",
        mask: "lines",
    })

    gsap.from(split.chars,{
        y : 40,
        stagger:0.03,
        opacity:0,
        duration: 0.8,
        scrollTrigger: {
            trigger: textoUnicoSplit,            
        }
    }) 
})



