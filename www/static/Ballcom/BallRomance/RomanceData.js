const RomanceData = {
    /*
    'Template':{
        message:[""],
        image:[''],
        options:{"":'',"":''},
        specialTag:{'':"",'':""},  
        onload:  
    },
    */
    'Template':{
        message:["You shouldn\'t see this","Go away"],
        image:[''],
        options:{'Go away':'Story1',"Option2":'Story1'},
        specialTag:{'Go away':"Thank you!",'Option2':"Idc, be gone."}    
    },
    'Story1':{
        message:[
            `"ball\'s lovers 321!" my mom said as i rolled out of bed.
I pulled up my hair into a messy ball and looked at myself in the mirror. I am so plain and i don't wear any makeup, like the other girls. i am not like them. no boy will ever love me.`,
            `My mom storms up the staricase and screams at me, \"get out! i sold you to Balls Direction for my drug money!!\" I looked at my mom in horror. \"noooooooooooooo!!!!!!111!11!1!\" then balls came up the stairs. \"Oh my god. he is so handsome,\" I think to myself very loudly, \"He also looks like a major douche.\"`],
	    image: ["../Images/CuteBall.png"],
        options:{
            'Continue':'Story2'
        }
    },
    'Story2':{
        message:[`Continue is lame, do something else`],
        image:["../Images/CuteBall.png"],
        options:{
            'Murder God':'God',
            'Turn into a turtle':'TurtleSideQuest',
            'Continue the plot':'Story3'
        }
    },    
    'TurtleSideQuest':{
        message:[`You did it!`, `You are now a turtle and can never turn back. Its kinda sad actually but I dont really care so have fun I guess. You didn\'t even excape from Balls Direction so you\'re his pet now too.`],
        image:["../Images/RomanceTurtle.jpg"],
        options:{
            'Kill all turtles':'TurtleDeath',
            'Call For Bees':function(){alert("But unfortunately, the bees never came...");}
        },    
        specialTag:{'Call For Bees':"But unfortunately, the bees never came..."}
        
    },
    'TurtleDeath':{
        message:[`You accedentally killed yourself.`],
        image:["../Images/BallDeath.jpg"],
        options:{
            'Restart':'Story1',
            'Don\'t Restart':'Story1'
        },
        specialTag:{
            'Restart':function(){
                let godKnife = params.godKnife || 'false';
                let level = params.level || '';

                //alert(level.split(''))
                //alert("2" in [1,2,2])
                //alert("2" in level.split(''))
                //alert(typeof(level.split('')[1]))
                //alert("a".split(''))
                //alert(!("2" in level.split('') || level == "2"))
                //alert(!("2" in level.split('')))
                //alert(!(level == "2"))
                if (!(level.split('').includes('2'))){
                    level = level + "2";
                    alert("YOU GOT 2XP! LEVEL UP!!!");
                } else {
                    alert("You already got this ending, no xp for you!");
                }       
                window.location.replace(window.location.href.split('?')[0] + '?storyIndex=Story1'+`&godKnife=${(godKnife)}`+`&level=${(level)}`);
            },
            'Don\'t Restart':function(){
                alert("Who asked.");
                let godKnife = params.godKnife || 'false';
                let level = params.level || '';
                
                //alert(level.split(''))
                if (!(level.split('').includes('2'))){
                    level = level + "2";
                    alert("YOU GOT 2XP! LEVEL UP!!!");
                } else {
                    alert("You already got this ending, no xp for you!");
                }
                window.location.replace(window.location.href.split('?')[0] + '?storyIndex=Story1'+`&godKnife=${(godKnife)}`+`&level=${(level)}`);
            }
        }
    },
    'God':{
        message:["You decided you should murder god because he called you fat.","Are you ready for the god bossfight?"],
        image:["../Images/CuteBall.png"],
        options:{'YES':'God',"NO":'Story1',"PRAY":'Pray1'},
        specialTag:{'YES':
            function() {
                var godCheck = godCheck || null;
                let godKnife = params.godKnife || 'false';
                //alert("godknife is "+ godKnife);
                //alert((godKnife == true) + " pre-what");
                //alert(true == true);
                //alert(String(godKnife != true) + " what");
                //alert((godKnife == 'true') + " WHAT");
                if (godKnife == 'true') {
                    alert("sneaky bugger got the god knife!?!?");
                    //alert(window.location.href.split('?')[0] + '?storyIndex=GodBoss'+ `&godKnife=${(godKnife)}`);
                    window.location.replace(window.location.href.split('?')[0] + '?storyIndex=GodBoss'+`&godKnife=${(godKnife)}`+`&level=${(level)}`);
                    
                } else {
                    alert("No you\'re not.");
                }
            },
            'NO':"Then go back so you can train for battle"}    
    },
    'GodBoss':{
        message:["WIP"],
        image:["../Images/CuteBall.png"],
        options:{'win':'Story1',"lose":'Story1'},
        specialTag:{'win':"No.",'lose':"Sure!"}    
    },
    'Pray1':{
        message:["You pray to your god, Balls Direction, for guidence in these dark times"],
        image:['../Images/CuteBall.png'],
        options:{"Suffer":'Suffer1',"Repent":'Pray1'},
        specialTag:{'Repent':"You try repenting, but you remember that you forgot what repent means.\nYou feel quite remorseful about this..."}    
    },
    'Suffer1':{
        message:["You proceed to suffer","You killed yourself and gained 1 xp","YOU LEVELED UP!!!"],
        image:['../Images/BallDeath.jpg'],
        options:{"Restart":'Story1'},
        specialTag:{'Restart':
            function(){
                let godKnife = params.godKnife || 'false';
                let level = params.level || '';
                
                //alert(level.split(''))
                if (!(level.split('').includes('1'))){
                    level = level + "1";
                    //alert("gar");
                } else {
                    alert("You already got this ending, no xp for you!");
                }
                window.location.replace(window.location.href.split('?')[0] + '?storyIndex=Story1'+`&godKnife=${(godKnife)}`+`&level=${(level)}`);
            }
        }    
    },
    'Map':{
        message:["EGG SALAD RECIPE","STOP PANICKING"],
        image:['../Images/BallDeath.jpg'],
        options:{"press for not lasers":'Map'},
        specialTag:{'press for not lasers':
            function(){
                var pic = document.createElement('img');
                //pic.id = 'CuteBall';
                //alert(RomanceData[storyIndex].image[i]);
                pic.src = "../Images/WeirdBall.png";
                pic.style.height="350px";
                document.body.appendChild(pic);
            }
        },
        onLoad:
            function(){
                var element = document.createElement('input');
                //pic.id = 'CuteBall';
                //alert(RomanceData[storyIndex].image[i]);
                element.type="text";
                element.style.height="350px";
                document.body.appendChild(element);
                //alert("nono u die");
            }
    },
    'Story3':{
        message:[`I look at Balls direction and see his face. his handsome round face. I go infor a slap to make him like me. it works. He says, lets go on a date.`,`Balls direction tells me all about his life, how he used to work at wendeys, how he used to wokr at mcdonalds afterwords, how both of them burned down after they wre loooking for the others' spy, and about bob the button. he said that bob is his best friend even though he never actually saw him. I feel like I've herd of him before somewher but I'm not sure. We go on our marry way on this boat.`],
        image:["../Images/CuteBall.png"],
        options:{
            'excersise':'Story3'
            },
        specialTag:{'excersise': "You have achieved a muscle."}
    },

    

/*
    'Template':{
        message:[""],
        image:[''],
        options:{"":'',"":''},
        specialTag:{'':"",'':""}    
    },
*/  
};

