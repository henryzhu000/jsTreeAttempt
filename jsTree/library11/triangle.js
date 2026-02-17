
  /* ===== triangles ===== */
  function triangle(x,y,dir,size=8){
    const poly = document.createElementNS("http://www.w3.org/2000/svg","polygon");

    let pts;

    if(dir==="right"){   // ▶ closed
      pts = [
        [x, y-size/2],
        [x, y+size/2],
        [x+size, y]
      ];
    }
    else if(dir==="down"){ // ▼ open
      pts = [
        [x-size/2, y],
        [x+size/2, y],
        [x, y+size]
      ];
    }

    poly.setAttribute(
      "points",
      pts.map(p=>p.join(",")).join(" ")
    );
    poly.setAttribute("fill","#555");

    svg.appendChild(poly);
  }
