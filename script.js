const analogico = document.getElementById("analogico")
const digital = document.getElementById("digital")
const botao = document.getElementById("trocar")

let modo = "analogico"

botao.addEventListener("click",()=>{

if(modo === "analogico"){
analogico.style.display = "none"
digital.style.display = "block"
modo = "digital"
}else{
analogico.style.display = "block"
digital.style.display = "none"
modo = "analogico"
}

})

function atualizarRelogio(){

const agora = new Date()

const h = agora.getHours()
const m = agora.getMinutes()
const s = agora.getSeconds()

/* digital */

document.getElementById("tempo").textContent =
`${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`

/* analógico */

const horaDeg = ((h%12)/12)*360 + (m/60)*30
const minDeg = (m/60)*360
const segDeg = (s/60)*360

document.getElementById("hora").style.transform = `rotate(${horaDeg}deg)`
document.getElementById("minuto").style.transform = `rotate(${minDeg}deg)`
document.getElementById("segundo").style.transform = `rotate(${segDeg}deg)`

}

setInterval(atualizarRelogio,1000)
atualizarRelogio()