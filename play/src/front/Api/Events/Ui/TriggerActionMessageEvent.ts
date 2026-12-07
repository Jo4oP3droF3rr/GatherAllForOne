import { z } from "zod";

export const triggerActionMessage = "triggerActionMessage";
export const removeActionMessage = "removeActionMessage";

export const isActionMessageType = z.enum(["message", "warning"]);

export type ActionMessageType = z.infer<typeof isActionMessageType>;

// The physical key that confirms the message. Space is the default; a map can ask for E instead.
export const isActionMessageKey = z.enum(["Space", "KeyE"]);

export type ActionMessageKey = z.infer<typeof isActionMessageKey>;

export const isTriggerActionMessageEvent = z.object({
    message: z.string(),
    uuid: z.string(),
    type: isActionMessageType,
    key: isActionMessageKey.optional(),
});

export type TriggerActionMessageEvent = z.infer<typeof isTriggerActionMessageEvent>;

export const isMessageReferenceEvent = z.object({
    uuid: z.string(),
});

export type MessageReferenceEvent = z.infer<typeof isMessageReferenceEvent>;
