import React from 'react';
import { FoodType } from '../types/pos';

interface FoodTypeMarkProps {
  type: FoodType;
  size?: 'sm' | 'md';
  title?: string;
}

export const FoodTypeMark: React.FC<FoodTypeMarkProps> = ({
  type,
  size = 'md',
  title,
}) => {
  const isVeg = type === 'veg';
  const isEgg = type === 'egg';
  const label =
    title ?? (isVeg ? 'Vegetarian' : isEgg ? 'Egg' : 'Non-Vegetarian');

  return (
    <span
      className={`food-mark ${
        isVeg
          ? 'food-mark--veg'
          : isEgg
            ? 'food-mark--egg'
            : 'food-mark--nonveg'
      } food-mark--${size}`}
      title={label}
      aria-label={label}
    >
      {isVeg || isEgg ? (
        <span className="food-mark__dot" />
      ) : (
        <span className="food-mark__triangle" />
      )}
    </span>
  );
};
