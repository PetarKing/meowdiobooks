import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { MusicBox } from "./MusicBox";

afterEach(() => vi.unstubAllGlobals());

it("requires a click and releases audio on stop, replay and navigation", async () => {
  const close = vi.fn();
  const start = vi.fn();
  const connect = vi.fn().mockReturnThis();
  let lastBell: { onended?: () => void } | undefined;
  class MockContext {
    currentTime = 0;
    resume = vi.fn();
    close = close;
    createGain() {
      return { connect, gain: { setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() } };
    }
    createOscillator() {
      const bell = { connect, frequency: { value: 0 }, start, stop: vi.fn(), onended: undefined };
      Object.defineProperty(bell, "onended", { set: (handler) => { lastBell = { onended: handler }; } });
      return bell;
    }
  }
  vi.stubGlobal("AudioContext", MockContext);
  const { unmount } = render(<MusicBox />);
  const play = () => fireEvent.click(screen.getByRole("button", { name: "Play music box" }));
  expect(start).not.toHaveBeenCalled();
  play();
  await waitFor(() => expect(start).toHaveBeenCalled());
  const oldBell = lastBell;
  fireEvent.click(screen.getByRole("button", { name: "Stop music box" }));
  expect(close).toHaveBeenCalledOnce();
  play();
  oldBell?.onended?.();
  expect(screen.getByRole("button", { name: "Stop music box" })).toBeVisible();
  unmount();
  expect(close).toHaveBeenCalledTimes(2);
});

it("leaves import usable without Web Audio support", () => {
  vi.stubGlobal("AudioContext", undefined);
  render(<MusicBox />);
  expect(screen.queryByRole("button")).toBeNull();
});
