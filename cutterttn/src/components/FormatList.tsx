import type { ReactNode } from "react";
import FormatCard from "./FormatCard";

export type Format = {
  format_id: string;
  resolution?: string;
  vcodec?: string;
  acodec?: string;
  abr?: number | string;
  filesize?: number;
  ext?: string;
};


type ModuleGroup = "video" | "audio";

type FormatCardProps = {
  format: Format;
  group: ModuleGroup;
  onSelectFormat: (formatId: string) => void;
  onPopup: (open: boolean) => void;
};

type FormatListProps = {
  title: string;
  icon?: ReactNode;
  formats: Format[];
  onSelectFormat: (formatId: string) => void;
  onPopup: (open: boolean) => void;
  group: ModuleGroup; // "video" | "audio"
};

export const FormatList = ({
  title,
  icon,
  formats,
  onSelectFormat,
  onPopup,
  group,
}: FormatListProps) => (
  <div className="bg-white p-6 rounded-2xl shadow-lg">
    <h3 className="font-bold text-xl mb-4 text-slate-800 flex items-center gap-3">
      {icon}
      <span>{title}</span>
    </h3>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {formats.map((f: Format) => (
        <FormatCard
          key={f.format_id}
          format={f}
          onSelectFormat={onSelectFormat}
          onPopup={onPopup}
          group={group}
        />
      ))}
    </div>
  </div>
);
