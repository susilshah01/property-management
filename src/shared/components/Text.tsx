import React from 'react';
import { textStyles, textColors, createTextStyle } from '../theme/typography';

interface TextProps {
  variant?: keyof typeof textStyles;
  color?: keyof typeof textColors;
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
  as?: keyof JSX.IntrinsicElements;
}

export const Text: React.FC<TextProps> = ({
  variant = 'body',
  color = 'primary',
  className = '',
  children,
  style = {},
  as: Component = 'span',
  ...props
}) => {
  const textStyle = createTextStyle(variant, color, style);

  return (
    <Component
      className={className}
      style={textStyle}
      {...props}
    >
      {children}
    </Component>
  );
};

// Pre-configured text components for common use cases
export const Heading1: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="h1" as="h1" {...props} />
);

export const Heading2: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="h2" as="h2" {...props} />
);

export const Heading3: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="h3" as="h3" {...props} />
);

export const Heading4: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="h4" as="h4" {...props} />
);

export const Heading5: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="h5" as="h5" {...props} />
);

export const Heading6: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="h6" as="h6" {...props} />
);

export const Body: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="body" as="p" {...props} />
);

export const BodySmall: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="bodySmall" as="span" {...props} />
);

export const BodyLarge: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="bodyLarge" as="p" {...props} />
);

export const Label: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="label" as="label" {...props} />
);

export const Caption: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="caption" as="span" {...props} />
);

export const CardTitle: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="cardTitle" as="h3" {...props} />
);

export const CardSubtitle: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="cardSubtitle" as="p" {...props} />
);

export const StatValue: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="statValue" as="div" {...props} />
);

export const StatLabel: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Text variant="statLabel" as="div" {...props} />
);
