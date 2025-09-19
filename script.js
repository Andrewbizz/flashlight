'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const lightBulb = document.getElementById('bulbDevice');
  const button = document.getElementById('switch');
  const battery = document.getElementById('batteryLevel');
  const bulbText = document.getElementById('bulbState');
  const batteryText = document.getElementById('batteryText');
  const thebulb = document.getElementById('bulbSvg');
  const switchtext = document.getElementById('switchState');

  let isBatteryConnected = false;
  let isSwitchOn = false;

  const turnOnBulb = function () {
    if (isBatteryConnected && isSwitchOn) {
      thebulb.classList.add('bulbon');
      bulbText.innerHTML = 'On ';
    } else {
      console.log('cant come on');
      thebulb.classList.remove('bulbon');
      bulbText.innerHTML = 'Off ';
    }
  };

  const connectBattery = function () {
    isBatteryConnected = !isBatteryConnected;
    onBattery();
    turnOnBulb();
  };

  const onBattery = function () {
    if (isBatteryConnected) {
      battery.setAttribute('fill', 'green');
      batteryText.innerHTML = 'Connected';
    } else {
      battery.setAttribute('fill', '#09202a');
      batteryText.innerHTML = 'Disconnected';
    }
  };

  const switchOn = function () {
    isSwitchOn = !isSwitchOn;
    constOnSwitch();
    turnOnBulb();
  };

  const constOnSwitch = function () {
    if (isSwitchOn) {
      button.classList.add('on', 'switchon');
      switchtext.innerHTML = 'on';
    } else {
      button.classList.remove('on', 'switchon');
      switchtext.innerHTML = 'off';
    }
  };
  battery.addEventListener('click', connectBattery);
  button.addEventListener('click', switchOn);

  console.log(isBatteryConnected, isSwitchOn);

  lightBulb.addEventListener('click', turnOnBulb);
});
