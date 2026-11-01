import { HomeGymDock } from '../home-gym/HomeGymDock.tsx';
import { Icon } from '../components/SelectionBar/icons.tsx';
import { WorkspacePopover } from '../home-gym/WorkspacePopover.tsx';
import { HomeSetupPicker } from '../home-gym/HomeSetupPicker.tsx';
import { dockTargets, selectedDockTarget } from '../home-gym/dock-model.ts';
import { panelPrefs, togglePanel, usePanelPrefs } from '../components/MobileShell/shell-state.ts';
import { HomeGymPanel } from '../home-gym/HomeGymPanel.tsx';
import { HistoryTimeline } from '../components/HistoryTimeline.tsx';
import { CommandPalette } from '../components/CommandPalette/CommandPalette.tsx';
import { builderShortcutHandlers, type EditorApi } from '../components/CommandPalette/commands.ts';
import { ShortcutsOverlay } from '../components/ShortcutsOverlay/ShortcutsOverlay.tsx';
import { Outliner } from '../components/Outliner/Outliner.tsx';
import { WarningsList, WarningsButton } from '../components/Warnings/Warnings.tsx';
import { requestExport } from '../components/ExportMenu.tsx';
import { ariaKeys, dispatchShortcut, shortcutLabel } from '../state/shortcuts.ts';
import { openPanel, toggleOutliner, useOutlinerOpen } from '../state/editor-ui.ts';
import { SystemPlacementOptions } from '../components/CableSmithControls.tsx';
import { floorPart } from '../../rack-generator/floor-registry.ts';
import { VendorCredit } from '../components/VendorControls.tsx';
import { ExportMenu } from '../components/ExportMenu.tsx';
import { RackPresets } from '../components/RackPresets.tsx';
import { structureSlots } from '../../rack-generator/topology.ts';
import { ConfigManager } from "../components/ConfigManager.tsx";
import { PartGallery, GalleryLauncher, CompactCatalog, BrowseCategories, openGallery } from "../components/PartGallery/index.ts";
import { OverflowMenu, PanelToggles } from "../components/MobileShell/index.ts";
import { placementCopy } from "../state/placement-copy.ts";
import {
  memo,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
  type ReactNode,
} from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { getBuilderStore, type BuilderSnapshot, type BuilderStore, type CatalogPart } from "../state/builder-store.ts";
import { shallowEqual, useStoreSelector } from "../state/use-store.ts";
import { useOpenGym } from "../gyms/useOpenGym.ts";
import { createBuilderScene, type BuilderScene } from "../scenes/builder-scene.ts";
import { InspectorPanel } from "../components/Inspector/InspectorPanel.tsx";
import { SelectionBar } from "../components/SelectionBar/SelectionBar.tsx";
import { Toaster } from "../components/Toast/Toaster.tsx";
import { BuildProgress } from "../components/BuildProgress/BuildProgress.tsx";
import { clearHistoryWithUndo, resetRackWithUndo } from "../components/Toast/undo-actions.ts";
import {
  getPartPlacementInfo,
  getAvailableStructure,
  restoreInstance,
  STRUCTURE_SLOTS,
} from "../../rack-generator/assembly.ts";
import type {
  PlacementField,
} from "../../rack-generator/types.ts";
import "../../rack-generator/builder.css";
import "../components/history-timeline.css";
import "../components/MobileShell/mobile-shell.css";
import "../home-gym/home-gym.css";
import "../home-gym/home-dock.css";
const cleanName = (name: string) => name.replace(/^BOS STRENGTH\s*/, "");
/** Display and search names per definitions list (computed once per worker load, shared by every component). */
const namesCache = new WeakMap<readonly CatalogPart[], { name: (part: string) => string; lower: (part: string) => string; defaults: (part: string) => CatalogPart["defaults"] | undefined }>();
function partNames(definitions: readonly CatalogPart[]) {
  let names = namesCache.get(definitions);
  if (!names) {
    const byId = new Map(definitions.map(d => [d.id as string, d]));
    const display = new Map<string, string>(), lower = new Map<string, string>();
    const name = (part: string) => { let n = display.get(part); if (n === undefined) { n = (byId.has(part) ? cleanName(byId.get(part)!.name) : "") || part; display.set(part, n); } return n; };
    names = {
      name,
      lower: part => { let n = lower.get(part); if (n === undefined) { n = name(part).toLowerCase(); lower.set(part, n); } return n; },
      defaults: part => byId.get(part)?.defaults,
    };
    namesCache.set(definitions, names);
  }
  return names;
}
const usePartNames = (store: BuilderStore) => partNames(useStoreSelector(store, s => s.definitions));
function download(blob: Blob, filename: string) {
  const a = document.createElement("a"),
    url = URL.createObjectURL(blob);
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
// Each region below subscribes to the store slices it shows, so a drag or pointer move that only moves a part does not
// re-render the catalog, toolbar or timeline. Keep new store reads inside the smallest component that needs them.
function HistoryButtons({ store }: { store: BuilderStore }) {
  const { canUndo, canRedo } = useStoreSelector(store, s => ({ canUndo: s.canUndo, canRedo: s.canRedo }), shallowEqual);
  return (
    <div className="history-actions">
      <button
        id="undo"
        aria-label="Undo"
        disabled={!canUndo}
        onClick={() => store.history("undo")}
      >
        <Icon name="rotateLeft" /><span>Undo</span>
      </button>
      <button
        id="redo"
        aria-label="Redo"
        disabled={!canRedo}
        onClick={() => store.history("redo")}
      >
        <Icon name="rotateRight" /><span>Redo</span>
      </button>
    </div>
  );
}
function ExportControl({ store, controller }: { store: BuilderStore; controller: RefObject<ReturnType<typeof createBuilderScene> | null> }) {
  const { loading, empty } = useStoreSelector(store, s => ({ loading: s.loading, empty: !s.resolved.length }), shallowEqual);
  return <ExportMenu store={store} loading={loading} empty={empty}
    exportGLB={() => {
      if (!controller.current) return Promise.reject(new Error('Rack scene is not ready.'));
      return controller.current.exportGLB();
    }} />;
}
function HomeWorkspaceMenu({ store, onManage }: { store: BuilderStore; onManage: () => void }) {
  const { doc, hidden } = useStoreSelector(store, s => ({ doc: s.doc, hidden: s.hidden }), shallowEqual);
  return <WorkspacePopover className="home-main-menu" label="Home gym menu" trigger="Home gym">{close => <>
    <button type="button" className="workspace-menu-action" onClick={() => { close(); onManage(); }}>My gym & inventory</button>
    {dockTargets(doc).filter(target => !hidden.includes(target.id)).map(target => <button type="button" className="workspace-menu-action" key={target.id} onClick={() => { close(); store.select(target.id); panelPrefs.set({ ...panelPrefs.get(), left: false, right: false }); }}>Adjust {target.marker.toLowerCase()}</button>)}
    <div className="workspace-menu-divider" />
    <button id="open-palette" type="button" className="workspace-menu-action" aria-haspopup="dialog" aria-keyshortcuts={ariaKeys('command-palette')}
      onClick={() => { close(); openPanel('palette'); }}>Search actions and parts<kbd>{shortcutLabel('command-palette')}</kbd></button>
    <HistoryButtons store={store} />
    <button type="button" className="workspace-menu-action" onClick={() => { close(); openPanel('shortcuts'); }}>Keyboard shortcuts</button>
  </>}</WorkspacePopover>;
}
function PairControl({ store }: { store: BuilderStore }) {
  // Unpairable parts show unchecked, not a disabled "pair on".
  const { paired, unpairable } = useStoreSelector(store, s => ({
    paired: s.paired,
    unpairable: !!s.placing && !getPartPlacementInfo(s.placing.part, s.doc)?.paired && !(floorPart(s.placing.part)?.pair && !s.placing.movingId),
  }), shallowEqual);
  return (
    <label className="pair-control">
      <input
        id="paired"
        type="checkbox"
        checked={paired && !unpairable}
        disabled={unpairable}
        onChange={(e) => store.patch({ paired: e.target.checked })}
      />
      <span>
        Add matching pair
      </span>
    </label>
  );
}
/** The compact parts sidebar (#183): the gallery launcher, pairing, favourites and recent parts, rack starters and
 * category shortcuts. The full catalog lives in the parts gallery (components/PartGallery). */
const CatalogPanel = memo(function CatalogPanel({ store, children }: { store: BuilderStore; children?: ReactNode }) {
  return (
    <aside className="catalog-panel" data-sheet-panel="parts">
      <button className="home-panel-close" aria-label="Close My gym" onClick={() => togglePanel('left')}>Close</button>
      <details className="home-editor-tools"><summary>Editor & backups</summary>{children}</details>
      <HomeGymPanel store={store} />
      <details><summary>Upstream parts editor</summary>
      <GalleryLauncher /><PairControl store={store} />
      <div id="catalog"><SystemPlacementOptions store={store} /><CompactCatalog store={store} /><RackPresets store={store} /><BrowseCategories /></div>
      <Link to="/gyms">Upstream example layouts ↗</Link>
      </details>
      <div className="catalog-footer">
        <Link to="/library">Browse parts library ↗</Link>
        <Link to="/parts/$partId" params={{ partId: "upright" }}>Part detail viewer ↗</Link>
      </div>
    </aside>
  );
});
function RoomButton({ store }: { store: BuilderStore }) {
  const open = useStoreSelector(store, s => s.roomInspector);
  return <button id="room-button" aria-pressed={open} title="Walls, floor, turf and ceiling" onClick={() => open ? store.select(null) : store.openRoom()}>Room</button>;
}
function SelectToolButton({ store }: { store: BuilderStore }) {
  const selectionTool = useStoreSelector(store, s => s.selectionTool);
  return <button aria-pressed={selectionTool} onClick={() => store.patch({ selectionTool: !selectionTool })}>Select</button>;
}
const VIEW_LABEL = { iso: "3D", front: "Front", side: "Side", top: "Top" } as const;
type BuilderView = keyof typeof VIEW_LABEL;
/** Studio: the parts panel and inspector float over a full-bleed canvas. Tell the scene how much of each side they
 * cover, so the model centres (and Fit view frames) above the dock and between any open panels. */
function useFloatingPanelInsets(shell: RefObject<HTMLDivElement | null>, viewport: RefObject<HTMLDivElement | null>, scene: BuilderScene | null) {
  useLayoutEffect(() => {
    const root = shell.current, canvas = viewport.current;
    if (!scene || !root || !canvas) return;
    const measure = () => {
      const area = canvas.getBoundingClientRect();
      const cover = (selector: string, side: 'left' | 'right') => {
        const panel = root.querySelector<HTMLElement>(selector)?.getBoundingClientRect();
        if (!panel?.width) return 0;
        return Math.max(0, side === 'left' ? panel.right - area.left : area.right - panel.left);
      };
      const dock = root.querySelector('.home-dock')?.getBoundingClientRect();
      const toolbar = root.querySelector('.toolbar')?.getBoundingClientRect();
      const narrow = area.width <= 700;
      const dockVisible = !!dock?.width;
      scene.setViewInsets({
        top: toolbar ? toolbar.bottom - area.top + 16 : 80,
        bottom: narrow && dockVisible ? area.bottom - dock!.top + 16 : 16,
        left: cover('.catalog-panel', 'left'),
        right: Math.max(cover('.inspector-panel', 'right'), !narrow && dockVisible ? area.right - dock!.left + 16 : 0),
      });
    };
    measure();
    const resize = new ResizeObserver(measure), toggles = new MutationObserver(measure);
    resize.observe(root); resize.observe(canvas);
    const dock = root.querySelector('.home-dock'); if (dock) resize.observe(dock);
    toggles.observe(root, { attributes: true, attributeFilter: ['data-hide-left', 'data-hide-right'] });
    return () => { resize.disconnect(); toggles.disconnect(); };
  }, [shell, viewport, scene]);
}
function ContextualInspector({ store }: { store: BuilderStore }) {
  useEffect(() => {
    let previous = store.getSnapshot();
    const followSelection = () => {
      const state = store.getSnapshot(), prefs = panelPrefs.get();
      panelPrefs.set({ ...prefs, left: state.selected ? false : prefs.left, right: state.roomInspector || !!state.selected && !selectedDockTarget(state) });
    };
    followSelection();
    // Follow selection synchronously so an explicit "Rack settings" action can open the unselected inspector.
    return store.subscribe(() => {
      const next = store.getSnapshot();
      const changed = next.selected !== previous.selected || next.roomInspector !== previous.roomInspector;
      previous = next;
      if (changed) followSelection();
    });
  }, [store]);
  return null;
}
function ContextualSelectionBar({ store, scene }: { store: BuilderStore; scene: BuilderScene | null }) {
  const compact = useStoreSelector(store, state => !!selectedDockTarget(state));
  return compact ? null : <SelectionBar store={store} scene={scene} />;
}
function HomeNavigation({ scene, view, fit }: { scene: BuilderScene | null; view: BuilderView; fit: (mode?: BuilderView) => void }) {
  return <WorkspacePopover className="home-view-menu" label="Camera controls" trigger={VIEW_LABEL[view]}>{close => <>
    <h2>View</h2>
    <div className="home-view-options" role="group" aria-label="Camera view">{Object.entries(VIEW_LABEL).map(([key, label]) =>
      <button type="button" key={key} aria-pressed={view === key} onClick={() => { fit(key as BuilderView); close(); }}>{label}</button>)}</div>
    <button type="button" className="workspace-menu-action" onClick={() => { fit(); close(); }}><Icon name="focus" />Fit equipment in view</button>
    <div className="home-zoom-actions"><button type="button" onClick={() => scene?.zoom(1 / 1.2)}>Zoom out</button><button type="button" onClick={() => scene?.zoom(1.2)}>Zoom in</button></div>
    <details className="home-navigation-help"><summary>Navigation help</summary><p>Drag empty space to orbit. Right-drag to pan. Scroll to zoom. Select equipment to adjust it.</p></details>
  </>}</WorkspacePopover>;
}
/** `(pointer: coarse)`: the primary input is a finger (placement hints use touch wording, #215). */
const COARSE = "(pointer: coarse)";
function subscribeCoarse(notify: () => void) {
  if (typeof matchMedia !== "function") return () => {};
  const list = matchMedia(COARSE);
  list.addEventListener("change", notify);
  return () => list.removeEventListener("change", notify);
}
const useCoarsePointer = () => useSyncExternalStore(subscribeCoarse, () => typeof matchMedia === "function" && matchMedia(COARSE).matches, () => false);
function PlacementHint({ store }: { store: BuilderStore }) {
  const nameOf = usePartNames(store).name, coarse = useCoarsePointer();
  const hint = useStoreSelector(store, s => (s.placing || s.structureChoice || s.systemChoice) ? {
    placingPart: s.placing?.part ?? null, structureChoice: s.structureChoice, placementText: s.placementText,
    hasProposal: !!s.proposal, rotationOnly: !!s.placing?.rotationOnly, addMode: !!s.structureChoice && s.structureMode === "add",
    movePair: !!s.placing?.movingId && !!getPartPlacementInfo(s.placing.part, s.doc)?.paired, paired: s.paired,
  } : null, shallowEqual);
  if (!hint) return null;
  return (
    <div className="placement-hint" id="placement-hint">
      <span id="placement-text">
        {hint.placementText ? placementCopy(hint.placementText, coarse) :
          `Place ${nameOf(hint.placingPart ?? hint.structureChoice!)}`}
      </span>
      {!hint.addMode && <button id="accept-placement" disabled={!hint.hasProposal} onClick={store.acceptProposal}>{hint.rotationOnly ? "Apply rotation" : "Place"}</button>}
      {hint.movePair && <label><input type="checkbox" checked={hint.paired} onChange={e => store.patch({ paired: e.target.checked })} /> Move pair together</label>}
      <button id="cancel-placement" onClick={store.cancelPlacement}>
        Cancel{!coarse && <> <kbd>ESC</kbd></>}
      </button>
    </div>
  );
}
/** Timeline changes only on commits and navigation; entries are compared by content since snapshots are rebuilt. */
function sameTimeline(a: BuilderSnapshot["timeline"], b: BuilderSnapshot["timeline"]) {
  return a === b || a.position === b.position && a.latest === b.latest && a.applied === b.applied && a.viewing === b.viewing &&
    a.entries.length === b.entries.length && a.entries.every((e, i) => { const f = b.entries[i]; return e === f || e.id === f.id && e.label === f.label && e.category === f.category; });
}
function TimelineBar({ store, controller }: { store: BuilderStore; controller: RefObject<ReturnType<typeof createBuilderScene> | null> }) {
  const [building, setBuilding] = useState(false);
  const timeline = useStoreSelector(store, s => s.timeline, sameTimeline);
  const { loading, busy } = useStoreSelector(store, s => ({ loading: s.loading, busy: !!s.placing || !!s.structureChoice || !!s.systemChoice }), shallowEqual);
  return <HistoryTimeline timeline={timeline} loading={loading}
    seek={store.seekHistory} restore={() => store.restoreHistory()} clear={() => void clearHistoryWithUndo(store)}
    build={{ playing: building, disabled: loading || busy,
      toggle: () => building ? controller.current?.stopBuild() : setBuilding(!!controller.current?.playBuild(() => setBuilding(false))) }} />;
}
function StatusBar({ store }: { store: BuilderStore }) {
  const { status, error } = useStoreSelector(store, s => ({ status: s.status, error: s.error }), shallowEqual);
  return (
    <footer className="status-bar" data-error={error || undefined}>
      <span
        id="status"
        role="status"
        className={error ? "error" : ""}
      >
        {status}
      </span>
    </footer>
  );
}
export default function BuilderPage() {
  const [store] = useState(getBuilderStore);
  const panels = usePanelPrefs();
  const shell = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null),
    controller = useRef<ReturnType<typeof createBuilderScene> | null>(null),
    importFile = useRef<HTMLInputElement>(null);
  const [scene, setScene] = useState<BuilderScene | null>(null);
  useOpenGym(store, () => controller.current?.refitOnNextBuild());
  useFloatingPanelInsets(shell, viewport, scene);
  const outliner = useOutlinerOpen(),
    [view, setView] = useState<BuilderView>("iso");
  const navigate = useNavigate(), navigateRef = useRef(navigate);
  navigateRef.current = navigate;
  // Page-level actions the command palette, shortcuts, outliner and warnings share (#206). Stable for the page's life.
  const [api] = useState<EditorApi>(() => ({
    store,
    scene: () => controller.current,
    view: mode => { setView(mode); controller.current?.fit(mode); },
    saveJSON: () => download(new Blob([store.exportHomeGymJSON()], { type: "application/json" }), "home-gym.json"),
    loadJSON: () => importFile.current?.click(),
    openGyms: () => { void navigateRef.current({ to: "/gyms" }); },
    exportFile: format => requestExport(format),
    // Undo toast (#205) instead of a confirm: the reset is one history step.
    resetRack: () => { resetRackWithUndo(store, () => controller.current?.refitOnNextBuild()); },
  }));
  useEffect(() => {
    const scene = createBuilderScene(viewport.current!, store, { equipmentFocus: true, highlightTargets: doc => dockTargets(doc).map(target => target.id) });
    controller.current = scene;
    setScene(scene);
    // Every builder shortcut, from the one registry (src/state/shortcuts.ts); the "?" overlay lists the same entries.
    const handlers = builderShortcutHandlers(api);
    const keyboard = (e: KeyboardEvent) => { dispatchShortcut(e, handlers); };
    document.addEventListener("keydown", keyboard);
    return () => {
      document.removeEventListener("keydown", keyboard);
      scene.dispose();
      controller.current = null;
      setScene(null);
    };
  }, [store, api]);
  const fit = (mode = view) => {
    setView(mode);
    controller.current?.fit(mode);
  };
  const openMyGym = () => {
    store.select(null);
    panelPrefs.set({ ...panelPrefs.get(), left: true, right: false });
  };
  return (
    <div className="builder-page home-gym-ui" data-layout="desktop">
      <div className="builder-shell" ref={shell}>
        <header className="toolbar">
          <HomeWorkspaceMenu store={store} onManage={openMyGym} />
          <HomeSetupPicker store={store} onManage={openMyGym} />
          <HomeNavigation scene={scene} view={view} fit={fit} />
        </header>
        <main className="stage">
          <div id="viewport" ref={viewport} />
          <HomeGymDock store={store} hidden={panels.right} onAdvanced={() => panelPrefs.set({ ...panelPrefs.get(), right: true, left: false })} />
          <PanelToggles shell={shell} />
          <ContextualInspector store={store} />
          <PlacementHint store={store} />
          {/* Floating overlay slot (#203): overlays over the canvas (e.g. the selection action bar) mount here. The slot
           * ignores pointer events and its children receive them; on phones it ends above the sheet. */}
          <div className="stage-overlay" data-slot="stage-overlay">
            <ContextualSelectionBar store={store} scene={scene} />
            <BuildProgress store={store} />
          </div>
          {outliner && <Outliner api={api} />}
        </main>

          <CatalogPanel store={store}>
          <div className="toolbar-actions">
            {/* Keep the existing editor actions available in My gym. */}
            <button type="button" className="toolbar-add primary" aria-haspopup="dialog" aria-label="Add parts" onClick={() => openGallery()}>
              {/* The narrowest phones show "+ Add" (#215). */}
              <span aria-hidden="true">+</span><span className="toolbar-add-label">Add<span className="toolbar-add-noun"> parts</span></span>
            </button>
            <OverflowMenu>
              {/* Studio: every secondary action lives in this one menu at every size. */}
              <Link className="menu-only" to="/library" data-menu-close>Parts library ↗</Link>
              <span className="menu-divider" role="separator" />
              <ConfigManager store={store} />
              {/* "JSON" is visually hidden on portrait-tablet toolbars (#215); the accessible names stay whole. */}
              <button id="load" data-menu-close onClick={() => importFile.current?.click()}>
                Load<span className="toolbar-word"> JSON</span>
              </button>
              <button
                id="save"
                data-menu-close
                onClick={api.saveJSON}
              >
                Save<span className="toolbar-word"> JSON</span>
              </button>
              <ExportControl store={store} controller={controller} />
              <span className="menu-divider" role="separator" />
              <button type="button" className="menu-only" data-menu-close onClick={() => store.openRoom()}>Room: walls, floor & ceiling</button>
            </OverflowMenu>
            <input
              hidden
              ref={importFile}
              id="import-file"
              type="file"
              accept=".json,application/json"
              onChange={async (e) => {
                const input = e.currentTarget,
                  file = input.files?.[0];
                if (!file) return;
                try {
                  await store.importHomeGymJSON(await file.text());
                } catch (error) {
                  store.status(
                    `Could not load design: ${error instanceof Error ? error.message : String(error)}`,
                    true,
                  );
                } finally {
                  input.value = "";
                }
              }}
            />
          </div>
            <div className="home-editor-buttons"><button onClick={() => { store.select(null); panelPrefs.set({ ...panelPrefs.get(), left: false, right: true }); }}>Rack settings</button><RoomButton store={store} /><SelectToolButton store={store} /><button onClick={toggleOutliner}>Outliner</button><button onClick={() => togglePanel('timeline')}>History timeline</button><WarningsButton api={api} /></div>
          </CatalogPanel>
          {/* Full inspector remains available for every supported equipment control. */}
          <aside className="inspector-panel" data-sheet-panel="inspector">
            <button className="home-panel-close" aria-label="Close equipment settings" onClick={() => panelPrefs.set({ ...panelPrefs.get(), right: false })}>Close</button>
            <InspectorPanel store={store} onResetRack={() => controller.current?.refitOnNextBuild()}>
              <WarningsList api={api} />
            </InspectorPanel>
          </aside>
          <div className="timeline-region" data-sheet-panel="timeline">
            <TimelineBar store={store} controller={controller} />
          </div>
          <StatusBar store={store} />

        <Toaster />
      </div>
      <PartGallery store={store} />
      <CommandPalette api={api} />
      <ShortcutsOverlay />
    </div>
  );
}
