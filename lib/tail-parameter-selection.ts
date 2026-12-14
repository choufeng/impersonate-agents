export type KeyedParameter = { id: string; key: string };

export const selectTailParameter = (
  currentIds: string[],
  allParams: KeyedParameter[],
  newId: string,
): string[] => {
  const next = allParams.find((p) => p.id === newId);
  if (!next) return currentIds;
  const sameKeyIndex = currentIds.findIndex(
    (id) => allParams.find((p) => p.id === id)?.key === next.key,
  );
  if (sameKeyIndex === -1) return [...currentIds, newId];
  return currentIds.map((id, i) => (i === sameKeyIndex ? newId : id));
};
