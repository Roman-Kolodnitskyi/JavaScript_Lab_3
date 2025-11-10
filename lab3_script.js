
(function() {
  const outEl = document.getElementById('out');
  function log(...args){ 
    console.log(...args); 
    if(outEl) outEl.textContent += args.map(a => (typeof a === 'object' ? JSON.stringify(a,null,2) : String(a))).join(' ') + '\n';
  }

  log('--- 1.2.3 — створення car1 через new Object() ---');
  var car1 = new Object();
  car1.color = 'blue';
  car1.maxSpeed = 200;
  car1.driver = {
    name: 'Роман Колодніцький',
    category: 'C',
    personalLimitations: 'No driving at night'
  };
  car1.tuning = true;
  car1.numberOfAccidents = 0;
  log('car1:', car1);

  log('\n--- 1.2.4 — створення car2 через літерал об’єкта ---');
  var car2 = {
    color: 'red',
    maxSpeed: 220,
    driver: {
      name: 'Роман',
      category: 'B',
      personalLimitations: null
    },
    tuning: false,
    numberOfAccidents: 2
  };
  log('car2:', car2);

  log('\n--- 1.2.5 — метод drive у car1 ---');
  car1.drive = function(){ console.log('I am not driving at night'); };
  car1.drive();

  log('\n--- 1.2.6 — метод drive у car2 ---');
  car2.drive = function(){ console.log('I can drive anytime'); };
  car2.drive();

  function Truck(color, weight, avgSpeed, brand, model){
    this.color = color;
    this.weight = weight;
    this.avgSpeed = avgSpeed;
    this.brand = brand;
    this.model = model;

    this.trip = function(){
      if(!this.driver){
        console.log('No driver assigned');
        return;
      }
      let msg = 'Driver ' + this.driver.name + ' ';
      msg += this.driver.nightDriving ? 'drives at night' : 'does not drive at night';
      msg += ' and has ' + this.driver.experience + ' years of experience';
      console.log(msg);
    };
  }

  Truck.prototype.AssignDriver = function(name, nightDriving, experience){
    this.driver = { name, nightDriving, experience };
  };

  var truck1 = new Truck('white', 7000, 80.5, 'Volvo', 'FH');
  var truck2 = new Truck('green', 5000, 70.0, 'Iveco', 'Stralis');

  truck1.AssignDriver('Іван Іваненко', true, 8);
  truck2.AssignDriver('Петро Петров', false, 3);

  truck1.trip();
  truck2.trip();

  class Square {
    constructor(a){ this.a = a; }
    static help(){ console.log('Square: 4 equal sides, area=a^2'); }
    length(){ console.log('Perimeter:', 4*this.a); }
    square(){ console.log('Area:', this.a*this.a); }
    info(){
      console.log('Square info -> sides:', this.a, 'angles: 90,90,90,90');
      this.length(); this.square();
    }
  }

  class Rectangle extends Square {
    constructor(a,b){ super(a); this.b = b; }
    static help(){ console.log('Rectangle: opposite sides equal, area=a*b'); }
    length(){ console.log('Perimeter:', 2*(this.a+this.b)); }
    square(){ console.log('Area:', this.a*this.b); }
    info(){
      console.log('Rectangle info -> sides:', this.a,this.b);
      this.length(); this.square();
    }
  }

  class Rhombus extends Square {
    constructor(a,alpha,beta){ super(a); this.alpha=alpha; this.beta=beta; }
    static help(){ console.log('Rhombus: all sides equal, area=a^2*sin(alpha)'); }
    length(){ console.log('Perimeter:', 4*this.a); }
    square(){ console.log('Area≈', this.a*this.a*Math.sin(this.alpha*Math.PI/180)); }
    info(){
      console.log('Rhombus info -> sides:', this.a, 'angles:', this.alpha,this.beta);
      this.length(); this.square();
    }
  }

  class Parallelogram extends Rectangle {
    constructor(a,b,alpha,beta){ super(a,b); this.alpha=alpha; this.beta=beta; }
    static help(){ console.log('Parallelogram: area=a*b*sin(alpha)'); }
    length(){ console.log('Perimeter:', 2*(this.a+this.b)); }
    square(){ console.log('Area≈', this.a*this.b*Math.sin(this.alpha*Math.PI/180)); }
    info(){
      console.log('Parallelogram info -> sides:', this.a,this.b);
      this.length(); this.square();
    }
  }

  Object.defineProperty(Rhombus.prototype,'getA',{get(){return this.a;}});
  Object.defineProperty(Rhombus.prototype,'setA',{set(v){this.a=v;}});

  Square.help(); Rectangle.help(); Rhombus.help(); Parallelogram.help();

  var sq = new Square(5), rect=new Rectangle(6,3), rh=new Rhombus(4,120,60), par=new Parallelogram(7,4,120,60);
  sq.info(); rect.info(); rh.info(); par.info();

  function Triangular(a=3,b=4,c=5){ return {a,b,c}; }
  console.log(Triangular(), Triangular(2,2,3), Triangular(5,6,7));

  function PiMultiplier(x){ return ()=>Math.PI*x; }
  console.log(PiMultiplier(2)(), PiMultiplier(1.5)(), PiMultiplier(0.5)());

  function Painter(color){
    return function(obj){
      if(obj.type){ console.log(color, obj.type); }
      else console.log('No “type” property occurred!');
    };
  }

  var PaintBlue=Painter('blue'), PaintRed=Painter('red'), PaintYellow=Painter('yellow');
  var obj1={maxSpeed:280,type:'Truck'}, obj2={maxSpeed:180,type:'Sportcar',avgSpeed:90}, obj3={loadCapacity:2400,isCar:true};

  PaintBlue(obj1); PaintRed(obj2); PaintYellow(obj3);
  console.log('--- Demo complete ---');
})();
