import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  loadOverrides,
  saveOverrides,
  clearOverrides,
  getContent,
  type ContentOverrides,
} from "@/lib/contentStore";
import {
  LETTER as DEF_LETTER,
  TRAITS as DEF_TRAITS,
  FRIENDS as DEF_FRIENDS,
  HIGHLIGHTS as DEF_HIGHLIGHTS,
  SEED_WISHES as DEF_WISHES,
} from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Save, RotateCcw, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/editor")({
  component: EditorPage,
});

function EditorPage() {
  const [draft, setDraft] = useState<ContentOverrides>(() => {
    const o = loadOverrides();
    const c = getContent();
    return {
      LETTER: o.LETTER ?? c.LETTER,
      TRAITS: o.TRAITS ?? c.TRAITS,
      FRIENDS: o.FRIENDS ?? c.FRIENDS,
      HIGHLIGHTS: o.HIGHLIGHTS ?? c.HIGHLIGHTS,
      SEED_WISHES: o.SEED_WISHES ?? c.SEED_WISHES,
    };
  });

  useEffect(() => {
    document.title = "Edit the book · Angela";
  }, []);

  const save = () => {
    saveOverrides(draft);
    toast.success("Saved! Site & PDF book updated.");
  };

  const resetAll = () => {
    if (!confirm("Reset everything to defaults?")) return;
    clearOverrides();
    setDraft({
      LETTER: DEF_LETTER,
      TRAITS: DEF_TRAITS,
      FRIENDS: DEF_FRIENDS,
      HIGHLIGHTS: DEF_HIGHLIGHTS,
      SEED_WISHES: DEF_WISHES,
    });
    toast.success("Restored to defaults.");
  };

  return (
    <div className="min-h-screen bg-[oklch(0.13_0.02_300)] px-4 py-10 text-white">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center justify-between gap-2">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> back to site
          </Link>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={resetAll} className="gap-1">
              <RotateCcw className="h-3.5 w-3.5" /> reset
            </Button>
            <Button size="sm" onClick={save} className="gap-1">
              <Save className="h-3.5 w-3.5" /> save
            </Button>
          </div>
        </div>

        <h1 className="mb-2 font-script text-5xl">Edit the book</h1>
        <p className="mb-10 text-sm text-white/60">
          Changes save to your browser. The live scenes and the downloadable PDF
          both pull from this — no code edits needed.
        </p>

        {/* Letter */}
        <Section title="The Letter">
          <Field label="Greeting">
            <Input
              value={draft.LETTER!.greeting}
              onChange={(e) =>
                setDraft({ ...draft, LETTER: { ...draft.LETTER!, greeting: e.target.value } })
              }
            />
          </Field>
          {draft.LETTER!.body.map((p, i) => (
            <Field key={i} label={`Paragraph ${i + 1}`}>
              <div className="flex gap-2">
                <Textarea
                  rows={3}
                  value={p}
                  onChange={(e) => {
                    const body = [...draft.LETTER!.body];
                    body[i] = e.target.value;
                    setDraft({ ...draft, LETTER: { ...draft.LETTER!, body } });
                  }}
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => {
                    const body = draft.LETTER!.body.filter((_, j) => j !== i);
                    setDraft({ ...draft, LETTER: { ...draft.LETTER!, body } });
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </Field>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="gap-1"
            onClick={() =>
              setDraft({
                ...draft,
                LETTER: { ...draft.LETTER!, body: [...draft.LETTER!.body, ""] },
              })
            }
          >
            <Plus className="h-3.5 w-3.5" /> add paragraph
          </Button>

          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="Sign-off">
              <Input
                value={draft.LETTER!.signoff}
                onChange={(e) =>
                  setDraft({ ...draft, LETTER: { ...draft.LETTER!, signoff: e.target.value } })
                }
              />
            </Field>
            <Field label="Signature">
              <Input
                value={draft.LETTER!.signature}
                onChange={(e) =>
                  setDraft({ ...draft, LETTER: { ...draft.LETTER!, signature: e.target.value } })
                }
              />
            </Field>
            <Field label="Date">
              <Input
                value={draft.LETTER!.date}
                onChange={(e) =>
                  setDraft({ ...draft, LETTER: { ...draft.LETTER!, date: e.target.value } })
                }
              />
            </Field>
          </div>
        </Section>

        {/* Traits */}
        <Section title="Traits (Eighteen years of being you)">
          {draft.TRAITS!.map((t, i) => (
            <div key={i} className="grid gap-2 rounded-lg border border-white/10 p-3 sm:grid-cols-[140px_1fr_auto]">
              <Input
                placeholder="word"
                value={t.word}
                onChange={(e) => {
                  const next = [...draft.TRAITS!];
                  next[i] = { ...next[i], word: e.target.value };
                  setDraft({ ...draft, TRAITS: next });
                }}
              />
              <Input
                placeholder="description"
                value={t.desc}
                onChange={(e) => {
                  const next = [...draft.TRAITS!];
                  next[i] = { ...next[i], desc: e.target.value };
                  setDraft({ ...draft, TRAITS: next });
                }}
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() =>
                  setDraft({ ...draft, TRAITS: draft.TRAITS!.filter((_, j) => j !== i) })
                }
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="gap-1"
            onClick={() =>
              setDraft({
                ...draft,
                TRAITS: [...draft.TRAITS!, { word: "new", desc: "describe it" }],
              })
            }
          >
            <Plus className="h-3.5 w-3.5" /> add trait
          </Button>
        </Section>

        {/* Friends */}
        <Section title="Friend messages">
          {draft.FRIENDS!.map((f, i) => (
            <div key={i} className="space-y-2 rounded-lg border border-white/10 p-3">
              <div className="flex gap-2">
                <Input
                  placeholder="name"
                  value={f.name}
                  onChange={(e) => {
                    const next = [...draft.FRIENDS!];
                    next[i] = { ...next[i], name: e.target.value };
                    setDraft({ ...draft, FRIENDS: next });
                  }}
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() =>
                    setDraft({ ...draft, FRIENDS: draft.FRIENDS!.filter((_, j) => j !== i) })
                  }
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <Textarea
                rows={3}
                placeholder="message"
                value={f.message}
                onChange={(e) => {
                  const next = [...draft.FRIENDS!];
                  next[i] = { ...next[i], message: e.target.value };
                  setDraft({ ...draft, FRIENDS: next });
                }}
              />
            </div>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="gap-1"
            onClick={() =>
              setDraft({
                ...draft,
                FRIENDS: [
                  ...draft.FRIENDS!,
                  { name: "New friend", color: "from-pink-300 to-pink-500", message: "..." },
                ],
              })
            }
          >
            <Plus className="h-3.5 w-3.5" /> add friend
          </Button>
        </Section>

        {/* Highlights */}
        <Section title="Memory highlights (titles & captions)">
          {draft.HIGHLIGHTS!.map((h, i) => (
            <div key={i} className="space-y-2 rounded-lg border border-white/10 p-3">
              <Input
                placeholder="title"
                value={h.title}
                onChange={(e) => {
                  const next = [...draft.HIGHLIGHTS!];
                  next[i] = { ...next[i], title: e.target.value };
                  setDraft({ ...draft, HIGHLIGHTS: next });
                }}
              />
              <Textarea
                rows={2}
                placeholder="caption"
                value={h.caption}
                onChange={(e) => {
                  const next = [...draft.HIGHLIGHTS!];
                  next[i] = { ...next[i], caption: e.target.value };
                  setDraft({ ...draft, HIGHLIGHTS: next });
                }}
              />
            </div>
          ))}
          <p className="text-xs text-white/40">
            (Photos for highlights are bundled assets — edit those in the project files.)
          </p>
        </Section>

        {/* Wishes */}
        <Section title="Seed wishes (jar)">
          {draft.SEED_WISHES!.map((w, i) => (
            <div key={i} className="flex gap-2">
              <Input
                value={w}
                onChange={(e) => {
                  const next = [...draft.SEED_WISHES!];
                  next[i] = e.target.value;
                  setDraft({ ...draft, SEED_WISHES: next });
                }}
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() =>
                  setDraft({ ...draft, SEED_WISHES: draft.SEED_WISHES!.filter((_, j) => j !== i) })
                }
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button
            variant="outline"
            size="sm"
            className="gap-1"
            onClick={() =>
              setDraft({ ...draft, SEED_WISHES: [...draft.SEED_WISHES!, ""] })
            }
          >
            <Plus className="h-3.5 w-3.5" /> add wish
          </Button>
        </Section>

        <div className="sticky bottom-4 mt-12 flex justify-end gap-2">
          <Button variant="outline" onClick={resetAll} className="gap-1">
            <RotateCcw className="h-4 w-4" /> reset
          </Button>
          <Button onClick={save} className="gap-1">
            <Save className="h-4 w-4" /> save changes
          </Button>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10 space-y-3">
      <h2 className="font-script text-3xl text-white/90">{title}</h2>
      {children}
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="text-xs uppercase tracking-[0.2em] text-white/50">{label}</label>
      {children}
    </div>
  );
}
