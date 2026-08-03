import RecommendationEngine from "@/lib/recommendations";

describe("RecommendationEngine relief outcomes", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("stores an outcome on the completed session without creating a duplicate", () => {
    const sessionId = RecommendationEngine.recordUsage(
      "physiological-sigh",
      27,
      true,
    );

    expect(RecommendationEngine.updateUsageOutcome(sessionId, "better")).toBe(
      true,
    );
    expect(RecommendationEngine.updateUsageOutcome(sessionId, "a-little")).toBe(
      true,
    );

    expect(RecommendationEngine.getUsageHistory()).toEqual([
      expect.objectContaining({
        id: sessionId,
        toolId: "physiological-sigh",
        completed: true,
        outcome: "a-little",
      }),
    ]);
  });

  it("does not attach relief outcomes to incomplete sessions", () => {
    const sessionId = RecommendationEngine.recordUsage(
      "quick-access",
      12,
      false,
    );

    expect(RecommendationEngine.updateUsageOutcome(sessionId, "better")).toBe(
      false,
    );
    expect(RecommendationEngine.getUsageHistory()[0].outcome).toBeUndefined();
  });

  it("ranks a recently helpful practice above one that did not help", () => {
    const quickSession = RecommendationEngine.recordUsage(
      "quick-access",
      60,
      true,
    );
    RecommendationEngine.updateUsageOutcome(quickSession, "not-yet");

    const sighSession = RecommendationEngine.recordUsage(
      "physiological-sigh",
      27,
      true,
    );
    RecommendationEngine.updateUsageOutcome(sighSession, "better");

    const recommendations = RecommendationEngine.getRecommendations({
      timeOfDay: RecommendationEngine.getTimeOfDay(),
      dayOfWeek: new Date().getDay(),
      recentStress: "high",
      timeAvailable: "quick",
    });

    expect(recommendations.indexOf("physiological-sigh")).toBeLessThan(
      recommendations.indexOf("quick-access"),
    );
  });
});
