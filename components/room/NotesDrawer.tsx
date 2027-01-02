"use client";

import { Download, FileText, X } from "lucide-react";
import { ROOM_DATA } from "@/data/roomContent";

interface NotesDrawerProps {
  onClose: () => void;
}

export default function NotesDrawer({ onClose }: NotesDrawerProps) {
  return (
    <div className="rm-modal-backdrop" role="dialog" aria-modal="true" aria-label="Free Notes and Guides" onClick={onClose}>
      <div className="rm-notes-panel" onClick={(e) => e.stopPropagation()}>
        <div className="rm-panel-head">
          <div>
            <p className="rm-kicker">FREE RESOURCES · @TECHIE.ADDY</p>
            <h2 className="rm-serif-title">{ROOM_DATA.notes.length} Guides, Roadmaps & Tools</h2>
          </div>
          <button type="button" className="rm-close-pill" onClick={onClose} aria-label="Close free notes">
            Close <X size={15} />
          </button>
        </div>
        <div className="rm-notes-grid">
          {ROOM_DATA.notes.map((n) => (
            <a
              key={n.slug}
              href={n.downloadUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="rm-note-item"
            >
              <div className="rm-note-item-top">
                <span className="rm-tag-chip">{n.tag}</span>
                <FileText size={15} className="rm-muted-ico" />
              </div>
              <h3>{n.title}</h3>
              <p>{n.description}</p>
              <span className="rm-note-dl">
                <Download size={13} /> Download
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
