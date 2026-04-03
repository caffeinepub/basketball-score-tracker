import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Game } from "../backend.d";
import { useActor } from "./useActor";

export function useGetCurrentGame() {
  const { actor, isFetching } = useActor();
  return useQuery<Game | null>({
    queryKey: ["currentGame"],
    queryFn: async () => {
      if (!actor) return null;
      const result = await actor.getCurrentGame();
      return result;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetGameHistory() {
  const { actor, isFetching } = useActor();
  return useQuery<Game[]>({
    queryKey: ["gameHistory"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getGameHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateGame() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      homeTeam,
      awayTeam,
    }: { homeTeam: string; awayTeam: string }) => {
      if (!actor) throw new Error("No actor");
      await actor.createGame(homeTeam, awayTeam);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["currentGame"] });
    },
  });
}

export function useLogScore() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ team, points }: { team: string; points: number }) => {
      if (!actor) throw new Error("No actor");
      await actor.logScore(team, BigInt(points));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["currentGame"] });
    },
  });
}

export function useUndoLastScore() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      await actor.undoLastScore();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["currentGame"] });
    },
  });
}

export function useResetGame() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      await actor.resetGame();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["currentGame"] });
    },
  });
}

export function useSaveGame() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      await actor.saveGame();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["currentGame"] });
      qc.invalidateQueries({ queryKey: ["gameHistory"] });
    },
  });
}

export function useUpdateTeamNames() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      homeTeam,
      awayTeam,
    }: { homeTeam: string; awayTeam: string }) => {
      if (!actor) throw new Error("No actor");
      await actor.updateTeamNames(homeTeam, awayTeam);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["currentGame"] });
    },
  });
}
