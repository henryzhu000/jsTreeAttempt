  const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
  const container=document.getElementById("myTree");
 const htmlLayer = document.createElement("div");

function containerDefine(){
  container.style.position = "relative";
  container.style.width = "200px";
  container.style.height = "250px";
  container.style.fontFamily = "Arial";
    container.style.overflow = "auto"; 
}

function svgDefine(){
  svg.style.position = "absolute";
  svg.style.inset = "0";
  svg.style.width = "100%";
  svg.style.height = "100%";
  svg.style.pointerEvents = "none";
  container.appendChild(svg);
}

  function sizeSVG(){
    svg.setAttribute("width",container.clientWidth);
    svg.setAttribute("height",container.clientHeight);
  }

function htmlLayerDefine(){
  htmlLayer.style.position = "absolute";
  htmlLayer.style.inset = "0";
  container.appendChild(htmlLayer);
}

function start(){
    containerDefine(); svgDefine(); sizeSVG(); htmlLayerDefine();
    console.log("hello");
}

start();
window.addEventListener("resize",sizeSVG);






