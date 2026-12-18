import type { Options, Coordinate } from "@/shared/lib/the-fly-game";
import { useLocalStorage, StorageSerializers } from "@vueuse/core";

export default () => {
  const options = useLocalStorage<Options>(
    `options`,
    {},
    {
      serializer: StorageSerializers.object,
    }
  );
  return { options };
};
