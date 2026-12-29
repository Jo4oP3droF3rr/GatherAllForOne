// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { localUserStore } from "../../../src/front/Connection/LocalUserStore";
import { LocalUser } from "../../../src/front/Connection/LocalUser";

const room = "http://play.workadventure.localhost/_/global/maps/map.json";

describe("last position", () => {
    beforeEach(() => {
        localStorage.clear();
        localUserStore.saveUser(new LocalUser("alice"));
    });

    it("returns the stored position, per room", () => {
        localUserStore.setLastPosition(room, { x: 12.5, y: 34.25 });

        expect(localUserStore.getLastPosition(room)).toEqual({ x: 12.5, y: 34.25 });
        expect(localUserStore.getLastPosition(room + "2")).toBeUndefined();
    });

    it("does not give the position of a user to another one on the same browser", () => {
        localUserStore.setLastPosition(room, { x: 1, y: 2 });
        localUserStore.saveUser(new LocalUser("bob"));
        expect(localUserStore.getLastPosition(room)).toBeUndefined();

        localUserStore.saveUser(new LocalUser("alice"));
        expect(localUserStore.getLastPosition(room)).toEqual({ x: 1, y: 2 });
    });

    it("ignores a corrupted value", () => {
        localUserStore.setLastPosition(room, { x: Number.NaN, y: 2 });
        expect(localUserStore.getLastPosition(room)).toBeUndefined();
    });

    it("forgets the position", () => {
        localUserStore.setLastPosition(room, { x: 1, y: 2 });
        localUserStore.clearLastPosition(room);
        expect(localUserStore.getLastPosition(room)).toBeUndefined();
    });
});
