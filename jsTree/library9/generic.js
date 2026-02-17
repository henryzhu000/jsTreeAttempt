const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
const container = document.getElementById("myTree");
const htmlLayer = document.createElement("div");
const content = document.createElement("div");   // KEY LAYER

function containerDefine(){
  container.style.position = "relative";
  container.style.width = "1000px";
  container.style.height = "750px";
  container.style.fontFamily = "Arial";
  container.style.overflow = "auto";
}

function contentDefine(){
  content.style.position = "relative";
  content.style.width = "2000px";   // scrollable size
  content.style.height = "2000px";
  container.appendChild(content);
}

function svgDefine(){
  svg.style.position = "absolute";
  svg.style.left = "0";
  svg.style.top = "0";
  svg.style.pointerEvents = "none";

  svg.setAttribute("width", 2000);
  svg.setAttribute("height", 2000);

  content.appendChild(svg);   // MOVED from container → content
}

function htmlLayerDefine(){
  htmlLayer.style.position = "absolute";
  htmlLayer.style.left = "0";
  htmlLayer.style.top = "0";
  htmlLayer.style.width = "2000px";
  htmlLayer.style.height = "2000px";

  content.appendChild(htmlLayer);   // MOVED from container → content
}

function start(){
  containerDefine();
  contentDefine();     // NEW
  svgDefine();
  htmlLayerDefine();
  console.log("hello");
}

start();
