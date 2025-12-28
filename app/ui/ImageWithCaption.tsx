'use client';

import { Box, Typography, IconButton, SxProps, Theme } from '@mui/material';
import { ReactNode } from 'react';

export interface ImageWithCaptionProps {
  src: string;
  alt: string;
  /**
   * Title text displayed at the top of the image
   */
  title?: string;
  /**
   * Caption text displayed at the bottom of the image
   */
  caption?: string;
  /**
   * Icon to display as a button in the top-right corner (e.g., <WhatshotIcon />)
   */
  topActionIcon?: ReactNode;
  /**
   * Icon to display as a button in the bottom-right corner (e.g., <LaunchIcon />)
   */
  bottomActionIcon?: ReactNode;
  /**
   * Click handler for the top action button
   */
  onTopActionClick?: () => void;
  /**
   * Click handler for the bottom action button
   */
  onBottomActionClick?: () => void;
  /**
   * Height of the image in pixels. Defaults to 400.
   */
  height?: number | string;
  /**
   * Width of the container. Defaults to '100%'.
   */
  width?: number | string;
  /**
   * Background color of the overlay. Defaults to semi-transparent black.
   */
  overlayBgColor?: string;
  /**
   * Text color. Defaults to 'white'.
   */
  textColor?: string;
  /**
   * Typography variant for title. Defaults to 'subtitle2'.
   */
  titleVariant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body1' | 'body2' | 'caption' | 'subtitle1' | 'subtitle2';
  /**
   * Typography variant for caption. Defaults to 'subtitle2'.
   */
  captionVariant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body1' | 'body2' | 'caption' | 'subtitle1' | 'subtitle2';
  /**
   * Optional sx props for the container
   */
  sx?: SxProps<Theme>;
  /**
   * Optional sx props for the image
   */
  imageSx?: SxProps<Theme>;
  /**
   * Optional sx props for overlay boxes
   */
  overlaySx?: SxProps<Theme>;
}

export default function ImageWithCaption({
  src,
  alt,
  title,
  caption,
  topActionIcon,
  bottomActionIcon,
  onTopActionClick,
  onBottomActionClick,
  height = 400,
  width = '100%',
  overlayBgColor = 'rgba(0, 0, 0, 0.5)',
  textColor = 'white',
  titleVariant = 'subtitle2',
  captionVariant = 'subtitle2',
  sx,
  imageSx,
  overlaySx,
}: ImageWithCaptionProps) {
  return (
    <Box
      sx={{
        position: 'relative',
        width,
        overflow: 'hidden',
        ...sx,
      }}
    >
      <Box
        component="img"
        src={src}
        alt={alt}
        sx={{
          width: '100%',
          height,
          objectFit: 'cover',
          display: 'block',
          ...imageSx,
        }}
      />

      {/* Top overlay with title and action button */}
      {(title || topActionIcon) && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            bgcolor: overlayBgColor,
            py: 1,
            px: 2,
            ...overlaySx,
          }}
        >
          <Typography variant={titleVariant} color={textColor}>
            {title}
          </Typography>
          {topActionIcon && (
            <IconButton
              size="small"
              onClick={onTopActionClick}
              sx={{ color: textColor }}
            >
              {topActionIcon}
            </IconButton>
          )}
        </Box>
      )}

      {/* Bottom overlay with caption and action button */}
      {(caption || bottomActionIcon) && (
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            bgcolor: overlayBgColor,
            py: 1,
            px: 2,
            ...overlaySx,
          }}
        >
          <Typography variant={captionVariant} color={textColor}>
            {caption}
          </Typography>
          {bottomActionIcon && (
            <IconButton
              size="small"
              onClick={onBottomActionClick}
              sx={{ color: textColor }}
            >
              {bottomActionIcon}
            </IconButton>
          )}
        </Box>
      )}
    </Box>
  );
}
