import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useCompletedModules() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint[]>({
    queryKey: ["completedModules"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCompletedModules();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useModuleNotes(moduleId: number) {
  const { actor, isFetching } = useActor();
  return useQuery<string>({
    queryKey: ["moduleNotes", moduleId],
    queryFn: async () => {
      if (!actor) return "";
      return actor.getModuleNotes(BigInt(moduleId));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsModuleComplete(moduleId: number) {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["moduleComplete", moduleId],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isModuleComplete(BigInt(moduleId));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveModuleNotes() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      moduleId,
      notes,
    }: { moduleId: number; notes: string }) => {
      if (!actor) return;
      return actor.saveModuleNotes(BigInt(moduleId), notes);
    },
    onSuccess: (_data, { moduleId }) => {
      queryClient.invalidateQueries({ queryKey: ["moduleNotes", moduleId] });
    },
  });
}

export function useMarkModuleComplete() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (moduleId: number) => {
      if (!actor) return;
      return actor.markModuleComplete(BigInt(moduleId));
    },
    onSuccess: (_data, moduleId) => {
      queryClient.invalidateQueries({ queryKey: ["completedModules"] });
      queryClient.invalidateQueries({ queryKey: ["moduleComplete", moduleId] });
    },
  });
}
