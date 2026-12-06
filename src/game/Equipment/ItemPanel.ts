import { htmlCreate } from "@/lib/dom";
import { formatDollars } from "@/lib/utilities";
import type { EquipmentRecord } from "./Equipment";

type CashButton = {
  label: string;
  onClick: () => void;
};

type RecordButton = {
  label: string;
  onClick: (record: EquipmentRecord) => void;
};

class ItemPanel {
  readonly div: HTMLElement;
  private readonly titleDiv: HTMLElement;
  private readonly cashDiv: HTMLElement;
  private readonly tableDiv: HTMLElement;
  private readonly headerRow: HTMLElement;
  private readonly rowsDiv: HTMLElement;

  constructor() {
    this.div = htmlCreate({ className: "item-panel" });
    this.titleDiv = htmlCreate({ className: "item-panel-title", appendTo: this.div });
    this.cashDiv = htmlCreate({ className: "item-panel-cash", appendTo: this.div });
    this.tableDiv = htmlCreate({ className: "item-table", appendTo: this.div });
    this.headerRow = htmlCreate({ className: "item-row item-header", appendTo: this.tableDiv });
    this.rowsDiv = htmlCreate({ className: "item-rows", appendTo: this.tableDiv });
  }

  setTitle(title: string): void {
    this.titleDiv.innerText = title;
  }

  showCash(cash: number, button: CashButton | null): void {
    this.cashDiv.replaceChildren();
    htmlCreate({
      className: "item-panel-cash-sign",
      innerText: `Cash ${formatDollars(cash)}`,
      appendTo: this.cashDiv,
    });
    if (button) {
      this.addButton(button.label, button.onClick, this.cashDiv);
    }
  }

  showRecords(records: EquipmentRecord[], showPrices: boolean, button: RecordButton): void {
    this.tableDiv.classList.toggle("with-prices", showPrices);
    this.showHeaderRow(showPrices);
    const scrollTop = this.rowsDiv.scrollTop;
    this.rowsDiv.replaceChildren();
    this.addRecordRows(records, showPrices, button);
    this.rowsDiv.scrollTop = scrollTop;
  }

  private addRecordRows(
    records: EquipmentRecord[],
    showPrices: boolean,
    button: RecordButton,
  ): void {
    if (records.length === 0) {
      htmlCreate({
        className: "item-table-empty",
        innerText: "Nothing here",
        appendTo: this.rowsDiv,
      });
      return;
    }

    for (const record of records) {
      this.addRecordRow(record, showPrices, button);
    }
  }

  scrollToTop(): void {
    this.rowsDiv.scrollTop = 0;
  }

  private showHeaderRow(showPrices: boolean): void {
    const row = this.headerRow;
    row.replaceChildren();
    htmlCreate({ appendTo: row });
    htmlCreate({ className: "item-name", innerText: "Item", appendTo: row });
    htmlCreate({ className: "item-quantity", innerText: "Qty", appendTo: row });
    if (showPrices) {
      htmlCreate({ className: "item-price", innerText: "Each", appendTo: row });
    }
    htmlCreate({ appendTo: row });
  }

  private addRecordRow(record: EquipmentRecord, showPrices: boolean, button: RecordButton): void {
    const row = htmlCreate({ className: "item-row", appendTo: this.rowsDiv });
    const icon = htmlCreate({ className: "item-icon", appendTo: row });
    icon.append(record.item.sprite.img);
    htmlCreate({ className: "item-name", innerText: record.item.name, appendTo: row });
    htmlCreate({ className: "item-quantity", innerText: String(record.quantity), appendTo: row });
    if (showPrices) {
      htmlCreate({
        className: "item-price",
        innerText: formatDollars(record.item.price),
        appendTo: row,
      });
    }
    this.addButton(button.label, () => button.onClick(record), row);
  }

  private addButton(label: string, onClick: () => void, parent: HTMLElement): void {
    htmlCreate({
      tagName: "button",
      className: "item-button",
      innerText: label,
      onclick: onClick,
      appendTo: parent,
    });
  }
}

export default ItemPanel;
