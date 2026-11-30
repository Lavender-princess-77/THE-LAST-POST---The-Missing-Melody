import React, { useState } from 'react';
import { Send, X } from 'lucide-react';
import type { GuestbookNote } from '../types/game';
import { audioEngine } from '../audio/audioEngine';

interface Props {
  notes: GuestbookNote[];
  requestedPath: string;
  onAddNote: (author: string, message: string) => void;
  onClose: () => void;
}

export const GuestbookModal: React.FC<Props> = ({
  notes,
  requestedPath,
  onAddNote,
  onClose,
}) => {
  const [author, setAuthor] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    audioEngine.playSfx('letter');
    onAddNote(author.trim() || 'Lost Traveler', message.trim());
    setAuthor('');
    setMessage('');
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#472B30]/60 p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Lost Visitors Guestbook"
    >
      <div className="w-full max-w-lg rounded-2xl border-3 border-[#68434A] bg-[#FFF9EB] shadow-2xl overflow-hidden my-auto">
        <div className="flex items-center justify-between border-b-2 border-[#68434A] bg-[#F3B8AE]/60 px-5 py-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#472B30]">
              Lost Visitors’ Guestbook
            </h2>
            <p className="text-xs text-[#68434A]">Leave a postcard for the next wanderer</p>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#68434A] bg-[#FFF9EB]"
            aria-label="Close Guestbook"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="max-h-56 overflow-y-auto space-y-2.5 pr-1">
            {notes.map((n) => (
              <div
                key={n.id}
                className="rounded-xl border border-[#68434A]/35 bg-[#FFF1D6] p-3 space-y-1"
              >
                <div className="flex items-center justify-between text-xs text-[#68434A]">
                  <span className="font-bold text-[#472B30]">{n.author}</span>
                  <span className="font-mono-postal text-[11px]">{n.lostPath}</span>
                </div>
                <p className="text-sm text-[#472B30]">{n.message}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-2.5 border-t border-[#68434A]/20 pt-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                maxLength={28}
                placeholder="Your name"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="rounded-lg border-2 border-[#68434A]/60 bg-[#FFF9EB] px-3 py-2 text-xs text-[#472B30]"
                aria-label="Your name"
              />
              <div className="flex items-center rounded-lg border border-[#68434A]/30 bg-[#FFF1D6] px-3 py-2 font-mono-postal text-[11px] text-[#68434A] truncate">
                From: {requestedPath || '/'}
              </div>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={140}
                placeholder="Write a kind note for the next lost visitor..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 rounded-lg border-2 border-[#68434A]/60 bg-[#FFF9EB] px-3 py-2 text-xs text-[#472B30]"
                aria-label="Guestbook message"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#472B30] bg-[#A9C5A0] px-4 py-2 text-xs font-bold text-[#472B30] hover:bg-[#95B88B]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Sign</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
