/** Runs any ink script. Knows nothing about this game's content: the script is passed in. */
import { Story, Compiler } from "inkjs/full";

export interface Line { speaker: string; text: string; tags: string[] }
export class Dialogue {
  private story: Story; private last = "Narrator";
  constructor(source: string, vars: Record<string, string> = {}, onHint?: (level: number) => void) {
    this.story = new Compiler(source).Compile();
    for (const [k, v] of Object.entries(vars)) this.story.variablesState[k] = v;
    if (onHint) this.story.BindExternalFunction("hint_used", (n: number) => { onHint(n); return 0; }, true);
  }
  private read(): Line | null {
    const text = (this.story.Continue() ?? "").trim(), tags = this.story.currentTags ?? [];
    const sp = tags.find(t => t.startsWith("speaker:")); if (sp) this.last = sp.slice(8).trim();
    return text ? { speaker: this.last, text, tags } : null;
  }
  /** Everything up to the next choice or the end. Used by the laptop chat. */
  advance(): { lines: Line[]; choices: string[] } {
    const lines: Line[] = [];
    while (this.story.canContinue) { const l = this.read(); if (l) lines.push(l); }
    return { lines, choices: this.choices };
  }
  /** One line at a time. Used by cutscenes. Null means a choice is pending or the script has ended. */
  next(): Line | null { while (this.story.canContinue) { const l = this.read(); if (l) return l; } return null; }
  get choices(): string[] { return this.story.currentChoices.map(c => c.text); }
  get ended() { return !this.story.canContinue && this.story.currentChoices.length === 0; }
  choose(i: number) { this.story.ChooseChoiceIndex(i); }
  goto(path: string) { this.story.ChoosePathString(path); }
}
