// A page opened with ?embed=1 sits in somebody's iframe and shows the game alone. With ?keep=0 it also leaves this
// device's saved games alone, which is what the preview on the demo's own pages asks for.
(() => {
  const asked = new URLSearchParams(location.search);
  if (!asked.has("embed")) return;
  document.documentElement.dataset.embed = "";
  // The games take the focus for their keys. In an iframe that would pull the reader's own page to the frame, so they
  // wait until the frame has been touched.
  let touched = false;
  for (const type of ["pointerdown", "keydown"])
    addEventListener(
      type,
      () => {
        touched = true;
      },
      true,
    );
  const focus = HTMLElement.prototype.focus;
  HTMLElement.prototype.focus = function (options) {
    if (touched) focus.call(this, options);
  };
  if (asked.get("keep") !== "0") return;
  const kept = new Map();
  Object.defineProperty(window, "localStorage", {
    value: {
      getItem: (key) => kept.get(key) ?? null,
      setItem: (key, value) => kept.set(key, String(value)),
      removeItem: (key) => kept.delete(key),
      clear: () => kept.clear(),
    },
  });
})();
