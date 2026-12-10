import { state } from "./state.js";
import { isInsideGrid, isBlocked, isBox, isLockedDoor, isEnemy } from "./collision.js";

const RANGE = 3;

export function shoot(grid, rowChange, colChange) {
    if (state.won || state.lost || state.gun.ammo === 0) return;
    state.gun.ammo--;

    let row = state.player.row;
    let col = state.player.col;

    for (let i = 0; i < RANGE; i++) {
        row += rowChange;
        col += colChange;

        if (!isInsideGrid(row, col) || isBlocked(row, col) ||
            isBox(row, col) || isLockedDoor(row, col)) break;

        const cell = grid.children[row * state.SIZE + col];
        cell.classList.add("bullet");
        setTimeout(() => cell.classList.remove("bullet"), 700);
        
        if (isEnemy(row, col)) {
            state.enemy = { row: -1, col: -1 }; // off the board = dead
            cell.textContent = "💥";
            setTimeout(() => cell.textContent = "", 700);
            break;
        }
    }
}