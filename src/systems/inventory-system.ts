export class InventorySystem {
  private readonly items: string[] = []

  addItem (item: string): void {
    this.items.push(item)
  }

  listItems (): string[] {
    return [...this.items]
  }
}
