(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.badge = function() {
	this.initialize(img.badge);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,84,84);


(lib.badge_2 = function() {
	this.initialize(img.badge_2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,106,104);


(lib.Base = function() {
	this.initialize(img.Base);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,303,96);


(lib.Bayi = function() {
	this.initialize(img.Bayi);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,241,231);


(lib.BG = function() {
	this.initialize(img.BG);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,320,480);


(lib.BG_1 = function() {
	this.initialize(img.BG_1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,320,480);


(lib.Botol = function() {
	this.initialize(img.Botol);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,119,143);


(lib.Bubble = function() {
	this.initialize(img.Bubble);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,182,84);


(lib.Grade = function() {
	this.initialize(img.Grade);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,122,97);


(lib.Line1 = function() {
	this.initialize(img.Line1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,206,41);


(lib.Line2 = function() {
	this.initialize(img.Line2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,292,52);


(lib.Line3 = function() {
	this.initialize(img.Line3);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,263,40);


(lib.Line4 = function() {
	this.initialize(img.Line4);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,194,36);


(lib.Logo = function() {
	this.initialize(img.Logo);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,119,94);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.txt_bubble = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bubble();
	this.instance.setTransform(-75.05,-69.3,0.8247,0.8247);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.txt_bubble, new cjs.Rectangle(-75,-69.3,150.1,69.3), null);


(lib.txt_4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Line4();
	this.instance.setTransform(-97,-36);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.txt_4, new cjs.Rectangle(-97,-36,194,36), null);


(lib.txt_02 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Line2();
	this.instance.setTransform(-107.05,-38.15,0.7332,0.7332);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.txt_02, new cjs.Rectangle(-107,-38.1,214.1,38.1), null);


(lib.txt_01 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Line1();
	this.instance.setTransform(-68.4,-27.25,0.6642,0.6642);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.txt_01, new cjs.Rectangle(-68.4,-27.2,136.8,27.2), null);


(lib.muter = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.badge_2();
	this.instance.setTransform(-46.85,-92,0.8846,0.8846);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.muter, new cjs.Rectangle(-46.8,-92,93.69999999999999,92), null);


(lib.mc_grade = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Grade();
	this.instance.setTransform(-17,-27.05,0.2787,0.2787);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_grade, new cjs.Rectangle(-17,-27,34,27), null);


(lib.mc_bayi = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bayi();
	this.instance.setTransform(-157,-301.05,1.3032,1.3032);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_bayi, new cjs.Rectangle(-157,-301,314.1,301), null);


(lib.logo = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Logo();
	this.instance.setTransform(-33.75,-53.3,0.5672,0.5672);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.logo, new cjs.Rectangle(-33.7,-53.3,67.5,53.3), null);


(lib.loc_btn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.loc_name = new cjs.Text("SPORTS STATION\nLIPPO MALL PURI", "48px 'Arial Rounded MT Bold'", "#FFFFFF");
	this.loc_name.name = "loc_name";
	this.loc_name.lineHeight = 50;
	this.loc_name.lineWidth = 490;
	this.loc_name.parent = this;
	this.loc_name.setTransform(-113,-24.65,0.4284,0.4284);

	this.timeline.addTween(cjs.Tween.get(this.loc_name).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.loc_btn, new cjs.Rectangle(-113.8,-25.5,211.7,55.2), null);


(lib.botol = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Botol();
	this.instance.setTransform(-59.5,-143);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.botol, new cjs.Rectangle(-59.5,-143,119,143), null);


(lib.bg1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.BG_1();
	this.instance.setTransform(-160,-480);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bg1, new cjs.Rectangle(-160,-480,320,480), null);


(lib.BG_Bayi = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.BG();
	this.instance.setTransform(-208.65,-626,1.3042,1.3042);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.BG_Bayi, new cjs.Rectangle(-208.6,-626,417.29999999999995,626), null);


(lib.loc1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FCB71D").s().p("AhKBUQgrhMgBgyQABgxAigjQAjgjAwAAQAxAAAiAjQAjAjAAAxQAAAygqBMQgtBNgfAAQgfAAgrhNgAg4hnQgYAXAAAiQAAAhAYAXQAXAYAhAAQAhAAAYgYQAYgXAAghQAAgigYgXQgYgYghAAQghAAgXAYg");
	this.shape.setTransform(-117.15,-8.3);

	this.instance = new lib.Base();
	this.instance.setTransform(-152,-42,1,0.8719);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-152,-42,303,83.7);


(lib.Path_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AoPGDQgnhiAAhtQAAjqCmimQCnimDpAAQDrAAClCmQCnCmAADqQgBBrgmBkg");
	this.shape.setTransform(56.65,38.675);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Path_1, new cjs.Rectangle(0,0,113.3,77.4), null);


(lib.find = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.004)").s().p("A4/eLMAAAg8VMAx/AAAMAAAA8Vg");
	this.shape.setTransform(-0.025,-94.875);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.027)").s().p("A4/eLMAAAg8VMAx/AAAMAAAA8Vg");
	this.shape_1.setTransform(-0.025,-94.875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-160,-287.9,320,386.09999999999997);


(lib.grade = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.mc_grade();
	this.instance.setTransform(0,-13.6,1,1,0,0,0,0,-13.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.8912,scaleY:0.8912},49).to({scaleX:1,scaleY:1},50).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-17,-27,34,27);


(lib.Bayi_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.mc_bayi();
	this.instance.setTransform(0,-25.9,1,1,0,0,0,0,-25.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({scaleY:1.0238},20).to({scaleY:1},20).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-157,-307.6,314.1,308.3);


(lib.badge_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_2
	this.instance = new lib.badge();
	this.instance.setTransform(-42,-88);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(95));

	// Layer_1
	this.instance_1 = new lib.muter();
	this.instance_1.setTransform(0,-46,1,1,0,0,0,0,-46);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:180},94).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-65.7,-111.6,131.5,131.4);


(lib.btnprv = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F8A800").s().p("AgVAxIg9hOQgKgMANgKQAOgKAQAGIAmAQQALAEAMgEIAmgQQAQgGAOAKQANAKgJAMIg+BOQgHAJgPAAQgNAAgIgJg");
	this.shape.setTransform(-0.1544,3.222);

	this.instance = new lib.Path_1();
	this.instance.setTransform(0,0.05,0.3298,0.3298,0,0,0,56.9,39);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-18.7,-12.8,37.3,25.5);


(lib.btnnxt = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F8A800").s().p("AgVAxIg9hOQgKgMANgKQAOgKAQAHIAmAPQALAEAMgEIAmgPQAQgHAOAKQANAKgKAMIg9BOQgHAJgPAAQgNAAgIgJg");
	this.shape.setTransform(-0.1128,3.285);

	this.instance = new lib.Path_1();
	this.instance.setTransform(0,0.05,0.3298,0.3298,0,0,0,56.9,39);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-18.7,-12.8,37.3,25.5);


// stage content:
(lib.Sleek = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,109,147];
	// timeline functions:
	this.frame_0 = function() {
		// Disable right-click context menu on the entire canvas
		canvas.addEventListener("contextmenu", function(e) {
		    e.preventDefault();
		});
	}
	this.frame_109 = function() {
		this.loc_btn.loc_name.font = "bold 48px Arial Rounded MT";
		this.loc_btn.loc_name.text = "Mencari RSIA Terdekat...";
		this.jarak.text = "";
		
		// Daftar Indomaret (Jakarta) dengan koordinat (contoh 10 titik)
		// 40 RSIA Jabodetabek dengan koordinat siklik dari contoh sebelumnya
		const places = [
		  { name: "RSIA Bunda Jakarta", lat: -6.195000, lng: 106.840000 }, 
		  { name: "RSIA Tambak", lat: -6.208103, lng: 106.840742 }, 
		  { name: "RSIA YPK Mandiri", lat: -6.189420, lng: 106.837330 }, 
		  { name: "RSIA Primaya Evasari", lat: -6.192300, lng: 106.848100 }, 
		  { name: "RSIA SamMarie Basra", lat: -6.230720, lng: 106.907950 }, 
		  { name: "RSIA Bunda Aliyah", lat: -6.234670, lng: 106.902310 }, 
		  { name: "RSIA Sayyidah", lat: -6.315750, lng: 106.953720 }, 
		  { name: "RSIA Asta Nugraha", lat: -6.223000, lng: 106.910000 }, 
		  { name: "RSIA Brawijaya Antasari", lat: -6.260000, lng: 106.810000 }, 
		  { name: "RSIA Kemang Medical Care (KMC)", lat: -6.267600, lng: 106.817200 }, 
		  { name: "RSIA Asih", lat: -6.250000, lng: 106.800000 }, 
		  { name: "RSIA Aries", lat: -6.160000, lng: 106.810000 }, 
		  { name: "RSIA Santo Yusuf", lat: -6.140000, lng: 106.850000 }, 
		  { name: "RSIA Family", lat: -6.130000, lng: 106.790000 }, 
		  { name: "RSIA Grand Family", lat: -6.120000, lng: 106.740000 }, 
		  { name: "RSIA Avisena", lat: -6.241500, lng: 107.030500 }, 
		  { name: "RSIA Kartika Husada Bekasi", lat: -6.245800, lng: 106.958700 }, 
		  { name: "RSIA Permata Depok", lat: -6.368500, lng: 106.772400 }, 
		  { name: "RSIA Meilia Depok", lat: -6.386000, lng: 106.884400 }, 
		  { name: "RSIA Bunda Margonda", lat: -6.386100, lng: 106.834100 }, 
		  { name: "RSIA Hermina Mekarsari", lat: -6.441800, lng: 106.903000 }, 
		  { name: "RSIA Juliana Bogor", lat: -6.586100, lng: 106.794600 }, 
		  { name: "RSIA Ummi Bogor", lat: -6.588100, lng: 106.793700 }, 
		  { name: "RSIA Kenari Graha Medika", lat: -6.568200, lng: 106.803400 }, 
		  { name: "RSIA Nuraida Bogor", lat: -6.554000, lng: 106.814300 }, 
		  { name: "RSIA Bunda Suryatni Bogor", lat: -6.550000, lng: 106.780000 }, 
		  { name: "RSIA Sentosa Bogor", lat: -6.578600, lng: 106.779400 }, 
		  { name: "RSIA Pasutri Bogor", lat: -6.592500, lng: 106.791500 }, 
		  { name: "RSIA Citra Insani", lat: -6.387900, lng: 106.740500 }, // Terletak di Parung, Bogor
		  { name: "RSIA Permata Ibu Tangerang", lat: -6.230700, lng: 106.732700 }, 
		  { name: "RSIA Bina Medika Bintaro", lat: -6.280000, lng: 106.720000 }, 
		  { name: "RSIA Sari Asih Ciputat", lat: -6.331500, lng: 106.753300 }, 
		  { name: "RSIA Permata Bekasi", lat: -6.248300, lng: 106.983900 }, 
		  { name: "RSIA Kartika Husada Ciledug", lat: -6.223200, lng: 106.713900 }, 
		  { name: "RSIA Karunia Bunda Bekasi", lat: -6.265100, lng: 107.039600 }, 
		  { name: "RSIA Ananda Bekasi", lat: -6.220200, lng: 106.994700 }, 
		  { name: "RSIA Dhia Ciputat", lat: -6.300000, lng: 106.730000 }, 
		  { name: "RSIA Permata Hati Duren Tiga", lat: -6.262500, lng: 106.828800 }, 
		  { name: "RSIA Tumbuh Kembang Depok", lat: -6.398600, lng: 106.832900 }, 
		  { name: "RSIA Assyifa Jakarta Timur", lat: -6.208400, lng: 106.890600 }, 
		  { name: "RSIA Cinta Kasih Tzu Chi", lat: -6.115800, lng: 106.726500 }, 
		  { name: "RSIA Citra Keluarga Kalideres", lat: -6.141500, lng: 106.711800 }, 
		  { name: "RSIA Permata Sarana Husada", lat: -6.305600, lng: 106.671000 }, 
		  { name: "RSIA Gandaria", lat: -6.255100, lng: 106.790500 }, 
		  { name: "RSIA Mutiara Bunda Jakarta", lat: -6.222300, lng: 106.902300 }, 
		  { name: "RSIA Harapan Bunda Jakarta", lat: -6.243500, lng: 106.883700 }, 
		  { name: "RSIA Tiara Jakarta Barat", lat: -6.162400, lng: 106.762100 }, 
		  { name: "RSIA Permata Pamulang", lat: -6.346800,lng: 106.745500 }, 
		  { name: "RSIA Gizar Jakarta Selatan", lat: -6.297400, lng: 106.804900 }, 
		  { name: "RSIA Bella Bekasi", lat: -6.234100, lng: 107.000600 }
		];
		
		let closestFive = [];
		let currentIndex = 0;
		
		function getDistance(lat1, lon1, lat2, lon2) {
		  const R = 6371;
		  const dLat = (lat2 - lat1) * Math.PI / 180;
		  const dLon = (lon2 - lon1) * Math.PI / 180;
		  const a =
		    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
		    Math.cos(lat1 * Math.PI / 180) *
		    Math.cos(lat2 * Math.PI / 180) *
		    Math.sin(dLon / 2) * Math.sin(dLon / 2);
		  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
		  return R * c;
		}
		
		function updateDisplay() {
		  if (closestFive.length > 0) {
		    const place = closestFive[currentIndex];
		    this.loc_btn.loc_name.text = place.name;
		    this.jarak.text = `${place.distance.toFixed(2)} km`;
		    this.loc_btn.loc_name_btn.lat = place.lat;
		    this.loc_btn.loc_name_btn.lng = place.lng;
		    this.loc_btn.loc_name_btn.nameLabel = place.name;
		  }
		}
		
		function nextPlace() {
		  currentIndex = (currentIndex + 1) % closestFive.length;
		  updateDisplay.call(this);
		}
		
		function prevPlace() {
		  currentIndex = (currentIndex - 1 + closestFive.length) % closestFive.length;
		  updateDisplay.call(this);
		}
		
		navigator.geolocation.getCurrentPosition(
		  position => {
		    const userLat = position.coords.latitude;
		    const userLng = position.coords.longitude;
		
		    closestFive = places
		      .map(place => ({
		        ...place,
		        distance: getDistance(userLat, userLng, place.lat, place.lng)
		      }))
		      .sort((a, b) => a.distance - b.distance)
		      .slice(0, 5);
		
		    currentIndex = 0;
		    updateDisplay.call(this);
		
		    this.nxt.visible = true;
		    this.prv.visible = true;
		
		    this.nxt.buttonMode = true;
		    this.prv.buttonMode = true;
		  },
		  error => {
		    this.loc_btn.loc_name.text = "Location error";
		    this.jarak.text = "";
		  }
		);
		
		this.nxt.addEventListener("click", () => {
		  nextPlace.call(this);
		});
		
		this.prv.addEventListener("click", () => {
		  prevPlace.call(this);
		});
		
		this.loc_btn.buttonMode = true;
		this.loc_btn.mouseChildren = false;
		
		this.loc_btn.addEventListener("click", () => {
		  if (closestFive.length > 0) {
		    const place = closestFive[currentIndex];
		    const placeName = encodeURIComponent(place.name);
		    const url = `https://www.google.com/maps/search/?api=1&query=${placeName}`;
		    window.open(url, "_blank");
		  }
		});
		this.btn_find.mouseEnabled = true;
		
		this.btn_find.addEventListener("click", function(evt) {
		    console.log("Invisible button clicked!");
		    window.open("https://www.instagram.com/sleekbaby_id/", "_blank");  // Replace with the desired URL
		});
	}
	this.frame_147 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(109).call(this.frame_109).wait(38).call(this.frame_147).wait(1));

	// Layer_24
	this.instance = new lib.badge_1();
	this.instance.setTransform(282.45,34.6,0.5212,0.5212,0,0,0,0.1,-45.9);
	this.instance.alpha = 0;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:false},0).to({regX:0,regY:-46,scaleX:0.4133,scaleY:0.4133,x:282.4,y:34.55,alpha:1},10).wait(134));

	// Layer_21
	this.instance_1 = new lib.logo();
	this.instance_1.setTransform(42.95,34.9,0.3144,0.3144,0,0,0,0.1,-26.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regX:0.2,scaleX:0.8348,scaleY:0.8348,x:43},9).to({regX:0.1,scaleX:0.6482,scaleY:0.6482,x:42.9},5).wait(134));

	// Layer_11
	this.btn_find = new lib.find();
	this.btn_find.name = "btn_find";
	this.btn_find.setTransform(160.05,287.95);
	this.btn_find._off = true;
	new cjs.ButtonHelper(this.btn_find, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_find).wait(109).to({_off:false},0).wait(39));

	// btn_up_down
	this.prv = new lib.btnprv();
	this.prv.name = "prv";
	this.prv.setTransform(160.05,396.35,0.8037,0.8037,180,0,0,-0.1,-0.1);
	new cjs.ButtonHelper(this.prv, 0, 1, 1);

	this.nxt = new lib.btnnxt();
	this.nxt.name = "nxt";
	this.nxt.setTransform(160.05,469.7,0.8037,0.8037);
	new cjs.ButtonHelper(this.nxt, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.nxt},{t:this.prv}]},109).wait(39));

	// locations
	this.loc_btn = new lib.loc_btn();
	this.loc_btn.name = "loc_btn";
	this.loc_btn.setTransform(190.95,436.35);

	this.jarak = new cjs.Text("<1000 m", "bold 22px 'Noto Sans Display'", "#FFFFFF");
	this.jarak.name = "jarak";
	this.jarak.textAlign = "center";
	this.jarak.lineHeight = 34;
	this.jarak.parent = this;
	this.jarak.setTransform(42.6951,446.6,0.4284,0.4284);

	this.link_1 = new lib.loc1();
	this.link_1.name = "link_1";
	this.link_1.setTransform(160,433.3);
	new cjs.ButtonHelper(this.link_1, 0, 1, 1);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.349)").s().p("A47HoIAAvPMAx3AAAIAAPPg");
	this.shape.setTransform(160.675,434.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape},{t:this.link_1},{t:this.jarak},{t:this.loc_btn}]},109).wait(39));

	// Layer_18
	this.instance_2 = new lib.grade();
	this.instance_2.setTransform(296.75,264.3,0.5129,0.5129,0,0,0,0,-13.6);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(92).to({_off:false},0).to({regX:0.1,regY:-13.5,scaleX:1.2741,scaleY:1.2741,x:296.95,y:261.5,alpha:1},10).to({regX:0,regY:-13.6,scaleX:1,scaleY:1,x:300.35,y:264.45},5).wait(41));

	// Layer_19 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_71 = new cjs.Graphics().p("Ag2EXQhDgRgwgVQg8gbgngnQg9g8gPhZQgQhYAlhNQAlhMBPgsQBPgsBUAKQAaADAhAKIA7ARIA8AQQAiAKAXAKQA0AYAnAsQAmAsARA2QARA3gGA5QgGA6gdAxQgfA3g2AkQg2Ajg+AJQgSADgWAAQg3AAhHgRg");
	var mask_graphics_72 = new cjs.Graphics().p("AA5EnIgxAAQgbgBgYgEIgegFQgVgFgUgHQgjgNgdgRIgBgBIgbgHQgbgJgagMQgpgSgegYQgigagXggQghgugLg9IAAAAQgLg8APg3QAMgnAXgiQAKgOAMgNQAogrA0gUQARgHAUgEIAGgBQAOgDAQgCQARgEAWgBIAogCQAiACAfALIAPAAQAfAAAmAHQAUADAdAGIAWAFIBHAPIA4ANIAOAFQAiAKAYAOQAfAPAZAWIAGAFQAoAlAWA1IAGAOQAQAtgCAvQgBATgEAUQgGAjgQAfQgPAcgTAXQgPASgSAPQgiAcgyARQgVAIgYAGQgxAKgtADIgrABIgUgBg");
	var mask_graphics_73 = new cjs.Graphics().p("Ag7EtIghgFQgZgFgXgKQgngQgegZIgCgBQgQgCgQgEQgfgHghgLQgygSgkgXIAAAAQgqgagdgjQgqgygNhFIAAgBQgMhGAWg+QARgsAfgjQANgPAQgNQA1grA/gKQATgEAaABIAIABQAPgBAUABQASgBAcADQAZACAVAEQAmAIAgAUIASgCQAkgCArAEQAZACAfAFIAbAEIBRANIBCANIAQADQAsAJAaALQAnAOAeAVIAHAFQAzAmAbA8IAHARQATAzgEA2QgBAXgGAWQgKAngXAjQgTAegaAYQgUARgXANQgqAZg/AJQgaAFgcABQg8ADgwAAIhIgBIg4ACIgZABQgTAAgPgCg");
	var mask_graphics_74 = new cjs.Graphics().p("AECFBQhGgFg0gDQgygEgeACQgRAAgvAFQgoAEgbgCQgSgBgSgEQgcgGgagMQgrgTghggIgCgCQgRgBgUgDQgjgFgogMQg6gRgqgWIAAAAQgzgbgigkQgzg3gPhOIAAgBQgOhQAehFQAVgyAngkQAQgPAUgNQBCgrBKAAQAWgBAeAFIALADIAoAGIA1AJQAeAHAWAHQAqAOAiAcIAUgDQApgEAwACQAeAAAiAEIAfADIBcAMIBMALIATACQA1AJAbAIQAvAMAjAUIAJAFQA8AmAhBEIAJAUQAXA6gHA9QgCAagIAYQgNArgdAmQgaAigfAXQgZASgdALQgyAVhMABIgUAAIgrgBg");
	var mask_graphics_75 = new cjs.Graphics().p("AEYFUQingbg6AEQgQABg4AIQguAGgcgBQg0gCgwgYQgvgXgjgnIgCgCQg3AAhJgRQhDgRgwgVQg8gbgngnQg9g8gPhYQgQhZAlhNQAlhMBPgsQBPgrBUAJQAaADAiAKIA7ARIA8AQQAiAKAXAKQAuAVAkAlQBUgQBtAFQAgACDBAVQBOAIAhAGQA+AMAsAXQBGAnAnBMQAmBLgKBPQgKBQg4BBQg3BAhNAXQgpAMg6AAQg1AAhDgKg");
	var mask_graphics_76 = new cjs.Graphics().p("AE7FfIgHgBQgzgFgogFQgzgIgmgKQgVgGgSgGIgdACIhRAEIgmAAIgvgCQhCgGgwgQIgTgFQgTgIgfgHQgTgHgQgJIgCgBIgRgBQgngBgrgNQgVgGgVgJQgSgIgQgJIgBgBQgxgJgwgQQgygSglgYQgRgKgPgMQgXgSgRgWQgqg0gNhFIAAgBQgMhHAWhAQAJgbAPgYQAVghAegZQAsgmA3gQIARgEQAVgGAZAAQAUgDAaACQAVgBAbAEIAhAFIAOAEQAYAHAaALIAZANQASABAWADQAbACApAHIAtAJIAXAGQAuAPA5AdIAlgCQAzgBAoABQAuAEAqAJIACAAIAsAOQAUgBAcACIBAADQAmADA2AAIAjAAQA9ACAhACIAfADQAzAHApAPQAqAQAgAbQAkAdAYArQAJAPAHARQAbA9gHBBIgCARQgKA4ghAwQgTAcgZAXQgXAUgbAPQgaAPgjAJQgcAIgXAFIgTADQgeAGhAAFIgxABQgrAAgugEg");
	var mask_graphics_77 = new cjs.Graphics().p("AFfFvIgJgBQg6gCgtgHQg4gJgqgTQgXgJgTgMIgiADQgjACg4gCQgVAAgVgDIg1gFQhPgKgxgIIgWgDQgRgDgsAAQgYgBgTgEIgDgBIgSAAQgugCgtgSQgXgKgVgNQgTgLgQgNIgCgBQg0gFg8gRQg7gRgrgXQgTgKgRgMQgcgTgVgXQgzg3gOhPIAAgBQgPhQAehGQANgeATgZQAagiAlgaQA5glBAgHIATgCQAYgBAdAEQAUACAhAGQAUADAiAHQATAEARAGIAQAFQAbAKAaAQIAZASIAugCQAhgBArAEIA0AFIAbAEIB8AdIArACQBAAEAkAEQA2AHArAQIADACQAUAJAYANQAXgCAeABIBIABQAoABA/gEIAngDQBDgEAogBIAiABQA7ACAuANQAyANAmAaQAsAdAdAuQALARAIATQAgBFgJBJIgDATQgMA9gqA0QgYAegfAWQgcAUghAMQgdALgrAGIg5AIIgWACIhrANQg2AGg1AAIgvgBg");
	var mask_graphics_78 = new cjs.Graphics().p("AF5GCQhCAAgxgIQg+gLgugaQgYgOgVgSQhKANhxgSQingbg5AEQgQABg6AIQgtAGgdgBQgzgCgwgYQgvgXgjgnIgCgCQg4AAhIgRQhEgRgwgVQg7gbgognQg8g8gQhYQgQhZAlhNQAlhMBPgsQBPgrBVAJQAZADAjAKIA7ARIA7AQQAiAKAYAKQAtAVAkAlQBVgQBuAFQAgACDAAVQBOAIAhAGQA+AMArAXQAbAPAWAUQAZgEAhgBIBPgBQA1gBBogOQBpgOA0gBQCJgFBTAxQBHAoAlBNQAmBNgMBQQgLBRg6A/Qg6BAhQATQghAIgzABIhWAEQgUABhkAPQhcAMhTAAIgGAAg");
	var mask_graphics_79 = new cjs.Graphics().p("AGjF5Qg9AAgwgIIgSAAIgFgBQgggCghgHQgdgGgVgJQgKgCgFgDQgPgIgWgIQgWADgbACQhCAFhMgIIgQgBIhKgKQgxgHgmgJQgVgFgSgFIgtABQgXABg5AEIgVABQgjABgagCQg/gFgvgRIgHgDQgUgIgdgKQgXgJgSgNIgCgCIgGAAQgmgBgqgLQgZgGgagKIgbgMIgBgBQgwgJgtgQIgGgDQgugRgjgXQgRgLgPgNQgVgSgQgUQgogzgNhEIAAgBQgMhGAVg+QAIgZANgXQAUgiAegbQAogkAygSIAXgHQAVgGAXgCQAVgDAZABQAVgBAaADIAWADIAZAGQASAFAVAIIAjAQIAcADQAYADApAIQAfAGAaAHIAIADQArAQA2AfQAYgDAcgBQAxgBApABQAkACAiAFIASAEIAtAMIAvACIA+AEIBFADIA4ACIBDAEQAeADAYAFQAjAHAcALQANAFAMAGQAQAFAQAIIATgDQAUgBAZAAIApAAIAuACQAVAAAWgCQAfgCAugIIAzgIIAbgDQAagDAdgCQAggCAXgFQATgDAQgFIACgBQAVgHASgCQBAgNA8AIQAnAGAgAOQAYAKAWAPQAyAjAfA7IACACQAfA9gBA/QAAAXgFAXQgQBVhEBGIgGAGQhAA/hRAYQgPAEgQADQgbAGgiADIggADQgwADgRACIgYADIhpAOIgwAFQhGAHhAAAIgQAAg");
	var mask_graphics_80 = new cjs.Graphics().p("AHOF0QhDgBg0gKIgUACIgGAAQggABgogEQgigDgVgFQgNgCgEgCQgOgFgdgDIg2AHQhMAHhOgFIgSgBQgtgEgkgGQg1gIgpgPQgWgIgSgJIg0ACIhVACIgYgBQglgCgdgDQhLgHgugLIgGgCQgTgFgngEQgbgFgVgIIgCgBIgHAAQgqgCgsgPQgbgJgZgNIgbgRIgCgBQgygHg3gQIgGgDQg0gQgmgWQgUgMgRgNQgXgSgTgVQgvg2gOhLIAAAAQgNhMAahEQALgaAQgYQAYgkAjgaQAwgkA5gMIAZgEQAWgDAcACQAUgBAeAFQAUABAfAGIAYAFQAOADAMAFQAVAHAUAKQARAJATAMIAfAAQAdABAqAEQAgAEAeAGIAKACQApAMBIAYIA5AAQA7ACAmADQAoAEAkAJIASAGQAWAIAYALQAXgBAcABIBEACQAfABArAAIA9gCIBKgBQAiABAZADQAnAEAgAJIAbAJQATAAASAEIAVgDQAVgCAcABIAtACIAyADQAYABAWgCQAfgCA0gLQAegGAagEIAdgEQAagCAjgBQAjgDAYgHQATgFASgKIACgBQAXgNARgGQA/gbBEAAQArABAlAMQAbAJAZAOQA7AiAkBAIABACQAkBCgCBGQgBAYgGAaQgVBZhQBNIgGAGQhHBDhWAeQgQAFgSAFQgdAHgkAFIgjAFIhJAIIgaADIhxAPIg0AFQhKAHhBAAIgXAAg");
	var mask_graphics_81 = new cjs.Graphics().p("AhWF0IgSAAQgygDgngGQg5gKgrgUQgXgLgUgOQgbADgdABQglABg3gDIgagDIhIgIIiDgPIgGgBQgSgCgwACQggAAgYgEIgCgBIgHAAQgvgBgugUQgcgLgZgRQgPgLgNgLIgCgCQg0gDhAgRIgGgCQg6gQgqgWQgWgLgTgNQgbgSgVgWQg2g5gOhRIAAgBQgPhSAghIQAMgdATgZQAcgkAqgbQA4gjA+gHQAOgBAOAAQAYAAAfAGQAUADAjAIQAUADAjAIIAaAHIAcAKQAWAIAVANQASAMASAPIAigDQAigDArACIBFAGIAKABICBAaIA/ADQBEAFAkAFQAsAGAkANIAUAIQAYALAXAQQAYgDAeAAIBKABQAfAAAwgDIBDgFIBQgGQAmgCAbABQAqACAjAGIAfAHQAUgEAVAAQALgDAMgBQAWgBAgABIAwAEIA2AEQAcACAVgCQAhgCA6gOQAhgIAbgEIAfgEQAYgCAqgBQAngBAZgKQATgHAUgPIACgCQAYgTAPgJQA+gqBOgHQAvgEAqAKQAeAHAcAOQBCAhApBEIACADQApBHgFBMQgBAbgIAbQgZBdhaBUIgHAGQhPBHhbAkIgkAMQggAKgmAHIgmAGIhRALIgcAEIh4AOIg4AGQhgAJhQgCQhIgBg5gNIgVAFIgHABQghAEgtgBQgngBgWgCQgPAAgDgBQgNgCgkABIg8AIQhBAIg/AAIgngBg");
	var mask_graphics_82 = new cjs.Graphics().p("AhdGHQhCAAgxgIQg+gLgugaQgYgOgVgSQhKANhygSQingbg5AEQgQABg6AIQgtAGgdgBQgzgCgwgYQgvgXgjgnIgCgCQg4AAhIgRQhEgRgwgVQg7gbgognQg8g8gQhYQgQhZAlhNQAlhMBPgsQBPgrBVAJQAZADAjAKIA7ARIA7AQQAiAKAYAKQAtAVAkAkQBVgQBuAGQAgACDAAVQBPAIAhAGQA+AMArAXQAbAPAWATQAZgDAhgBIBPgBQA1gBBngOQBpgOA0gBQBBgDA2AKQAhgNAlgDQAmgEBIAJQBKAKAkgDQAigCBAgRQBBgRAggCQAYgCAwABQAqgCAagMQAUgKAYgVIAngmQA9g4BWgPQBXgPBLAhQBNAhAuBLQAuBMgHBSQgLCEiKB5QhoBah2ApQgyARhBAMQglAHhSALQiAAQg8AFQhoAJhUgCQhOgCg+gPQgPAFgPAEQghAIgzABIhWAEQgUABhkAPQhbAMhTAAIgGAAg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:null,x:0,y:0}).wait(71).to({graphics:mask_graphics_71,x:29.7618,y:322.2496}).wait(1).to({graphics:mask_graphics_72,x:38.4828,y:324.1583}).wait(1).to({graphics:mask_graphics_73,x:47.2116,y:325.6119}).wait(1).to({graphics:mask_graphics_74,x:55.9354,y:326.4894}).wait(1).to({graphics:mask_graphics_75,x:64.6627,y:327.7159}).wait(1).to({graphics:mask_graphics_76,x:76.6376,y:329.3946}).wait(1).to({graphics:mask_graphics_77,x:88.5849,y:330.5183}).wait(1).to({graphics:mask_graphics_78,x:100.5434,y:331.3158}).wait(1).to({graphics:mask_graphics_79,x:112.3183,y:331.3681}).wait(1).to({graphics:mask_graphics_80,x:124.1024,y:331.0963}).wait(1).to({graphics:mask_graphics_81,x:135.8625,y:330.7284}).wait(1).to({graphics:mask_graphics_82,x:147.6487,y:330.8416}).wait(66));

	// Layer_17
	this.instance_3 = new lib.Line3();
	this.instance_3.setTransform(28,314);
	this.instance_3._off = true;

	var maskedShapeInstanceList = [this.instance_3];

	for(var shapedInstanceItr = 0; shapedInstanceItr < maskedShapeInstanceList.length; shapedInstanceItr++) {
		maskedShapeInstanceList[shapedInstanceItr].mask = mask;
	}

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(71).to({_off:false},0).wait(77));

	// Layer_20
	this.instance_4 = new lib.txt_4();
	this.instance_4.setTransform(160,363.05,0.6,0.6,0,0,0,0,-17.9);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(77).to({_off:false},0).to({regY:-18,scaleX:1.2969,scaleY:1.2969,y:362.95},10).to({scaleX:1,scaleY:1,y:363},5).wait(56));

	// Layer_14
	this.instance_5 = new lib.botol();
	this.instance_5.setTransform(241.5,336.2,0.4378,0.4378,0,0,0,0,-6.8);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(77).to({_off:false},0).to({regY:-6.7,scaleX:1.0752,scaleY:1.0752,y:336.3},15).to({scaleX:1.1681,scaleY:1.1681,x:240.85,y:336.25},5).wait(51));

	// Layer_9
	this.instance_6 = new lib.Bayi_1();
	this.instance_6.setTransform(151,188.45,1,1,0,0,0,0,-150.6);
	this.instance_6.alpha = 0;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(48).to({_off:false},0).to({regX:0.1,scaleX:0.7889,scaleY:0.7889,x:134.2,y:206.3,alpha:1},14).wait(86));

	// Layer_16
	this.instance_7 = new lib.txt_bubble();
	this.instance_7.setTransform(200.35,122.8,0.4913,0.4913,0,0,0,0,-34.6);
	this.instance_7.alpha = 0;
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(62).to({_off:false},0).to({scaleX:1.2492,scaleY:1.2492,x:221.55,y:86.05,alpha:1},15).wait(71));

	// Layer_8
	this.instance_8 = new lib.BG_Bayi();
	this.instance_8.setTransform(189.65,240,1,1,0,0,0,0,-313);
	this.instance_8.alpha = 0;
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(48).to({_off:false},0).to({regX:0.1,regY:-312.9,scaleX:0.7889,scaleY:0.7889,x:164.7,y:247,alpha:1},14).wait(86));

	// Layer_15
	this.instance_9 = new lib.txt_01();
	this.instance_9.setTransform(160.15,207.7,2.3408,2.3408,0,0,0,0.1,-13.6);
	this.instance_9.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({regY:-13.7,scaleX:1.6411,scaleY:1.6411,y:207.65,alpha:1},9).to({regY:-13.6,scaleX:1.4487,scaleY:1.4487,x:160.2,y:207.8},5).to({_off:true},48).wait(86));

	// Layer_10
	this.instance_10 = new lib.txt_02();
	this.instance_10.setTransform(160.05,246.25,1.0246,1.0246,0,0,0,0,-19);
	this.instance_10.alpha = 0;
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(9).to({_off:false},0).to({regY:-19.1,scaleX:1.3073,scaleY:1.3073,x:160,y:268.4,alpha:1},9).to({_off:true},44).wait(86));

	// Layer_23
	this.instance_11 = new lib.bg1();
	this.instance_11.setTransform(160,240,1,1,0,0,0,0,-240);
	this.instance_11.compositeOperation = "overlay";

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({_off:true},62).wait(86));

	// Layer_22
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#8918A3").s().p("EgaiAn7MAAAhP1MA1FAAAMAAABP1g");
	this.shape_1.setTransform(160.8,238.4);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).to({_off:true},62).wait(86));

	// stageBackground
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f().s("rgba(0,0,0,0)").ss(1,1,1,3,true).p("EgajgnDMA1HAAAMAAABOHMg1HAAAg");
	this.shape_2.setTransform(160,240);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("EgajAnEMAAAhOHMA1HAAAMAAABOHg");
	this.shape_3.setTransform(160,240);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2}]}).wait(148));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(141,167,257.4,386);
// library properties:
lib.properties = {
	id: 'F7D8CC80F751A449B2E58F6660C82E5D',
	width: 320,
	height: 480,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/badge.png", id:"badge"},
		{src:"images/badge_2.png", id:"badge_2"},
		{src:"images/Base.png", id:"Base"},
		{src:"images/Bayi.png", id:"Bayi"},
		{src:"images/BG.jpg", id:"BG"},
		{src:"images/BG_1.png", id:"BG_1"},
		{src:"images/Botol.png", id:"Botol"},
		{src:"images/Bubble.png", id:"Bubble"},
		{src:"images/Grade.png", id:"Grade"},
		{src:"images/Line1.png", id:"Line1"},
		{src:"images/Line2.png", id:"Line2"},
		{src:"images/Line3.png", id:"Line3"},
		{src:"images/Line4.png", id:"Line4"},
		{src:"images/Logo.png", id:"Logo"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['F7D8CC80F751A449B2E58F6660C82E5D'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;