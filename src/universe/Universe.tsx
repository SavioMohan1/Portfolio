import { useEffect, useRef } from "react";

export default function Universe() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    let cleanup: (() => void) | undefined;
    let disposed = false;
    function stop() {
      cleanup?.();
      cleanup = undefined;
      canvas.classList.remove("ready");
    }
    function begin() {
      import("./scene")
        .then(({ run }) => {
          if (!disposed) cleanup = run(canvas);
        })
        .catch(stop);
    }
    function lost(event: Event) {
      event.preventDefault();
      stop();
    }
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", begin);
    // Let the opening copy paint before allocating WebGL resources.
    const pending = window.setTimeout(begin, 350);
    return () => {
      clearTimeout(pending);
      disposed = true;
      stop();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", begin);
    };
  }, []);
  return (
    <div className="universe" aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
