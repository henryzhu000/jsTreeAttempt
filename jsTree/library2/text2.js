function node(text, x, y){
  const row = document.createElement("div");
  row.style.position = "absolute";
  row.style.left = x + "px";
  row.style.top = y + "px";
  row.style.whiteSpace = "nowrap";   // keep everything on one line
  row.style.fontFamily = "Arial";
  row.style.fontSize = "13px";

  /* ===== label ===== */
  const label = document.createElement("span");
  label.textContent = text;
  label.style.display = "inline-block";
  label.style.padding = "2px 6px";
  label.style.background = "white";
  row.appendChild(label);

  /* ===== helper to create SVG icon ===== */
  function svgIcon(pathD){
    const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("width","12");
    svg.setAttribute("height","12");
    svg.setAttribute("viewBox","0 0 12 12");
    svg.style.marginLeft = "6px";
    svg.style.verticalAlign = "middle";
    svg.style.cursor = "pointer";

    const path = document.createElementNS("http://www.w3.org/2000/svg","path");
    path.setAttribute("d", pathD);
    path.setAttribute("stroke","black");
    path.setAttribute("fill","none");
    path.setAttribute("stroke-width","1.5");
    path.setAttribute("stroke-linecap","round");

    svg.appendChild(path);
    return svg;
  }

  /* ===== icons ===== */
  const check = svgIcon("M2 6 L5 9 L10 2");   // ✓
  const plus  = svgIcon("M6 2 L6 10 M2 6 L10 6"); // +
  const minus = svgIcon("M2 6 L10 6");       // −

  row.appendChild(check);
  row.appendChild(plus);
  row.appendChild(minus);

  /* ===== input 1 ===== */
  const input1 = document.createElement("input");
  input1.type = "text";
  input1.style.marginLeft = "6px";
  input1.style.width = "60px";
  input1.style.fontSize = "12px";
  row.appendChild(input1);

  /* ===== input 2 ===== */
  const input2 = document.createElement("input");
  input2.type = "text";
  input2.style.marginLeft = "4px";
  input2.style.width = "60px";
  input2.style.fontSize = "12px";
  row.appendChild(input2);

  htmlLayer.appendChild(row);
}














node("Item 1",40,40);

node("Folder A",80,80);
node("Item A1",140,120);
node("Item A2",140,160);

node("Folder B",80,200);
node("Item B1",140,240);
node("Item B1 2",140,250);
