// NFC Two Tag Effects Example
// Paste two tag IDs from the NFC Tag Identifier example, then use aliases in if statements.
// Requires Android Chrome 89+ over HTTPS. Not supported on iOS.

const tagIds = {
  red: '04:BA:83:36:DF:2A:81', // Paste the serial number for your shirt tag here.
};

const chime = new Audio('www.myinstants.com/media/sounds/clock_Q4ZLaIZ.mp3');

/*let scanCount = 0;
let shirtReads = 0;
let tableReads = 0;
let lastTagLabel = 'No tag scanned yet';
let lastScanTime = 0; */

function setup() {
  createCanvas(windowWidth, windowHeight);
  lockGestures();
  textAlign(CENTER, CENTER);
  rectMode(CENTER);
  textWrap(WORD);

  setupTagAliases();
  enableNfcTap('Tap to enable NFC');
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
    if (isNfcTag('red')) {
      drawRedEffect();
    } else {
      drawReadyState();
    }
  } else {
    drawWaitingState();
  }

  drawStatusBar();
}

function nfcRead(message, serialNumber) {
  //scanCount++;
  lastScanTime = millis();
  lastTagLabel = message.alias || serialNumber || 'Unknown tag';

  if (isNfcTag('red', serialNumber)) {
    shirtReads++;
  }
}


function drawWaitingState() {
  fill(255);
  textSize(32);
  text('Waiting for NFC', width / 2, height / 2 - 38);

  fill(window.nfcError ? color(255, 190, 130) : color(180));
  textSize(16);
  text(nfcStatusText(), width / 2, height / 2 + 28, width - 44);
}

function drawReadyState() {
  fill(116, 255, 174);
  textSize(20);
  text('NFC scanning active', width / 2, 86);

  fill(255);
  textSize(34);
  text('Scan shirt or table', width / 2, height / 2 - 30, width - 44);

  fill(170);
  textSize(18);
  text(setupHintText(), width / 2, height / 2 + 44, width - 56);
}

function drawRedEffect() {
  background(220, 72, 92);
  const pulse = 1 + sin((millis() - lastScanTime) * 0.01) * 0.08;

  fill(255, 235);
  noStroke();
  push();
  translate(width / 2, height / 2 - 30);
  scale(pulse);
  pop();

  fill(255);
  textSize(42);
  text('red', width / 2, height / 2 + 150);

  chime.play("www.myinstants.com/media/sounds/clock_Q4ZLaIZ.mp3") 
}



function drawStatusBar() {
  noStroke();
  fill(0, 0, 0, 150);
  rect(width / 2, height - 46, width, 92);

  fill(255);
  textSize(16);
  text('Last tag: ' + lastTagLabel, width / 2, height - 65, width - 36);

  fill(190);
  textSize(13);
  //text('Scans: ' + scanCount + '   red: ' + shirtReads + '   table: ' + tableReads, width / 2, height - 30);
}

function setupHintText() {
  const missingAliases = [];

  if (String(tagIds.red).trim() === '') {
    missingAliases.push('red');
  }

  if (missingAliases.length > 0) {
    return 'Paste tag IDs into tagIds for: ' + missingAliases.join(', ');
  }

  return 'Hold one of your named tags near the phone.';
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