import type { ReactNode } from "react";

import { ShaderFlow } from "../shaders/shader-flow";

export function PageBackdrop(): ReactNode {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-25 md:opacity-35 dark:opacity-20 dark:md:opacity-25">
        <ShaderFlow
          brightness={3}
          iterations={10}
          flowSpeed={[0, 0.1]}
          fadeRx={2.2}
          fadeRy={1.4}
        />
      </div>
    </div>
  );
}
