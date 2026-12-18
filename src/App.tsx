import { useEffect, useState } from "react";
import { BookOpen, PersonStanding, RefreshCw, Wind } from "lucide-react";
import {
  CAST_LIST,
  getLineupLayout,
  type CastGroupId,
  type CharacterId,
  type EmotionMode,
  type GestureMode,
} from "./cast/steinsGateCast";
import { CastNotesDrawer } from "./components/CastNotesDrawer";
import { CastViewport, type ViewFocus } from "./components/CastViewport";
import { ControlDock } from "./components/ControlDock";
import { PosePopover } from "./components/PosePopover";
import {
  DEFAULT_HUMAN_RIG,
  POSTURE_LIST,
  isDefaultHumanRig,
  type HumanRigControl,
} from "./kit/humanPoser";
import type { LightingPresetId } from "./scene/lightingPresets";

export default function App() {
  const [castGroup, setCastGroup] = useState<CastGroupId>("all");
  const [focus, setFocus] = useState<ViewFocus>("lineup");
  const [gesture, setGesture] = useState<GestureMode>("signature");
  const [emotion, setEmotion] = useState<EmotionMode>("default");
  const [lighting, setLighting] = useState<LightingPresetId>("afternoon");
  const [turnDeg, setTurnDeg] = useState<number>(0);
  const [turntable, setTurntable] = useState<boolean>(false);
  const [breeze, setBreeze] = useState<boolean>(false);
  const [showSkeleton, setShowSkeleton] = useState<boolean>(false);
  const [showHeightGrid, setShowHeightGrid] = useState<boolean>(true);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [poseOpen, setPoseOpen] = useState<boolean>(false);
  const [humanRig, setHumanRig] = useState<HumanRigControl>(DEFAULT_HUMAN_RIG);

  const isNight = lighting === "night";
  const activePostureLabel =
    POSTURE_LIST.find((p) => p.id === humanRig.posture)?.label ?? "Stand";
  const hasCustomPose = !isDefaultHumanRig(humanRig);

  const handleCastGroupChange = (next: CastGroupId) => {
    setCastGroup(next);
    setFocus("lineup");
  };

  const handleSelectCharacter = (id: CharacterId) => {
    const visible = getLineupLayout(castGroup).some((s) => s.member.id === id);
    if (!visible) {
      setCastGroup("all");
      setFocus(id);
      return;
    }
    setFocus((prev) => (prev === id ? "lineup" : id));
  };

  // Keyboard shortcuts (0 = Lineup, 1-9 = Cast, P = Pose & Head, S = Rig, H = Hide Controls, T = Turntable, B = Breeze)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const k = e.key.toLowerCase();
      if (k === "0") {
        setFocus("lineup");
      } else if (k >= "1" && k <= "9") {
        const idx = Number(k) - 1;
        const ordered = getLineupLayout("all");
        if (ordered[idx]) {
          setCastGroup("all");
          setFocus(ordered[idx].member.id);
        }
      } else if (k === "p") setPoseOpen((v) => !v);
      else if (k === "s") setShowSkeleton((v) => !v);
      else if (k === "h") setDockCollapsed((v) => !v);
      else if (k === "t") setTurntable((v) => !v);
      else if (k === "b") setBreeze((v) => !v);
      else if (k === "escape") {
        setNotesOpen(false);
        setPoseOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const focusRing = isNight
    ? "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5EFE6]"
    : "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#321D26]";

  const topBtnIdle = isNight
    ? `border-[#3A4868] bg-[#1F273B] text-[#F2EFEA] hover:bg-[#2A354E] ${focusRing}`
    : `border-[#DDD4C5] bg-[#FAF8F4] text-[#321D26] hover:bg-[#EFEAE0] ${focusRing}`;
  const topBtnActive = isNight
    ? `border-[#F5EFE6] bg-[#F5EFE6] text-[#221922] ${focusRing}`
    : `border-[#321D26] bg-[#321D26] text-[#FAF8F4] ${focusRing}`;

  const headerCardCls = isNight
    ? "border-[#3A4868] bg-[#1F273B]/95 text-[#F4F1EA]"
    : "border-[#DDD4C5] bg-[#FAF8F4]/95 text-[#321D26]";

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#F1ECE3]">
      {/* Full-bleed 3D Character Cast Stage */}
      <CastViewport
        castGroup={castGroup}
        focus={focus}
        gesture={gesture}
        emotion={emotion}
        humanRig={humanRig}
        lighting={lighting}
        turnDeg={turnDeg}
        turntable={turntable}
        breeze={breeze}
        showSkeleton={showSkeleton}
        showHeightGrid={showHeightGrid}
        onSelectCharacter={handleSelectCharacter}
      />

      {/* Minimal Top-Left Editorial Title */}
      <header className="pointer-events-none fixed left-5 top-4 z-10">
        <div className={`rounded-xl border px-3.5 py-2 transition-colors ${headerCardCls}`}>
          <h1 className="text-base font-extrabold tracking-tight whitespace-nowrap sm:text-lg">
            Future Gadget Lab
          </h1>
          <p
            className={`text-xs font-medium whitespace-nowrap ${
              isNight ? "text-[#B8C6E3]" : "text-[#6D5A62]"
            }`}
          >
            Steins;Gate Cast ({CAST_LIST.length}) · Worldline 1.048596
          </p>
        </div>
      </header>

      {/* Top-Right Studio Physics, Pose & Reference Cluster */}
      <div className="fixed right-5 top-4 z-10 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setPoseOpen((v) => !v)}
          data-testid="toggle-pose-panel"
          aria-pressed={poseOpen}
          title="Head articulation & full-body human poses (P)"
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
            poseOpen || hasCustomPose ? topBtnActive : topBtnIdle
          }`}
        >
          <PersonStanding className="h-3.5 w-3.5" />
          <span>{humanRig.posture !== "stand" ? `Pose · ${activePostureLabel}` : "Pose & Head"}</span>
        </button>

        <button
          type="button"
          onClick={() => setBreeze((v) => !v)}
          data-testid="toggle-breeze"
          aria-pressed={breeze}
          title="Toggle cloth & hair breeze physics (B)"
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
            breeze ? topBtnActive : topBtnIdle
          }`}
        >
          <Wind className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Breeze</span>
        </button>

        <button
          type="button"
          onClick={() => setTurntable((v) => !v)}
          data-testid="toggle-turntable"
          aria-pressed={turntable}
          title="Toggle 360° turntable spin (T)"
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
            turntable ? topBtnActive : topBtnIdle
          }`}
        >
          <RefreshCw className={`h-3.5 w-3.5 ${turntable ? "animate-spin" : ""}`} />
          <span className="hidden sm:inline">Turntable</span>
        </button>

        <button
          type="button"
          onClick={() => setNotesOpen(true)}
          data-testid="open-notes"
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${topBtnIdle}`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Cast Notes</span>
        </button>
      </div>

      {/* Collapsible Pose & Head Studio Popover */}
      <PosePopover
        open={poseOpen}
        onClose={() => setPoseOpen(false)}
        rig={humanRig}
        onChange={setHumanRig}
        lighting={lighting}
      />

      {/* Single Collapsible Bottom Studio Control Dock */}
      <ControlDock
        castGroup={castGroup}
        onCastGroupChange={handleCastGroupChange}
        focus={focus}
        onFocusChange={setFocus}
        gesture={gesture}
        onGestureChange={setGesture}
        emotion={emotion}
        onEmotionChange={setEmotion}
        lighting={lighting}
        onLightingChange={setLighting}
        turnDeg={turnDeg}
        onTurnDegChange={setTurnDeg}
        showSkeleton={showSkeleton}
        onToggleSkeleton={() => setShowSkeleton((v) => !v)}
        showHeightGrid={showHeightGrid}
        onToggleHeightGrid={() => setShowHeightGrid((v) => !v)}
        collapsed={dockCollapsed}
        onToggleCollapsed={() => setDockCollapsed((v) => !v)}
      />

      {/* Dismissible PDF Cast Comparison & Style Reference Drawer */}
      <CastNotesDrawer
        open={notesOpen}
        onClose={() => setNotesOpen(false)}
        onSelectCharacter={handleSelectCharacter}
      />
    </main>
  );
}
