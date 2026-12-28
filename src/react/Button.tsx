import React from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'icon';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
  sm: '!px-3 !py-1.5 !text-xs',
  md: '',
  lg: '!px-5 !py-3 !text-[0.95rem]',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) => {
  if (variant === 'icon') {
    return <button type={type} className={`metro-btn-icon ${className}`} {...props} />;
  }
  return (
    <button
      type={type}
      className={`metro-btn metro-btn-${variant} ${sizeClasses[size]} ${className}`}
      {...props}
    />
  );
};
