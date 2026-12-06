import Interactible from "./Interactible";
import { stateManager } from "@/engine/state/StateManager";
import { TILE_SIZE } from "@/engine/consts";
import Equipment from "@/game/Equipment/Equipment";
import type { Point } from "@/lib/utilities";
import type Game from "@/game/Game";
import type Player from "./Player";

class DroppedBag extends Interactible {
  readonly equipment = new Equipment(0);

  constructor(game: Game, center: Point) {
    // dropped bags can be walked over, so they have no hitbox
    super(
      game,
      game.currentTown,
      "decoration-big-bag-3x",
      { x: center.x - TILE_SIZE / 2, y: center.y - TILE_SIZE / 2 },
      { hitbox: undefined },
    );
  }

  isEmpty(): boolean {
    return this.equipment.records.length === 0 && this.equipment.cash === 0;
  }

  override interact(who: Player) {
    this.game.transferDisplay.setTransferWith(who.equipment, this.equipment, false, "Bag");
    stateManager.toggleState(this.game.transferDisplay);
  }
}

export default DroppedBag;
