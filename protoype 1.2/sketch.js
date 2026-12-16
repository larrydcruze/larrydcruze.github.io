const tagIds = {
  red: '04:BA:83:36:DF:2A:81', // Paste the serial number for your shirt tag here.
};

let chime; 

//const chime = new Audio('www.myinstants.com/media/sounds/clock_Q4ZLaIZ.mp3');

async function setup() {
  background(252, 186, 3); 
  createCanvas(windowWidth, windowHeight);
  enablePermissionsTap(['sound', 'nfc'], 'tap for NFC and audio!!');
  chime = await loadSound('www.myinstants.com/media/sounds/clock_Q4ZLaIZ.mp3');
}

function setupTagAliases() {
  setAliasIfPresent(tagIds.red, 'red');

}

function setAliasIfPresent(serialNumber, alias) {
  const tagId = String(serialNumber).trim();

  if (tagId !== '') {
    setNfcTagAlias(tagId, alias);
  }
}

function draw() {
  

    if (window.nfcEnabled) {
      if (isNfcTag('red')) {
        drawRedEffect();
      }
      else if (isNfcTag(tagId !== 'red')){
        drawNoColour();
      }
  }
    else {
      waitingForTag()
    }
}

function drawRedEffect() {
  chime.play();

}

function drawNoColour() {
  fill(0);
  textSize(34);
  text('whered you get that', width / 2, height / 2 - 30, width - 44);
}

function waitingForTag() {
  fill(0);
  textSize(34);
  text('enable NFC', width / 2, height / 2);
}
