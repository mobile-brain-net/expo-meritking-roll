import { useMemo } from "react";
import { Canvas, Path, Skia } from "@shopify/react-native-skia";

import { rollTheme } from "./theme";

type Props = {
  width?: number;
  height?: number;
};

export function RollCrown({ width = 84, height = 40 }: Props) {
  const crown = useMemo(() => {
    const path = Skia.PathBuilder.Make();
    path.moveTo(0, height);
    path.lineTo(0, height * 0.42);
    path.lineTo(width * 0.18, height * 0.08);
    path.lineTo(width * 0.34, height * 0.48);
    path.lineTo(width * 0.5, 0);
    path.lineTo(width * 0.66, height * 0.48);
    path.lineTo(width * 0.82, height * 0.08);
    path.lineTo(width, height * 0.42);
    path.lineTo(width, height);
    path.close();
    return path.build();
  }, [width, height]);

  const band = useMemo(() => {
    const path = Skia.PathBuilder.Make();
    const top = height * 0.78;
    path.moveTo(0, top);
    path.lineTo(width, top);
    path.lineTo(width, height);
    path.lineTo(0, height);
    path.close();
    return path.build();
  }, [width, height]);

  return (
    <Canvas style={{ width, height }}>
      <Path path={crown} color={rollTheme.gold} />
      <Path path={band} color={rollTheme.goldDeep} />
    </Canvas>
  );
}
