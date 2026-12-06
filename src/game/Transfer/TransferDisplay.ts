import { State } from "@/engine/state/State";
import { gameContainer } from "@/engine/Browser";
import Transfer from "./Transfer";
import { createElement } from "@/lib/dom";
import type Game from "@/game/Game";
import type Equipment from "@/game/Equipment/Equipment";
import ItemPanel from "@/game/Equipment/ItemPanel";

class TransferDisplay extends State {
  readonly game: Game;
  private transfer: Transfer | null = null;
  private readonly div: HTMLDivElement;
  private readonly playerPanel: ItemPanel;
  private readonly otherPanel: ItemPanel;

  constructor(game: Game) {
    super();
    this.game = game;
    this.div = createElement("div", null, null, ["window", "item-window"], {}, "transfer", null);

    this.playerPanel = new ItemPanel();
    this.playerPanel.setTitle("You");
    this.otherPanel = new ItemPanel();

    this.div.append(this.playerPanel.div, this.otherPanel.div);
    gameContainer.appendChild(this.div);
  }

  refresh(): void {
    const transfer = this.transfer;
    if (!transfer) return;

    this.refreshPanel(transfer, true);
    this.refreshPanel(transfer, false);
  }

  private refreshPanel(transfer: Transfer, isPlayerPanel: boolean): void {
    let panel = this.otherPanel;
    let givenEquipment = transfer.transferEquipment;
    let receivingEquipment = transfer.playerEquipment;
    if (isPlayerPanel) {
      panel = this.playerPanel;
      givenEquipment = transfer.playerEquipment;
      receivingEquipment = transfer.transferEquipment;
    }

    let cashButton = null;
    if (!transfer.trading) {
      cashButton = {
        label: this.transferButtonLabel(false, isPlayerPanel),
        onClick: () => {
          receivingEquipment.cash += givenEquipment.cash;
          givenEquipment.cash = 0;
          this.refresh();
        },
      };
    }
    panel.showCash(givenEquipment.cash, cashButton);

    panel.showRecords(givenEquipment.records, transfer.trading, {
      label: this.transferButtonLabel(transfer.trading, isPlayerPanel),
      onClick: (record) => {
        transfer.transferItem(record, givenEquipment, receivingEquipment);
        this.refresh();
      },
    });
  }

  private transferButtonLabel(trading: boolean, isPlayerPanel: boolean): string {
    if (trading) {
      if (isPlayerPanel) return "Sell";
      return "Buy";
    }
    if (isPlayerPanel) return "Put";
    return "Take";
  }

  setTransferWith(
    playerEq: Equipment,
    transferEq: Equipment,
    trading: boolean,
    otherSideName: string,
  ): void {
    this.transfer = new Transfer(playerEq, transferEq, trading);
    this.otherPanel.setTitle(otherSideName);
  }

  override manageInputs(_keyboardManager: Parameters<State["manageInputs"]>[0]): void {}

  update(): void {}

  override startHook(): void {
    this.refresh();
    this.div.style.display = "flex";
    this.playerPanel.scrollToTop();
    this.otherPanel.scrollToTop();
  }

  override endHook(): void {
    this.div.style.display = "none";
    this.game.currentTown.removeEmptyBags(this.game.player);
  }
}

export default TransferDisplay;
