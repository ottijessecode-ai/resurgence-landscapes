'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    'relative inline-flex items-center justify-center rounded-full btn-text transition-all duration-500 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-mist-mid',
                    variant === 'primary' && [
                        'px-8 py-3.5 text-white bg-mist-dark border border-mist-dark/50',
                        'hover:bg-mist-deep hover:shadow-[0_0_24px_rgba(82,121,111,0.4)] hover:scale-[1.03]',
                    ],
                    variant === 'secondary' && [
                        'px-8 py-3.5 text-mist-light bg-transparent border border-mist-light/20',
                        'hover:border-mist-light/60 hover:bg-mist-light/5 hover:scale-[1.02]',
                    ],
                    variant === 'ghost' && [
                        'px-5 py-2 text-mist-light/65 hover:text-mist-light',
                    ],
                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = 'Button';

export { Button };
