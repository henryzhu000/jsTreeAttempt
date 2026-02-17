function node(
  text, x, y,
  labelX, labelW,
  checkX,
  plusX,
  minusX,
  input1X, input1W,
  input2X, input2W
){
  const row = document.createElement("div");
  row.style.position = "absolute";
  row.style.left = x + "px";
  row.style.top = y + "px";
  row.style.height = "20px";
  row.style.fontFamily = "Arial";
  row.style.fontSize = "13px";

  /* ===== label ===== */
  const label = document.createElement("div");
  label.textContent = text;
  label.style.position = "absolute";
  label.style.left = labelX + "px";
  label.style.top = "0px";
  label.style.width = labelW + "px";
  label.style.padding = "2px 6px";
  label.style.background = "white";
  row.appendChild(label);

  /* ===== circle icon helper ===== */
  function circleIcon(pathD, left){
    const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("width","16");
    svg.setAttribute("height","16");
    svg.setAttribute("viewBox","0 0 16 16");
    svg.style.position = "absolute";
    svg.style.left = left + "px";
    svg.style.top = "2px";
    svg.style.cursor = "pointer";

    const circle = document.createElementNS("http://www.w3.org/2000/svg","circle");
    circle.setAttribute("cx","8");
    circle.setAttribute("cy","8");
    circle.setAttribute("r","7");
    circle.setAttribute("stroke","black");
    circle.setAttribute("fill","white");

    const path = document.createElementNS("http://www.w3.org/2000/svg","path");
    path.setAttribute("d", pathD);
    path.setAttribute("stroke","black");
    path.setAttribute("fill","none");
    path.setAttribute("stroke-width","1.5");
    path.setAttribute("stroke-linecap","round");

    svg.appendChild(circle);
    svg.appendChild(path);
    row.appendChild(svg);
  }

  /* ===== icons ===== */
  circleIcon("M4 8 L7 11 L12 5", checkX);
  circleIcon("M8 4 L8 12 M4 8 L12 8", plusX);
  circleIcon("M4 8 L12 8", minusX);

  /* ===== input1 ===== */
  const input1 = document.createElement("input");
  input1.type = "text";
  input1.style.position = "absolute";
  input1.style.left = input1X + "px";
  input1.style.top = "0px";
  input1.style.width = input1W + "px";
  row.appendChild(input1);

  /* ===== input2 ===== */
  const input2 = document.createElement("input");
  input2.type = "text";
  input2.style.position = "absolute";
  input2.style.left = input2X + "px";
  input2.style.top = "0px";
  input2.style.width = input2W + "px";
  row.appendChild(input2);

  htmlLayer.appendChild(row);
}












node(
  "Item B1 2",
  140, 250,   // row position

  0, 120,     // label x,width
  130,        // check x
  155,        // plus x
  180,        // minus x
  410, 60,    // input1 x,width
  680, 160     // input2 x,width
);
