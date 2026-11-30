import type { SVGProps } from 'react';
import type { IconName } from '../types';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName;
}

/** Иконка из спрайта. Спрайт (`<MGSprite />`) должен быть на странице один раз. */
export function Icon({ name, className, ...rest }: IconProps) {
  return (
    <svg className={className ? `mg-ic ${className}` : 'mg-ic'} aria-hidden="true" {...rest}>
      <use href={`#i-${name}`} />
    </svg>
  );
}
