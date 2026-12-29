import { describe, expect, it } from "vitest";
import { Subject } from "rxjs";
import { GameMapFrontWrapper } from "../../../../src/front/Phaser/Game/GameMap/GameMapFrontWrapper";

const WALL = 443;
const FLOOR = 10;

type FakeTile = { index: number; properties: Record<string, unknown>; setCollision: () => void };

// A 2x1 map with one empty "door" tile layer, that a script fills with WA.room.setTiles.
function makeWrapper(): GameMapFrontWrapper {
    const makeTile = (): FakeTile => ({ index: -1, properties: {}, setCollision: () => {} });
    const data = [[makeTile(), makeTile()]];
    const layer = {
        layerIndex: 0,
        layer: { name: "door", properties: [], data },
        // Like Phaser: only the index of the tile changes, its properties stay.
        putTileAt(index: number, x: number, y: number) {
            data[y][x].index = index;
            return data[y][x];
        },
    };
    // Skip the Phaser-heavy constructor: set only what putTile and the collision grid read.
    return Object.assign(Object.create(GameMapFrontWrapper.prototype) as GameMapFrontWrapper, {
        gameMap: {
            getMap: () => ({ width: 2, height: 1 }),
            getWamFile: () => undefined,
            getIndexForTileType: (tile: number) => tile,
            putTileInFlatLayer: () => {},
            getTileProperty: (index: number) =>
                index === WALL ? [{ name: "collides", type: "bool", value: true }] : [],
        },
        phaserLayers: [layer],
        perLayerCollisionGridCache: new Map(),
        dirtyLayerIndices: new Set(),
        scriptHiddenLayers: new Set(),
        collisionGridDirty: true,
        areasCollisionLayerDirty: false,
        mapChangedSubject: new Subject(),
    });
}

describe("collision grid of tiles changed by a script", () => {
    it("blocks pathfinding on a colliding tile, until it is removed", () => {
        const wrapper = makeWrapper();
        expect(wrapper.getCollisionGrid()).toEqual([[0, 0]]);

        wrapper.putTile(WALL, 1, 0, "door");
        expect(wrapper.getCollisionGrid()).toEqual([[0, 1]]);

        wrapper.putTile(null, 1, 0, "door");
        expect(wrapper.getCollisionGrid()).toEqual([[0, 0]]);
    });

    it("frees the way when a colliding tile is replaced with a walkable one", () => {
        const wrapper = makeWrapper();
        wrapper.putTile(WALL, 0, 0, "door");
        wrapper.putTile(FLOOR, 0, 0, "door");
        expect(wrapper.getCollisionGrid()).toEqual([[0, 0]]);
    });
});
