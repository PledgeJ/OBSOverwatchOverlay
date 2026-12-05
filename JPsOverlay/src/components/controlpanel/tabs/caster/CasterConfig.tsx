import { Box, Button, IconButton, Typography } from '@mui/material';
import React from 'react';
import { open } from '@tauri-apps/plugin-dialog';
import { convertFileSrc } from '@tauri-apps/api/core';
import { Caster } from '../../../../types';
import { UserInput } from '../../UserInput';

import { ImCross } from "react-icons/im";

interface Props {
  caster: Caster
  i: number;
  nameChange: (name: string, index: number) => void
  handleChange: (handle: string, index: number) => void
  urlChange: (url: string, index: number) => void
  imageChange: (path: string, index: number) => void
  onRemove: (index: number) => void
}

function Preview({ imagePath, url }: { imagePath?: string | null, url: string }) {
  let convertedImagePath = ""
  if (imagePath) {
    const rawPath = imagePath
    convertedImagePath = convertFileSrc(rawPath)
  }

  return (
    <Box
      sx={{
        width: '48%', flexShrink: 0, aspectRatio: '16/9',
        borderRadius: '7px', overflowX: 'hidden', height: '100%',
        border: `${imagePath || url ? 'solid' : 'dashed'} 1px var(--colour-text-main)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      {imagePath ? (
        <img
          src={convertedImagePath}
          alt="Caster"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : url ? (
        <iframe
          src={url}
          allow="autoplay; fullscreen; picture-in-picture"
          style={{ width: '100%', height: '100%', border: 'none' }}
        />
      ) : (
        <Typography variant="caption">No camera or image</Typography>
      )}
    </Box>
  );
}

export function CasterConfig({
  caster, 
  nameChange, handleChange, 
  urlChange, imageChange, 
  i, onRemove
}: Props): React.JSX.Element {
  const browse = async () => {
    const selected = await open({
      multiple: false,
      directory: false,
      filters: [{ name: 'Images', extensions: ['png', 'jpg', 'jpeg', 'webp', 'gif'] }],
    });
    if (typeof selected === 'string') imageChange(selected, i);
  };

  return (
    <Box sx={{
      border: 'solid 1.5px var(--colour-text-main)', borderRadius: 3, position: 'relative',
      p: 1.5, display: 'flex', flexDirection: 'column', gap: 1.5,
    }}>
      <Box sx={{ display: 'flex', gap: 1.5 }}>
        <Preview imagePath={caster.camera.camera_image_url} url={caster.camera.camera_source_url} />

        <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
          <UserInput label="Name" value={caster.name} onChange={(value) => nameChange(value, i)} width={215}/>
          <UserInput label="Handle" value={caster.handle} onChange={(value) => handleChange(value, i)} width={215}/>
        </Box>
      </Box>

      <Box sx={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2}}>
        <UserInput label="VDO.ninja URL" value={caster.camera.camera_source_url} onChange={(value) => urlChange(value, i)} width={245} maxLength={500}/>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button size="small" variant="scene" onClick={browse}>
            BROWSE IMAGE
          </Button>
          <Button
            size="small" variant="scene" color={caster.camera.camera_image_url ? 'live' : undefined}
            disabled={!(caster.camera.camera_image_url)}
            onClick={() => imageChange("", i)}
          >
            Clear IMAGE
          </Button>
        </Box>
      </Box>

      <IconButton
        aria-label="Remove caster"
        onClick={() => onRemove(i)}
        size="small"
        sx={{
          position: 'absolute', top: -12, right: -12,
          width: 24, height: 24, fontSize: 14,
          bgcolor: 'var(--colour-background, #0f1117)',
          border: 'solid 1.5px var(--colour-text-main)',
          color: 'var(--colour-text-main)',
          '&:hover': { bgcolor: 'error.main', borderColor: 'error.main', color: '#fff' },
        }}
      >
        <ImCross/>
      </IconButton>

    </Box>
  );
}