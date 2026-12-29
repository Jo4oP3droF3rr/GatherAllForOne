import { describe, expect, it, vi } from "vitest";
import type { AreaData, WAMFileFormat } from "@workadventure/map-editor";
import { GameMapAreas } from "@workadventure/map-editor";
import type { ITiledMap } from "@workadventure/tiled-map-type-guard";
import { computeStartPosition } from "../../../../src/front/Phaser/Game/StartPositionCalculator";
import type { GameMapFrontWrapper } from "../../../../src/front/Phaser/Game/GameMap/GameMapFrontWrapper";

// No personal desk: the user is anonymous.
vi.mock("../../../../src/front/Connection/LocalUserStore", () => ({
    localUserStore: { getLocalUser: () => undefined },
}));

const lobby: AreaData = {
    id: "lobby",
    name: "lobby",
    x: 0,
    y: 0,
    width: 96,
    height: 96,
    visible: true,
    properties: [{ id: "lobby-start", type: "start", isDefault: true }],
};

// The reported setup: a restricted area that is also a "Use if URL contains #class5b" start area.
const class5b: AreaData = {
    id: "class5b",
    name: "class5b",
    x: 200,
    y: 200,
    width: 160,
    height: 160,
    visible: true,
    properties: [
        { id: "class5b-start", type: "start", isDefault: false },
        { id: "class5b-rights", type: "restrictedRightsPropertyData", writeTags: ["teacher"], readTags: ["class5b"] },
    ],
};

const mapFile = { width: 20, height: 20, tilewidth: 32, tileheight: 32 } as ITiledMap;

// 20x20 tiles, all walkable except a wall at tile (5, 5) and an exit at tile (6, 6).
const collisionGrid = Array.from({ length: 20 }, () => Array<number>(20).fill(0));
collisionGrid[5][5] = 1;
collisionGrid[6][6] = 2;

function computeStartPositionFor(
    areas: AreaData[],
    userTags: string[],
    startPositionName?: string,
    lastPosition?: { x: number; y: number },
    initPosition?: { x: number; y: number },
) {
    const gameMapAreas = new GameMapAreas({ areas } as unknown as WAMFileFormat);
    const gameMapFrontWrapper = {
        getAreaByName: (name: string) => gameMapAreas.getAreaByName(name),
        getAreas: () => gameMapAreas.getAreas(),
        dynamicAreas: new Map(),
        getFlatLayers: () => [],
        hasStartTile: () => false,
        getTileIndexAt: (x: number, y: number) => ({ x: Math.floor(x / 32), y: Math.floor(y / 32) }),
        getCollisionGrid: () => collisionGrid,
    } as unknown as GameMapFrontWrapper;
    const isPositionAllowed = (position: { x: number; y: number }) =>
        gameMapAreas.getForbiddenAreasOnPosition(position, userTags).length === 0;

    return {
        position: computeStartPosition(
            gameMapFrontWrapper,
            mapFile,
            initPosition,
            startPositionName,
            isPositionAllowed,
            lastPosition,
        ),
        isPositionAllowed,
        isInside: (position: { x: number; y: number }, areaId: string) =>
            gameMapAreas.isPlayerInsideArea(areaId, position),
    };
}

describe("computeStartPosition", () => {
    it("spawns in the start area named in the URL when the user has access to it", () => {
        const { position, isInside } = computeStartPositionFor([lobby, class5b], ["class5b"], "class5b");

        expect(isInside(position, "class5b")).toBe(true);
    });

    it("falls back to the default start area when the user has no access to the start area named in the URL", () => {
        for (let i = 0; i < 20; i++) {
            const { position, isPositionAllowed, isInside } = computeStartPositionFor([lobby, class5b], [], "class5b");

            expect(isInside(position, "class5b")).toBe(false);
            expect(isPositionAllowed(position)).toBe(true);
            expect(position.x).toBeGreaterThanOrEqual(lobby.x);
            expect(position.x).toBeLessThanOrEqual(lobby.x + lobby.width);
            expect(position.y).toBeGreaterThanOrEqual(lobby.y);
            expect(position.y).toBeLessThanOrEqual(lobby.y + lobby.height);
        }
    });

    it("keeps the forbidden start position when the map has no other one", () => {
        const { position, isInside } = computeStartPositionFor([class5b], [], "class5b");

        expect(isInside(position, "class5b")).toBe(true);
    });

    describe("with the position where the user left", () => {
        const lastPosition = { x: 500.5, y: 401.25 };

        it("spawns exactly there", () => {
            expect(computeStartPositionFor([lobby], [], undefined, lastPosition).position).toEqual(lastPosition);
        });

        it("accepts a position right below a wall", () => {
            const belowWall = { x: 5 * 32 + 16, y: 6 * 32 };
            expect(computeStartPositionFor([lobby], [], undefined, belowWall).position).toEqual(belowWall);
        });

        it("gives priority to the start area named in the URL", () => {
            const { position, isInside } = computeStartPositionFor([lobby, class5b], ["class5b"], "class5b", {
                x: 500,
                y: 500,
            });
            expect(isInside(position, "class5b")).toBe(true);
        });

        it("gives priority to the position kept during a reconnection", () => {
            const initPosition = { x: 420, y: 420 };
            expect(computeStartPositionFor([lobby], [], undefined, lastPosition, initPosition).position).toEqual(
                initPosition,
            );
        });

        it.each([
            ["in a wall", { x: 5 * 32 + 16, y: 5 * 32 + 8 }],
            ["on an exit", { x: 6 * 32 + 16, y: 6 * 32 + 8 }],
            ["outside of the map", { x: 5000, y: 5000 }],
            ["in an area the user has no access to", { x: 300, y: 300 }],
        ])("falls back to the default start area when it is now %s", (_reason, lastPosition) => {
            const { position } = computeStartPositionFor([lobby, class5b], [], undefined, lastPosition);
            expect(position.x).toBeLessThanOrEqual(lobby.x + lobby.width);
            expect(position.y).toBeLessThanOrEqual(lobby.y + lobby.height);
        });
    });
});
