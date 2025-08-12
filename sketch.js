
let bodyPose;
let video;
let poses = [];
let connections;


function preload() {
  
  bodyPose = ml5.bodyPose();
}


function gotPoses(results) {
 
  poses = results;
  
}

function setup(){
createCanvas(640, 480)
video = createCapture(VIDEO);
video.size(640, 480);
video.hide()

 bodyPose.detectStart(video, gotPoses);
  connections = bodyPose.getSkeleton();

  
}

function draw(){

 image(video,0,0)

   if (poses.length > 0 ) {
    for(let i=0;i<poses[0].keypoints.length;i++){
  let x = poses[0].keypoints[i].x
  let y = poses[0].keypoints[i].y
  fill(0,0,255)
  stroke(20)
  if(poses[0].keypoints[i].confidence>0.1){
       ellipse(x, y, 20, 20)
      
  }
  
    }
 }
  for (let i = 0; i < poses.length; i++) {
    let pose = poses[i];
    
        for (let j = 0; j < connections.length; j++) {
      let pointAIndex = connections[j][0];
      let pointBIndex = connections[j][1];
      let pointA = pose.keypoints[pointAIndex];
      let pointB = pose.keypoints[pointBIndex];
            
      if (pointA.confidence > 0.1 && pointB.confidence > 0.1) {
        stroke(255, 0, 0);
        strokeWeight(2);
        line(pointA.x, pointA.y, pointB.x, pointB.y);
      }
    }
  }
 
}
//  if (poses.length > 0) {
//     for(let i=0;i<poses[0].keypoints.length;i++){
//   let x = poses[0].keypoints[i].x
//   let y = poses[0].keypoints[i].y
//   fill(0,0,255)
//   stroke(20)
//      ellipse(x, y, 20, 20)
//     }
//  }

