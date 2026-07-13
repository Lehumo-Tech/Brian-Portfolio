"use client";

import { usePortfolio } from "@/lib/scroll-store";
import { projects } from "@/lib/portfolio-data";
import { palette } from "@/lib/scene-config";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, ExternalLink, Code2 } from "lucide-react";

const accentByZone: Record<string, string> = {
  arrc: palette.amber,
  legal: palette.cyan,
  scoi: palette.emerald,
  cge: palette.teal,
  engine: palette.emerald,
  "ai-political": palette.magenta,
};

/** FR2: clicking a 3D hotspot opens a DOM modal with full project details. */
export function HotspotModal() {
  const activeHotspot = usePortfolio((s) => s.activeHotspot);
  const setActiveHotspot = usePortfolio((s) => s.setActiveHotspot);
  const project = projects.find((p) => p.id === activeHotspot) || null;
  const accent = activeHotspot ? accentByZone[activeHotspot] ?? palette.cyan : palette.cyan;

  return (
    <Dialog open={!!project} onOpenChange={(o) => !o && setActiveHotspot(null)}>
      <DialogContent
        className="max-w-lg overflow-hidden border-white/10 bg-slate-950/90 text-slate-100 backdrop-blur-xl"
        style={{ boxShadow: `0 0 60px -10px ${accent}55` }}
      >
        <div className="absolute inset-x-0 top-0 h-1" style={{ background: accent }} />
        <DialogHeader>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color: accent }}>
              {project?.zone}
            </span>
          </div>
          <DialogTitle className="text-2xl font-semibold tracking-tight text-white">
            {project?.title}
          </DialogTitle>
          <DialogDescription className="text-base text-slate-300">
            {project?.tagline}
          </DialogDescription>
        </DialogHeader>

        {project && (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-slate-300/90">{project.description}</p>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Key highlights
              </h4>
              <ul className="space-y-1.5">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-sm text-slate-200/90">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent }} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <Badge key={s} variant="outline" className="border-white/15 bg-white/5 text-slate-200">
                    {s}
                  </Badge>
                ))}
              </div>
            </div>

            {project.metric && (
              <div
                className="rounded-lg border p-3"
                style={{ borderColor: `${accent}40`, background: `${accent}10` }}
              >
                <p className="text-2xl font-bold" style={{ color: accent }}>
                  {project.metric.value}
                </p>
                <p className="text-xs text-slate-400">{project.metric.label}</p>
              </div>
            )}

            {/* Live + Code links */}
            {(project.liveUrl || project.repoUrl) && (
              <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-semibold transition-colors"
                    style={{ background: accent, color: "#04060a" }}
                  >
                    <ExternalLink className="h-4 w-4" />
                    View live site
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5"
                  >
                    <Code2 className="h-4 w-4" />
                    View code
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
