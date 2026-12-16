const tagIds = {
  red: '04:BA:83:36:DF:2A:81', // Paste the serial number for your shirt tag here.
};

//let chime; 

const chime = new Audio('www.myinstants.com/media/sounds/clock_Q4ZLaIZ.mp3');

async function setup() {
  
  createCanvas(windowWidth, windowHeight);
  enablePermissionsTap(['sound', 'nfc'], 'tap for NFC and audio!!');
  //chime = await loadSound('clock_Q4ZLaIZ.mp3');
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
  background(252, 186, 3); 

    if (window.nfcEnabled) {
      if (isNfcTag(red)) {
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
  textSize(40);
  text('im so red man')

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

function nfcStatusText() {
  if (window.nfcError) {
    return window.nfcError;
  }

  if (window.nfcStatus === 'starting' || window.nfcStatus === 'requesting-permission') {
    return 'Starting NFC. If Chrome asks, tap Allow.';
  }

  if (window.nfcStatus === 'unsupported') {
    return 'Use Android Chrome 89+ on an HTTPS page.';
  }

  return 'Tap the screen to start NFC scanning.';
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}