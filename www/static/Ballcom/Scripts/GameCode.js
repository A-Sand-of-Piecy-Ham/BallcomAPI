//alert("nanaer");
var time = 0;

//var cubeMatrix = [[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]]

class cube {
    constructor(cords) {   
        this.cords = cords;
        this.xRotate = function(rad) {};
        this.yRotate = function(rad) {};
        this.zRotate = function(rad) {};
        this.translate = function(transMatrix) {};
        this.genFaces = function() {
            var tempCords = this.cords;
            alert(this.cords[0][0]==this.cords[0][0])
            alert(this.cords.filter(function(c){
                alert("egg "+this.cords[0]); //error: cannot read "this.cords" since it is within filter method
                
                alert(c[0]==this.cords[0]);
                return(c[0]==this.cords[0][0]);
            }));
            try{
            //alert(this.cords);
                //alert("bingoid: "+this.cords.filter(function(c){alert(c[0]==this.cords[0]);return(c[0]==this.cords[0][0]);}))
                var faces = this.cords.filter(function(c){alert(c[0]==this.cords[0]);return(c[0]==this.cords[0][0]);});
            } catch(error){alert("THIS ONE "+error);}
            alert("bork", tempCords);
            //tempCords = tempCords.filter(function(c){return(!(c in faces));})
            //alert("bork", tempCords);
            return (faces);
            
        };
    }
}

var bob = new cube([[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]]);

alert(bob.cords);
try{
alert(bob.genFaces());
} catch(error) {alert("that one "+error);};


function startGame() {
    var frameRate = 24;
    myGameArea.start();
    //alert("wiggle");
    setInterval(myGameArea.tick, 1000/frameRate);
    //alert("wiggle");
}

var myGameArea = {
  canvas : document.createElement("canvas"),
  start : function() {
    this.canvas.width = 1000;
    this.canvas.height = 500;
    this.context = this.canvas.getContext("2d");
    document.body.insertBefore(this.canvas, document.body.childNodes[0]);
    this.frameNo = 0;
    //alert(`frameNo is ${this.frameNo}`)
  },
    clear : function() {

        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
        //alert("wiggle");
    },
    tick: function() {
        //alert(time);
        time += 1;
        //alert(this.frameNo);
        render();
        
    }
};



var drawLine = function(start,end) {
    var ctx = myGameArea.context;
    ctx.beginPath();
    //alert("wiggle4");
    ctx.moveTo(start[0],start[1]);
    //alert("wiggle3");
    //ctx.beginPath();
    ctx.lineTo(end[0],end[1]);
    ctx.stroke();
    //alert("wiggle5");
};

var render = function() {
    myGameArea.clear();
    //alert("wiggle");
    drawLine([0,0],[time/10,50]);
    //drawLine([0,0],[50,50]);
    //alert("wiggle2");
    //myGameArea.tick();
    //alert("wiggle6");
};

//var genFaces = function() {}
//var drawFaces = function() {}

//alert("gaming");
startGame();