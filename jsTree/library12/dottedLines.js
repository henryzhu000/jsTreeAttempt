
  /* ===== dotted lines ===== */
  function dottedLine(x1,y1,x2,y2){
    const line = document.createElementNS("http://www.w3.org/2000/svg","line");

    x1=Math.round(x1)+0.5;
    y1=Math.round(y1)+0.5;
    x2=Math.round(x2)+0.5;
    y2=Math.round(y2)+0.5;

    line.setAttribute("x1",x1);
    line.setAttribute("y1",y1);
    line.setAttribute("x2",x2);
    line.setAttribute("y2",y2);

    line.setAttribute("stroke","#555");
    line.setAttribute("stroke-width","1");
    line.setAttribute("stroke-linecap","round");
    line.setAttribute("stroke-dasharray","0 4");
    console.log("hello");
    svg.appendChild(line);
  }

  function dottedH(x,y,w){ dottedLine(x,y,x+w,y); }
  function dottedV(x,y,h){ dottedLine(x,y,x,y+h); }

  