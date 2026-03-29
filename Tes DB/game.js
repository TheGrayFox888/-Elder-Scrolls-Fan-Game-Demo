class Level1 extends Phaser.Scene {

    constructor(){
        super("Level1");
    }

    preload() {
        preload.call(this);
    }

    create() {
        create.call(this);
    }

    update() {
        update.call(this);
    }
}

// LEVEL 2
class Level2 extends Phaser.Scene {
    constructor(){
        super("Level2");
    }

preload(){




    this.load.audio('ded', 'sound/sithis.wav')  
///// AUDIO ///////

    this.load.image('sky', 'imger/mosswall2.png');
    this.load.image('stone', 'imger/brick3.png');
    this.load.image('ice', 'imger/ice.png');
    this.load.image('yap', 'imger/wizz.png');
    this.load.image('wallz', 'imger/tran.png');
    this.load.image('traps', 'imger/gold.png');
    this.load.image('ff', 'imger/holetri.png')
    this.load.image('hunger', 'imger/red.png')
    this.load.image('dead', 'imger/kke.png')
    this.load.image('dedva', 'imger/de.png')
    this.load.image('ending', 'imger/death.png')
    this.load.image('lasthole', 'imger/holel.png')
    this.load.image('skull', 'imger/holel.png');
    this.load.image('wmxd', 'imger/wm.png');
    this.load.image('wmxdd', 'imger/wmdva.png')
    this.load.image('wmxddd', 'imger/kke.png')
    this.load.image('deadd', 'imger/kke.png')


    



    this.load.spritesheet('dude', 
        'imger/assassin.png',
        { frameWidth: 32, frameHeight: 48 }
    );


}



    create() {




   this.demm = this.add.image(400, 300, 'dedva');
   this.demm.setVisible(false)


    this.enddem = this.add.image(400,300, 'ending')
    this.enddem.setVisible(false);

    this.deadd = this.add.image(400, 300, 'dead');
    this.deadd.setVisible(false);


    this.add.image(400, 300, 'sky').setAlpha(0.5);



this.trigger = this.physics.add.staticSprite(760,500,'skull');

this.frozenImage = this.add.image(400,300,'wmxd');
this.frozenImage.setVisible(false);

this.frozenone = this.add.image(400,300, 'wmxdd')
this.frozenone.setVisible(false);

this.frozentwo = this.add.image(400,300, 'wmxddd')
this.frozentwo.setVisible(false);

this.frozenthree = this.add.image(400,300, 'deadd') ///deadd
this.frozenthree.setVisible(false);



    platforms = this.physics.add.staticGroup();


          platforms.create(10,200, 'stone')
          platforms.create(800,250, 'stone')
          platforms.create(350,200, 'ice').setScale(2).refreshBody()
          platforms.create(700,230, 'yap')
          platforms.create(100,300, 'stone')




          platforms.create(700,250, 'stone')
          platforms.create(450,400, 'ice').setScale(2).refreshBody()
          platforms.create(250,480, 'ice').setScale(2).refreshBody()
          platforms.create(100,500, 'stone')
          platforms.create(900,530, 'stone')
          platforms.create(350,500, 'ice').setScale(2).refreshBody()
          platforms.create(490,552, 'ice').setScale(2).refreshBody()
          platforms.create(630,552, 'ice').setScale(2).refreshBody()
          platforms.create(530,600, 'stone')
          platforms.create(400,600, 'stone')
          platforms.create(200,600, 'stone')
          platforms.create(610,600, 'stone')
          platforms.create(600,160, 'wallz').setAlpha(0.5);
          platforms.create(700,50, 'stone')
          platforms.create(770,140, 'ff').setScale(2)
          
          platforms.create(50,480, 'traps')



killers = this.physics.add.staticGroup();



killers.create(330,580, 'trap')
killers.create(200,580, 'trap')
killers.create(700,580, 'trap')
killers.create(90,280, 'trap')
killers.create(80,450, 'hunger').setScale(2)


    player = this.physics.add.sprite(50, 100, 'dude');
    cursors = this.input.keyboard.createCursorKeys();


    player.setBounce(0.2);
    player.setCollideWorldBounds(true);

this.physics.add.overlap(player, this.trigger, playerFrozenEvent, null, this);





this.physics.add.overlap(player, killers, playerDiesLevel2, null, this);



this.anims.create({
    key: 'left',
    frames: this.anims.generateFrameNumbers('dude', { start: 0, end: 3 }),
    frameRate: 10,
    repeat: -1
});

this.anims.create({
    key: 'turn',
    frames: [ { key: 'dude', frame: 4 } ],
    frameRate: 20
});

this.anims.create({
    key: 'right',
    frames: this.anims.generateFrameNumbers('dude', { start: 5, end: 8 }),
    frameRate: 10,
    repeat: -1
});


this.physics.add.collider(player, platforms);


    

}

