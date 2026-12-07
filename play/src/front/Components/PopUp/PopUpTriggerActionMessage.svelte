<script lang="ts">
    import { onMount, onDestroy } from "svelte";
    import type { UserInputManager } from "../../Phaser/UserInput/UserInputManager";
    import PopUpContainer from "./PopUpContainer.svelte";

    interface Props {
        message: string;
        onclick: () => void;
        userInputManager: UserInputManager;
        key?: "Space" | "KeyE";
    }

    let { message, onclick, userInputManager, key = "Space" }: Props = $props();

    onMount(() => {
        if (key === "Space") {
            userInputManager.addSpaceEventListener(onclick);
        } else {
            userInputManager.addKeyUpListener(key, onclick);
        }
    });

    onDestroy(() => {
        if (key === "Space") {
            userInputManager.removeSpaceEventListener(onclick);
        } else {
            userInputManager.removeKeyUpListener(key, onclick);
        }
    });
</script>

<PopUpContainer reduceOnSmallScreen={true} {onclick}>
    {message}
</PopUpContainer>
