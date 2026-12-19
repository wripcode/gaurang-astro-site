/**
 * Module system. A module is one file in src/scripts/modules/ named `kebab-name.ts`
 * with a default export `(el) => void | cleanup`. Use it with `data-module="kebab-name"`.
 * Several names can be space separated. Files are picked up automatically.
 */
export type Cleanup = () => void;
export type ModuleFn = (el: HTMLElement) => void | Cleanup | Promise<void | Cleanup>;
export type Mounted = { destroy: () => void };

const loaders = import.meta.glob<{ default: ModuleFn }>("../modules/*.ts");
const registry = new Map(
  Object.entries(loaders).map(
    ([path, load]) => [path.split("/").pop()!.replace(/\.ts$/, ""), load] as const,
  ),
);

export function mount(
  root: ParentNode,
  filter: (el: HTMLElement) => boolean = () => true,
): Mounted {
  const cleanups: Cleanup[] = [];
  let destroyed = false;

  const els = Array.from(root.querySelectorAll<HTMLElement>("[data-module]")).filter(filter);

  for (const el of els) {
    for (const name of (el.dataset.module ?? "").split(/\s+/).filter(Boolean)) {
      const load = registry.get(name);
      if (!load) {
        console.warn(`[modules] Unknown module "${name}"`);
        continue;
      }
      load()
        .then((m) => (destroyed ? undefined : m.default(el)))
        .then((cleanup) => {
          if (typeof cleanup !== "function") return;
          if (destroyed) cleanup(); // destroyed while loading: clean up at once
          else cleanups.push(cleanup);
        })
        .catch((err) => console.error(`[modules] "${name}" failed`, err));
    }
  }

  return {
    destroy() {
      destroyed = true;
      cleanups.splice(0).forEach((fn) => fn());
    },
  };
}
