import React, {
  forwardRef,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { computePosition, flip, offset, shift } from "@floating-ui/dom";
import { EventPromptActionsType, EventType } from "../types";
import type { Rect } from "../core/types";

type EventPromptType = {
  template?: (event: EventType) => JSX.Element;
};

/**
 * Hover tooltip for events. Positioned with @floating-ui/dom against the
 * hovered event's rect (viewport coordinates): preferred above the event,
 * flips below when there is no room, and shifts horizontally to stay
 * on-screen. Placed only once the hovered event's template has rendered, so
 * it is measured at its own size, not the previous event's.
 */
const EventPrompt = forwardRef<EventPromptActionsType, EventPromptType>(
  ({ template }, ref) => {
    const promptRef = useRef<HTMLDivElement | null>(null);
    const [shown, setShown] = useState<{ event: EventType; anchor: Rect; seq: number }>();
    // guards against an async position landing after hide()
    const showSeqRef = useRef(0);

    useImperativeHandle(ref, () => {
      return {
        show(event: EventType, anchorRect: Rect) {
          const prompt = promptRef.current;
          if (!prompt) return;
          prompt.style.display = "block";
          prompt.style.visibility = "hidden";
          setShown({ event, anchor: anchorRect, seq: ++showSeqRef.current });
        },
        hide() {
          showSeqRef.current++;
          if (promptRef.current) {
            promptRef.current.style.display = "none";
          }
        },
      };
    });

    useLayoutEffect(() => {
      const prompt = promptRef.current;
      if (!shown || !prompt || shown.seq !== showSeqRef.current) return;
      const { x, y, width, height } = shown.anchor;
      const virtualAnchor = {
        getBoundingClientRect: () => ({
          x, y, width, height,
          top: y, left: x, right: x + width, bottom: y + height,
        }),
      };
      computePosition(virtualAnchor, prompt, {
        placement: "top",
        middleware: [
          offset(8),
          flip({ padding: 8 }),
          shift({ padding: 8 }),
        ],
      }).then((pos) => {
        if (shown.seq !== showSeqRef.current || !promptRef.current) return;
        promptRef.current.style.left = `${pos.x}px`;
        promptRef.current.style.top = `${pos.y}px`;
        promptRef.current.style.visibility = "visible";
      });
    }, [shown]);

    return (
      <div className="event-prompt" ref={promptRef}>
        {template && shown && template(shown.event)}
      </div>
    );
  }
);

export default EventPrompt;
