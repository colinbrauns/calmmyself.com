"use client";

import { useCallback, useEffect, useRef } from "react";
import RecommendationEngine, {
  type ReliefOutcome,
} from "@/lib/recommendations";

export function useReliefSession(toolId: string) {
  const startedAtRef = useRef<number | null>(null);
  const recordedSessionIdRef = useRef<string | null>(null);

  const recordCurrentSession = useCallback(
    (completed: boolean) => {
      if (startedAtRef.current === null) {
        return recordedSessionIdRef.current;
      }

      const duration = Math.max(
        0,
        Math.floor((Date.now() - startedAtRef.current) / 1000),
      );
      const sessionId = RecommendationEngine.recordUsage(
        toolId,
        duration,
        completed,
      );

      startedAtRef.current = null;
      recordedSessionIdRef.current = sessionId;
      return sessionId;
    },
    [toolId],
  );

  const startSession = useCallback(() => {
    if (startedAtRef.current !== null) {
      recordCurrentSession(false);
    }

    startedAtRef.current = Date.now();
    recordedSessionIdRef.current = null;
  }, [recordCurrentSession]);

  const completeSession = useCallback(
    () => recordCurrentSession(true),
    [recordCurrentSession],
  );

  const abandonSession = useCallback(
    () => recordCurrentSession(false),
    [recordCurrentSession],
  );

  const rateSession = useCallback((outcome: ReliefOutcome) => {
    const sessionId = recordedSessionIdRef.current;
    if (!sessionId) return false;
    return RecommendationEngine.updateUsageOutcome(sessionId, outcome);
  }, []);

  useEffect(() => {
    return () => {
      if (startedAtRef.current !== null) {
        recordCurrentSession(false);
      }
    };
  }, [recordCurrentSession]);

  return {
    startSession,
    completeSession,
    abandonSession,
    rateSession,
  };
}
