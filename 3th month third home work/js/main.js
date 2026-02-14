


const square = document.getElementById('square');
  const input = document.getElementById('fullInput');
  let topPosition = 175;

  document.getElementById('up').addEventListener('click', () => {
    topPosition -= 10;
    if(topPosition < 0) topPosition = 0;
    square.style.top = topPosition + 'px';
  });

  document.getElementById('down').addEventListener('click', () => {
    topPosition += 10;
    const maxTop = window.innerHeight - square.clientHeight;
    if(topPosition > maxTop) topPosition = maxTop;
    square.style.top = topPosition + 'px';
  });