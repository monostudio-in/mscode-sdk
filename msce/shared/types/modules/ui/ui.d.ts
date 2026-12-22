// types/modules/ui/ui.d.ts

declare module '@mscode/api' {
  export type IconName = string;

  export interface CollapsibleProps {
    title: string | import('react').ReactNode;
    defaultExpanded?: boolean;
    expanded?: boolean;
    onToggle?: (expanded: boolean) => void;
    isCollapsible?: boolean;
    iconExpanded?: string | import('react').ReactNode;
    iconCollapsed?: string | import('react').ReactNode;
    hideIcon?: boolean;
    fillHeight?: boolean;
    constrainHeight?: boolean;
    showGuideLine?: boolean;
    makeSticky?: boolean;
    stickyTop?: number;
    stickyZIndex?: number;
    stickyLeft?: number | string;
    style?: import('react').CSSProperties;
    headerStyle?: import('react').CSSProperties;
    titleStyle?: import('react').CSSProperties;
    children: import('react').ReactNode;
    actions?: unknown[] | (() => unknown[]);
    actionMenuId?: string;
    maxOverflow?: number;
    rightActions?: import('react').ReactNode;
    onHeaderClick?: (e: unknown) => void;
    onHeaderContextMenu?: (e: unknown) => void;
  }

  export interface ButtonSplitProps
    extends Omit<import('react').ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
    icon?: import('react').ReactNode;
    iconPosition?: 'left' | 'right';
    label?: import('react').ReactNode;
    className?: string;
    style?: import('react').CSSProperties;
    loading?: boolean;
  }

  export interface ButtonProps extends import('react').ButtonHTMLAttributes<HTMLButtonElement> {
    children?: import('react').ReactNode;
    variant?: 'type1' | 'type2' | 'ghost' | 'danger';
    icon?: import('react').ReactNode;
    iconPosition?: 'left' | 'right';
    fullWidth?: boolean;
    narrow?: boolean;
    iconOnly?: boolean;
    radius?: string;
    customStyle?: import('react').CSSProperties;
    loading?: boolean;
    loadingSize?: number;
    disableFeedback?: boolean;
    splits?: ButtonSplitProps[];
    splitRatios?: number[];
    splitGap?: string | number;
  }

  export interface SplitButtonOption {
    label: string;
    onClick: () => void;
    disabled?: boolean;
  }

  export interface SplitButtonProps {
    label: string;
    onClick: () => void;
    options: SplitButtonOption[];
    disabled?: boolean;
    fullWidth?: boolean;
    style?: import('react').CSSProperties;
    className?: string;
  }

  export interface IconProps {
    name: IconName | string;
    size?: number;
    color?: string;
    className?: string;
    onClick?: (e: import('react').MouseEvent<HTMLElement>) => void;
    style?: import('react').CSSProperties;
    title?: string;
  }

  export interface InputBoxProps {
    value: string;
    onChange: (val: string) => void;
    placeholder?: string;
    type?: string;
    autoFocus?: boolean;
    onKeyDown?: (e: import('react').KeyboardEvent<HTMLInputElement>) => void;
    disabled?: boolean;
    className?: string;
    leftOutsideIcon?: import('react').ReactNode;
    leftInsideIcon?: import('react').ReactNode;
    rightInsideIcons?: import('react').ReactNode;
    rightOutsideIcons?: import('react').ReactNode;
    leftIcon?: import('react').ReactNode;
    insideIcons?: import('react').ReactNode;
    outsideIcons?: import('react').ReactNode;
  }

  export interface ModalProps {
    isOpen: boolean;
    title: string;
    iconName?: IconName | string;
    onClose: () => void;
    children: import('react').ReactNode;
    headerActions?: import('react').ReactNode;
    footerActions?: import('react').ReactNode;
    type?: 'modal' | 'page';
    size?: 'auto' | 'large' | 'fullscreen';
    closeOnBackdrop?: boolean;
    closeOnEscape?: boolean;
    hideCloseButton?: boolean;
    className?: string;
    bodyClassName?: string;
  }

  export interface SelectOption {
    value: string;
    label: string;
    description?: string;
    leftIcon?: import('react').ReactNode;
    rightIcon?: import('react').ReactNode;
    disabled?: boolean;
    strikethrough?: boolean;
  }

  export interface SelectProps {
    options: SelectOption[];
    value: string;
    onChange: (value: string) => void;
    style?: import('react').CSSProperties;
    className?: string;
    wrapOptions?: boolean;
    placement?: 'top' | 'bottom';
    disabled?: boolean;
    portal?: boolean;
    compact?: boolean;
    ariaLabel?: string;
  }

  export interface RichTextProps {
    text?: string;
    onLinkClick?: (target: string) => void;
    className?: string;
    enableCodeCopy?: boolean;
  }

  export interface MSCodeUIComponents {
    Collapsible: import('react').FC<CollapsibleProps>;
    Button: import('react').FC<ButtonProps>;
    SplitButton: import('react').FC<SplitButtonProps>;
    Icon: import('react').FC<IconProps>;
    InputBox: import('react').FC<InputBoxProps>;
    Modal: import('react').FC<ModalProps>;
    Select: import('react').FC<SelectProps>;
    RichText: import('react').FC<RichTextProps>;
    ColorPicker: import('react').ComponentType<Record<string, unknown>>;
    SuggestPalette: import('react').ComponentType<Record<string, unknown>>;
    SidebarActions: import('react').ComponentType<Record<string, unknown>>;
    SidebarHeader: import('react').ComponentType<Record<string, unknown>>;
  }

  export namespace ui {
    export const components: MSCodeUIComponents;
  }
}

declare module '@mscode/ui' {
  import type { MSCodeUIComponents } from '@mscode/api';

  /**
   * Runtime matches `mscode.ui` (`{ components: { Button, Modal, Collapsible, ... } }`).
   */
  export const components: MSCodeUIComponents;
}