

function node(text,x,y){
    const n = document.createElement("div");
    n.textContent = text;
    n.style.position = "absolute";
    n.style.left = x+"px";
    n.style.top = y+"px";
    n.style.padding = "2px 6px";
    n.style.background = "white";
    htmlLayer.appendChild(n);
  }

  /* ===== nodes ===== */
  node("Item 1",40,40);

  node("Folder A",80,80);
  node("Item A1",140,120);
  node("Item A2",140,160);

  node("Folder B",80,200);
  node("Item B1",140,240);

    node("Item B1 2",140,250);