    update(){
        update(); 

        

    }

    

}

function playerFrozenEvent(player, trigger){

    if (!player.body.enable) return;

    player.setVelocity(0,0);
    player.anims.stop();
    player.body.enable = false;

    this.frozenImage.setVisible(true).setDepth(1200);

 this.time.delayedCall(3000, () => {
        //this.scene.start("Level1");
        this.frozenone.setVisible(true).setDepth(1300);
    }) 
    
    this.time.delayedCall(6000, () => {
    this.frozentwo.setVisible(true).setDepth(1400);

    })


    this.time.delayedCall(8000, () => {
         this.frozenthree.setVisible(true).setDepth(1500);
        })
}


function playerDiesLevel2(player, killer) {

    if (!player.body.enable) return;

    player.setVelocity(0, 0);
    player.anims.stop();
    player.body.enable = false;

    this.deadd.setVisible(true).setDepth(1000);

    this.sound.play('ded',{
        volume: 0.1,
    });

    this.time.delayedCall(3000, () => {

        this.sound.stopAll();
        this.scene.start("Level1"); // go back to Level1

    });

}




var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 600 },
            debug: false
        }
    },
    scene: [Level1, Level2]  
};

var game = new Phaser.Game(config);

function preload ()
{


this.load.audio('click', 'sound/ding.wav');
this.load.audio('setA', 'sound/endd.wav');
this.load.audio('doungne', 'sound/d1.wav')
this.load.audio('k', 'sound/ender.wav')
this.load.audio('ded', 'sound/sithis.wav')


    this.load.image('ice', 'imger/ice.png')
    this.load.image('sky', 'imger/mosswall2.png');
    this.load.image('ground', 'imger/brick3.png');
    this.load.image('star', 'imger/blood.png');
    this.load.image('bomb', 'imger/bomb.png');
    this.load.image('decorationskull', 'imger/skully.png'); ///decorations/////
    this.load.image('exiter', 'imger/ex1.png');       ///////// exit //////////
    this.load.image('demokraj', 'imger/icedeath.png');       //// kraj ///
    this.load.image('trap', 'imger/nail.png')
    this.load.image('dead', 'imger/death1.png')          //// dead ///
    this.load.image('gooner','imger/goon.png')          //// easter egg ///
    this.load.image('menus','imger/intro0.png')
    this.load.image('introo','imger/intro1.png' )  //// intro cutscene 1 ///
    this.load.image('introodva','imger/intro2.png') /// intro cutscene 2 ///
    this.load.image('patricktri', 'imger/wall.png')
    


    this.load.spritesheet('dude', 
        'imger/assassin.png',
        { frameWidth: 32, frameHeight: 48 }
    );
}

var platforms;
var killers;
var kraj;




