class PhysicsWorld{
  G = 6 // 6.67e-11 is too small! and floating-point errors are not cool
  objects = []

  gravity_force(m1, m2, r){
    return p5.Vector.normalize(r).mult(this.G*m1*m2/(r.magSq()))
  }

  addObject(obj){
    this.objects.push(obj)
    obj.world = this
  }
  removeAllObjects(){
    this.objects = []
  }

  drawLinesBetweenObjects(){
    let prevObj, firstObj

    for(let obj of this.objects){
      if(!prevObj){
        prevObj = obj
        firstObj = obj
      } else {
        line(prevObj.pos.x, prevObj.pos.y, obj.pos.x, obj.pos.y);
        prevObj = obj
      }
    }
    line(prevObj.pos.x, prevObj.pos.y, firstObj.pos.x, firstObj.pos.y);
  }

  render(){
    for(let obj of this.objects){
      obj.update(deltaTime / 1000)
    }
  }
}

class PhysicsObject{
  constructor(name, pos, radius, shape, color, mass, velocity, fixed){
    pos.add(windowWidth / 2, windowHeight / 2, 0) // put them in the center
	  this.name = name
    this.pos = pos || createVector(0,0,0)
    this.radius = radius || 1
    this.shape = shape
    this.color = color
    this.mass = mass || 1
    this.vel = velocity
    this.acc = createVector(0,0,0)
    this.net_force = createVector(0,0,0)
    this.fixed = fixed || false
  }
  getPos(){
    return p5.Vector.sub(this.pos, createVector(windowWidth / 2, windowHeight / 2, 0))
  }
  distance_vector(obj1, obj2){
    return p5.Vector.sub(obj2.pos, obj1.pos)
  }
  calculate_forces(){
    let f = createVector(0,0,0)
    const others = this.world.objects.filter(obj => obj.name !== this.name)
    for(let obj of others){
      let force = this.world.gravity_force(this.mass, obj.mass, this.distance_vector(this, obj))
      f.add(force)
    }
    this.net_force = f
  }
  update_acceleration(){
    this.acc = p5.Vector.div(this.net_force, this.mass)
  }
  update_velocity(dt){
    this.vel.add(p5.Vector.mult(this.acc, dt))
  }
  update_pos(dt){
    this.pos.add(p5.Vector.mult(this.vel, dt))
  }
  add_velocity(velocity){
    this.vel = velocity
  }
  update(dt){
    this.calculate_forces()
    this.update_acceleration()
    this.update_velocity(dt)
    this.update_pos(dt)

    fill(this.color)
    this.shape(this.pos.x, this.pos.y, this.radius)
  }
  
}

export { PhysicsObject, PhysicsWorld}