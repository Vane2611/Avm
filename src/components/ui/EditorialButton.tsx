import type { ReactNode } from 'react';
import './EditorialButton.css';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'md' | 'sm';

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  className?: string;
}

interface AnchorProps extends BaseProps {
  href: string;
  external?: boolean;
  onClick?: () => void;
}

interface NativeButtonProps extends BaseProps {
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  disabled?: boolean;
}

export type EditorialButtonProps = AnchorProps | NativeButtonProps;

export function EditorialButton(props: EditorialButtonProps) {
  const {
    children,
    variant = 'primary',
    size = 'md',
    iconLeft,
    iconRight,
    className = '',
  } = props;

  const classes = [
    'editorial-btn',
    `editorial-btn--${variant}`,
    `editorial-btn--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {iconLeft ? (
        <span className="editorial-btn__icon" aria-hidden="true">
          {iconLeft}
        </span>
      ) : null}
      <span>{children}</span>
      {iconRight ? (
        <span className="editorial-btn__icon editorial-btn__icon--right" aria-hidden="true">
          {iconRight}
        </span>
      ) : null}
    </>
  );

  if (typeof props.href === 'string') {
    const externalProps = props.external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {};

    return (
      <a
        href={props.href}
        className={classes}
        onClick={props.onClick}
        {...externalProps}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      className={classes}
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {content}
    </button>
  );
}
