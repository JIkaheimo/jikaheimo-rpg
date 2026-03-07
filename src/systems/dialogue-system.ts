export class DialogueSystem {
  private activeLine: string | null = null

  open (line: string): void {
    this.activeLine = line
  }

  close (): void {
    this.activeLine = null
  }

  getActiveLine (): string | null {
    return this.activeLine
  }
}
