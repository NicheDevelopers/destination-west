import { createElement } from "@/lib/dom";
import { State } from "@/engine/state/State";
import { gameContainer } from "@/engine/Browser";
import type Game from "@/game/Game";
import type Equipment from "./Equipment";
import ItemPanel from "./ItemPanel";

class EquipmentDisplay extends State {
  private readonly equipment: Equipment;
  private readonly game: Game;
  private readonly div: HTMLDivElement;
  private readonly panel: ItemPanel;
  readonly actions: string[];

  constructor(game: Game, equipment: Equipment) {
    super();
    this.equipment = equipment;
    this.game = game;
    this.actions = ["Toggle Equipment Display"];
    this.div = createElement("div", null, null, ["window", "item-window"], {}, "equipment", null);
    this.panel = new ItemPanel();
    this.panel.setTitle("Equipment");
    this.div.appendChild(this.panel.div);
    gameContainer.appendChild(this.div);
  }

  refresh(): void {
    this.panel.showCash(this.equipment.cash, null);
    this.panel.showRecords(this.equipment.records, true, {
      label: "Drop",
      onClick: (record) => {
        this.game.player.dropItem(record);
        this.refresh();
      },
    });
  }

  override startHook(): void {
    this.refresh();
    this.div.style.display = "flex";
    this.panel.scrollToTop();
  }

  override endHook(): void {
    this.div.style.display = "none";
  }

  override manageInputs(_keyboardManager: Parameters<State["manageInputs"]>[0]): void {}
  update(): void {}
}

export default EquipmentDisplay;
