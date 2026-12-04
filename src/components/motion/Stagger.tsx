import { Children, isValidElement, type ReactNode } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import { FadeInView } from "./FadeInView";

export interface StaggerProps {
  children: ReactNode;
  /** Delay between consecutive children, in ms. */
  interval?: number;
  /** Delay before the first child. */
  initialDelay?: number;
  /** Children past this index appear together, so long lists never feel slow. */
  maxStaggered?: number;
  itemStyle?: StyleProp<ViewStyle>;
}

/** Fades children in one after another. */
export function Stagger({ children, interval = 60, initialDelay = 0, maxStaggered = 8, itemStyle }: StaggerProps) {
  const items = Children.toArray(children);
  return (
    <>
      {items.map((child, index) => (
        <FadeInView
          key={isValidElement(child) && child.key !== null ? child.key : index}
          delay={initialDelay + Math.min(index, maxStaggered) * interval}
          style={itemStyle}
        >
          {child}
        </FadeInView>
      ))}
    </>
  );
}