/* Balls Direction is murdered by wenga (gender: yes (actually changed my mind, gender is no)), Balls Lover 321 falls in love with Wenga and knife friend (ball knife shh for kill ball) 

knife friend kidnaps Wenga to marry her(???) then Ball's Lover 321! becomes jealous and tricks knife friend into signing a marrage form with themselves. Now that they are married, Ball's Lover can now marry another woman in order to feel adeqite and steal money from knife friend to pay for a bigger wedding

knife is femaile ball's gender isn't

lungs

New Script:
By Tyler:

I look at Balls direction and see his face. his handsome round face. I go infor a slap to make him like me. it works. He says, lets go on a date.


Balls direction tells me all about his life, how he used to work at wendeys, how he used to wokr at mcdonalds afterwords, how both of them burned down after they wre loooking for the others' spy, and about bob the button. he said that bob is his best friend even though he never actually saw him. I feel like I've herd of him before somewher but I'm not sure. We go on our marry way on this boat.

Balls direction asks me something that i've never been asked before. He asks me if I want to say hi to him. I knwe thes was code for do I want to marry him. I was about to say yes when it happend.

Wenga: *teleports behind him* "あなたはすでにハゲです" (according to gogle trnslete, you are already balled) *pulls out knife friend*

Wenga is now dumping chery sauce on balls direction, and then I see his beautifal face and her beautiful frien.

Wenga (gender: yes (actually, I changed my mind, gender: no (actally i change my mind agan, gender: ball))) is one with the balls. their knife firied (gender:female) is named Knife friends and is a knife and a friend.

I say to Wenga, kiss me ballby. teh say no, i dont has a mouth. Knife friends also dosn't have a moth becus she is just nife. I, ball's lover 321! am not going to stand for thks discrimination and I kiss the ball in the ball. bad ida. Wenga was two hot. Knife friends said teh was too cold, then they started kicking me and i fellded alseep.

when I awoahk, wenga was doing tehr thing so i was just wiht Knife friends. I asked knife friends hwo she felt about being a murder weapon. She said it was fun, and offered to do her business to me. I said sorry, I need to play fortnite. I played fortnite wihl knife friends watched me get a nice dub. I didn't do gud so knife friends thretend to friend and knife me, then wenga came back from whateve teh was doing

*/