function create ()
{






    this.dungeonSound = this.sound.add('doungne', {
        volume: 0.1,
        
    });

    this.dungeonSound.play();

    


    
this.anims.create({
    key: 'left',
    frames: this.anims.generateFrameNumbers('dude', { start: 0, end: 3 }),
    frameRate: 10,
    repeat: -1
});

this.anims.create({
    key: 'turn',
    frames: [ { key: 'dude', frame: 4 } ],
    frameRate: 20
});

this.anims.create({
    key: 'right',
    frames: this.anims.generateFrameNumbers('dude', { start: 5, end: 8 }),
    frameRate: 10,
    repeat: -1
});



this.introImages = [
  this.add.image(400, 300, "menus").setDepth(1000),
  this.add.image(400, 300, "introo").setDepth(1000),
  this.add.image(400, 300, "introodva").setDepth(1000),
];

for (let i = 1; i < this.introImages.length; i++) {
    this.introImages[i].setVisible(false);
}

this.introIndex = 0;

this.input.keyboard.on("keydown-SPACE", () => {
  this.introImages[this.introIndex].setVisible(false);

  this.introIndex++;

  if (this.introIndex < this.introImages.length) {
    this.introImages[this.introIndex].setVisible(true);
  } else {
    this.introImages.forEach(img => img.destroy());

    this.input.keyboard.removeAllListeners("keydown-SPACE");
  }
});




    this.add.image(400, 300, 'sky').setAlpha(0.5);
    this.add.image(100,510, 'decorationskull');
    this.add.image(300,510, 'decorationskull');
    this.add.image(400,510, 'decorationskull');




    this.krajigre = this.add.image(400, 300, 'demokraj');
    this.krajigre.setVisible(false);

    this.patrickd = this.add.image(400, 300, 'patricktri');
    this.patrickd.setVisible(false);

    this.deadd = this.add.image(400, 300, 'dead');
    this.deadd.setVisible(false);

    this.eastereggs = this.add.image(700, 50, 'gooner');
    this.eastereggs.setVisible(false);



    platforms = this.physics.add.staticGroup();

    platforms.create(400, 568, 'ground').setScale(3).refreshBody();

    platforms.create(600, 300, 'ground');
    platforms.create(70, 70, 'ground');
    platforms.create(670, 280, 'ground');
    platforms.create(-100, 350, 'ground');
    platforms.create(750, 100, 'ground');
    platforms.create(100, 100, 'ground');  


    
    platforms.create(600, 400, 'ground');  

    platforms.create(300,330, 'ice').setScale(2).refreshBody()
    platforms.create(200,330, 'ice').setScale(2).refreshBody();
    

player = this.physics.add.sprite(900, 10, 'dude');

player.setBounce(0.2);
player.setCollideWorldBounds(true);

this.physics.add.collider(player, platforms);


this.kraj = this.physics.add.staticSprite(790, 370, 'exiter');
this.kraj.setVisible(false);
this.kraj.body.enable = false;



this.physics.add.overlap(player, this.kraj, endscrem, null, this);




cursors = this.input.keyboard.createCursorKeys();




//this.entdugme = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
this.gameOver = false;
/// restart when end of demo ///




stars = this.physics.add.group();

const positions = [
  { x: 300, y: 220 },
  { x: 50, y: 300 },
  { x: 650, y: 120 },
 
];

positions.forEach(p => {
  stars.create(p.x, p.y, 'star');
});


this.physics.add.collider(stars, platforms);

this.physics.add.overlap(player, stars, collectStar, null, this);


stars.children.iterate(function (child) {

    child.setBounceY(Phaser.Math.FloatBetween(0.0, 0.0));

});


var score = 0;
var scoreText;

var textexample;
textexample = this.add.text(500, 10, 'Early Prototype', {fontSize: '16px', fontFamily: 'monospace', fill: 'rgb(113, 113, 113)'  })

scoreText = this.add.text(16, 16, 'BLOOD TRAIL: 0', { fontSize: '32px', fontFamily: 'monospace', fill: '#b42e2eff' });


function collectStar (player, star)
{
    star.disableBody(true, true);

    score += 1;
    scoreText.setText('BLOOD TRAIL: ' + score );
    this.sound.play('click',{
        volume: 0.1, 
    });


    if(score == 3){

this.time.delayedCall(100, () => {
  scoreText.setColor('#ffdd00ff');
});
scoreText.setText('BLOOD TRAIL COLLECTED');
    this.kraj.setVisible(true);            //// kraj ////
    this.kraj.body.enable = true;
    this.eastereggs.setVisible(true);
    this.sound.play('setA', {
        volume: 0.1, 
    });
    
    this.gameOver = true;

    }


}





killers = this.physics.add.staticGroup();
killers.create(200, 530, 'trap');
killers.create(600, 530, 'trap');

this.physics.add.overlap(player, killers, playerDies, null, this);



}  





function update ()
{


if (cursors.left.isDown)
{
    player.setVelocityX(-160);                  // brzina levo //

    player.anims.play('left', true);
}
else if (cursors.right.isDown)
{
    player.setVelocityX(160);              // brzina desno //

    player.anims.play('right', true);
}
else
{
    player.setVelocityX(0);

    player.anims.play('turn');
}

if (cursors.up.isDown && player.body.touching.down)
{
    player.setVelocityY(-230);                 // -330 skok orginal //
}

    

//if(this.gameOver && Phaser.Input.Keyboard.JustDown(this.entdugme)){
//    this.sound.stopAll(); 
//    this.scene.restart();
//}

    
}

function endscrem (player, kraj){
    if(!player.body.enable) return;
    player.body.enable = false;
    this.krajigre.setVisible(true).setDepth(1000);

       this.time.delayedCall(1000, () => {
        
        this.patrickd.setVisible(true).setDepth(1100);
           
    this.sound.play('k',{
        volume: 0.1,
    }) })
    
    this.time.delayedCall(5000, () => {

        this.scene.start("Level2");

    });


} // blue diamond //

function playerDies(player, killer) {
    if (!player.body.enable) return;
    player.setVelocity(0, 0);
    player.anims.stop();
    player.body.enable = false;
    this.deadd.setVisible(true).setDepth(1000);

    this.dungeonSound.stop();



    this.sound.play('ded',{
        volume: 0.1,
    })

    this.time.delayedCall(3000, () => {
        this.sound.stopAll(); 
        this.scene.restart();
        
            
    });



}
 

