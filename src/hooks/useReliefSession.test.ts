import { act, renderHook } from "@testing-library/react";
import { useReliefSession } from "@/hooks/useReliefSession";
import RecommendationEngine from "@/lib/recommendations";

describe("useReliefSession", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("records completion once and updates the same session outcome", () => {
    const now = jest.spyOn(Date, "now").mockReturnValue(1_000);
    const { result, unmount } = renderHook(() =>
      useReliefSession("physiological-sigh"),
    );

    act(() => result.current.startSession());
    now.mockReturnValue(28_000);

    act(() => {
      result.current.completeSession();
      result.current.completeSession();
    });
    act(() => {
      result.current.rateSession("better");
      result.current.rateSession("a-little");
    });
    unmount();

    expect(RecommendationEngine.getUsageHistory()).toEqual([
      expect.objectContaining({
        toolId: "physiological-sigh",
        duration: 27,
        completed: true,
        outcome: "a-little",
      }),
    ]);
  });

  it("records an active session as incomplete when the practice is left", () => {
    const now = jest.spyOn(Date, "now").mockReturnValue(1_000);
    const { result, unmount } = renderHook(() =>
      useReliefSession("quick-access"),
    );

    act(() => result.current.startSession());
    now.mockReturnValue(13_000);
    unmount();

    expect(RecommendationEngine.getUsageHistory()).toEqual([
      expect.objectContaining({
        toolId: "quick-access",
        duration: 12,
        completed: false,
      }),
    ]);
  });
});
