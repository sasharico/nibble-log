import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-dm-sans font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-sage text-white shadow-btn hover:bg-hunter active:scale-95',
        destructive: 'bg-brick text-white shadow-btn hover:bg-red-700 active:scale-95',
        outline: 'border-2 border-sage text-hunter bg-transparent hover:bg-sage hover:text-white active:scale-95',
        ghost: 'text-hunter hover:bg-champagne-dark active:scale-95',
        link: 'text-sage underline-offset-4 hover:underline',
      },
      size: {
        sm: 'h-8 rounded-full px-4 text-sm',
        md: 'h-10 rounded-full px-5 text-sm',
        lg: 'h-12 rounded-full px-7 text-base',
        icon: 'h-9 w-9 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
