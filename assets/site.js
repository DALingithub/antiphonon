(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      nav.classList.toggle("is-open", open);
    });
  }

  const canvas = document.querySelector(".patch-canvas");
  if (!canvas) return;
  const wires = [...canvas.querySelectorAll(".patch-wire")];
  const objects = [...canvas.querySelectorAll(".patch-object")];

  const drawWires = () => {
    const bounds = canvas.getBoundingClientRect();
    wires.forEach(wire => {
      const [fromName, toName] = wire.dataset.wire.split("-");
      const from = canvas.querySelector('[data-port="' + fromName + '-out"]') ||
        canvas.querySelector('[data-port="' + fromName + '"]');
      const to = canvas.querySelector('[data-port="' + toName + '"]');
      if (!from || !to) return;
      const a = from.getBoundingClientRect();
      const b = to.getBoundingClientRect();
      const x1 = a.left + a.width / 2 - bounds.left;
      const y1 = a.top + a.height / 2 - bounds.top;
      const x2 = b.left + b.width / 2 - bounds.left;
      const y2 = b.top + b.height / 2 - bounds.top;
      const curve = Math.max(42, Math.abs(x2 - x1) * .42);
      wire.setAttribute("d", "M " + x1 + " " + y1 + " C " + (x1 + curve) + " " + y1 + ", " + (x2 - curve) + " " + y2 + ", " + x2 + " " + y2);
    });
  };

  const connections = [
    ["ailin", "duo", "ailin-duo"],
    ["kathy", "duo", "kathy-duo"],
    ["duo", "works", "duo-works"],
    ["duo", "info", "duo-info"]
  ];

  const activate = name => {
    wires.forEach(wire => {
      const nodes = wire.dataset.nodes.split(",");
      wire.classList.toggle("is-active", nodes.includes(name));
    });
    objects.forEach(object => object.classList.toggle("is-selected", object.dataset.object === name));
  };
  const deactivate = () => {
    wires.forEach(wire => wire.classList.remove("is-active"));
    objects.forEach(object => object.classList.remove("is-selected"));
  };

  objects.forEach(object => {
    const name = object.dataset.object;
    object.addEventListener("mouseenter", () => activate(name));
    object.addEventListener("mouseleave", deactivate);
    object.addEventListener("focus", () => activate(name));
    object.addEventListener("blur", deactivate);

    let drag = null;
    let suppressClick = false;
    object.addEventListener("pointerdown", event => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag = { x: event.clientX, y: event.clientY, left: object.offsetLeft, top: object.offsetTop, moved: false };
      object.setPointerCapture(event.pointerId);
    });
    object.addEventListener("pointermove", event => {
      if (!drag) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
      if (!drag.moved) return;
      const maxLeft = canvas.clientWidth - object.offsetWidth;
      const maxTop = canvas.clientHeight - object.offsetHeight;
      object.style.left = Math.max(0, Math.min(maxLeft, drag.left + dx)) + "px";
      object.style.top = Math.max(0, Math.min(maxTop, drag.top + dy)) + "px";
      drawWires();
    });
    const finishDrag = () => {
      if (!drag) return;
      if (drag.moved) {
        suppressClick = true;
        window.setTimeout(() => { suppressClick = false; }, 120);
      }
      drag = null;
    };
    object.addEventListener("pointerup", finishDrag);
    object.addEventListener("pointercancel", finishDrag);
    object.addEventListener("click", event => {
      if (suppressClick) {
        event.preventDefault();
        return;
      }
    });
  });

  drawWires();
  if ("ResizeObserver" in window) new ResizeObserver(drawWires).observe(canvas);
  window.addEventListener("resize", drawWires);
})();