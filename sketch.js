import { PhysicsObject, PhysicsWorld } from '/physics.js'

const CIRCLE = PIXI.Circle

let app = new PIXI.Application({ width: window.innerWidth, height: window.innerHeight });
document.body.appendChild(app.view);

let elapsed = 0.0;

var mass = 3000
let slider;
var WORLD;
var sliderValue = 0;
var r = 300
var sunEarthModel = false

function setup(){
  // button = createButton('Change to Sun Earth configuration');
  // button.position(0, 0);
  // button.mousePressed(setupSunEarth);

  // button = createButton('Change to Polygon configuration');
  // button.position(0, 50);
  // button.mousePressed(setupPolygon);
  

  WORLD = new PhysicsWorld()

  if(sunEarthModel){
    setupSunEarth()
  }else{
    setupPolygon()
  }
}

setup()


const update = (delta) => {
  elapsed += delta;
  
}

app.ticker.add(update);


function buildPolygon(r, n){
  const phi = 360 / n
  const m_i = mass / (n-1)

  for(let i = 0; i <= n-1; i++){
    const xPos = r * cos(phi*i)
    const yPos = r * sin(phi*i)

    const po = new PhysicsObject(`vertex${i}`, createVector(xPos, yPos, 0), 10, CIRCLE, color(0, 0, 0), m_i, createVector(0,0,0))
    WORLD.addObject(po)
  }
}

function setOrbitalVelocities(r){

  // sum = 0
  // for(let i = 1; i < WORLD.objects.length - 1;i++){
  //     sum += 1/sin(i*180/sliderValue)
  // }

  for(let obj of WORLD.objects){
    obj.calculate_forces()
    // const velocity_magnitude = WORLD.G*obj.mass*1/4*1/r*1/(sliderValue - 1)*sum
    const velocity_magnitude = sqrt(obj.net_force.mag() * r / obj.mass)

    const v0 = obj.getPos().copy()
    v0.normalize()
    v0.rotate(90)
    v0.mult(velocity_magnitude)
    obj.add_velocity(v0)
  }
}


function setupPolygon(){
  sunEarthModel = false
  WORLD.removeAllObjects()
  // slider = createSlider(1, 500, 10, 1);
  // slider.position(50, 80);
  // slider.style('width', '500px');

  buildPolygon(r, sliderValue)
  setOrbitalVelocities(r)
}
function setupSunEarth(){
  sunEarthModel = true
  slider.remove()
  WORLD.removeAllObjects()

  const po = new PhysicsObject(`sun`, createVector(0, 0, 0), 30, circle, color(255, 155, 0), 900989, createVector(0,0,0))
  WORLD.addObject(po)

  const po1 = new PhysicsObject(`planet`, createVector(300, 0, 0), 10, circle, color(0, 0, 255), 5972, createVector(0,0,0))
  WORLD.addObject(po1)

  setOrbitalVelocities(r)
}

function draw() {
  background(220);

  // reference circle
  fill(220)
  stroke(color(155, 155, 155))
  circle(windowWidth / 2, windowHeight / 2, r * 2)

  fill(0)
  stroke(0)

  if(sunEarthModel == false){
    let newSliderValue = slider.value()
    stroke(0);
    fill(0)
    text(`${newSliderValue}`, 10, 100);
  
    if(newSliderValue != sliderValue){
      WORLD.removeAllObjects()
      sliderValue = newSliderValue
      buildPolygon(r, sliderValue)
      setOrbitalVelocities(r)
    }

  }
  WORLD.render()
  WORLD.drawLinesBetweenObjects()
  
}

