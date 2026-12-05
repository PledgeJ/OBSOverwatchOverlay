import React from 'react';

import { invoke } from '@tauri-apps/api/core';
import { Caster, CasterPayload } from '../../../../types';
import { Box } from '@mui/material';
import { AddSection } from '../../AddSection';
import { CasterConfig } from './CasterConfig';

interface CasterProps {
  casterData: CasterPayload | null
}

export function Casters({
  casterData,
}: CasterProps): React.JSX.Element {
  if (casterData == null) {casterData = {casters: []}}

  const updateCaster = async (updatedCasters: Caster[]) => {
    try {
      const newPayload: CasterPayload = {
        ...casterData,
        casters: [...updatedCasters]
      };

      await invoke('set_casters', { payload: newPayload });
    } catch (err) {
      console.error('Failed to add caster:', err);
    }
  }

  const changeName = async (name: string, index: number) => {
    if (!casterData) return;

    const updatedCasters = casterData.casters.map((c, i) => {
      if (i == index) {
        return { ...c, name: name }
      }
      return c
    })

    updateCaster(updatedCasters)
  }

  const changeHandle = async (handle: string, index: number) => {
    if (!casterData) return;

    const updatedCasters = casterData.casters.map((c, i) => {
      if (i == index) {
        return { ...c, handle: handle }
      }
      return c
    })

    updateCaster(updatedCasters)
  }

  const changeUrl = async (url: string, index: number) => {
    if (!casterData) return;

    const updatedCasters = casterData.casters.map((c, i) => {
      if (i == index) {
        return { ...c, camera: {...c.camera, camera_source_url: url} }
      }
      return c
    })

    updateCaster(updatedCasters)
  }

  const changeImg = async (img: string, index: number) => {
    if (!casterData) return;

    const updatedCasters = casterData.casters.map((c, i) => {
      if (i == index) {
        return { ...c, camera: {...c.camera, camera_image_url: img} }
      }
      return c
    })

    updateCaster(updatedCasters)
  }

  const handleAdd = async () => {
    if (!casterData) return;
    if (casterData.casters.length >= 6) return;

    const updatedCasters = [...casterData.casters, {name: "", handle: "", camera: {camera_image_url: '', camera_source_url: ''}}]

    updateCaster(updatedCasters)
  };

  const handleRemove = async (index: number) => {
    if (!casterData) return;

    const updatedCasters = casterData.casters.filter((_, i) => i !== index)

    updateCaster(updatedCasters)
  };

  return (
    <Box sx={{ 
      display: 'grid', m: 2,
      gridTemplateColumns: 'repeat(2, 1fr)', gridTemplateRows: 'repeat(3, 214px)', gap: 3, 
    }}>
      {casterData.casters.map((caster, index) => (
        <Box key={index} sx={{width: '100%', height: '100%' }}>
          <CasterConfig 
            caster={caster} i={index} 
            nameChange={changeName} handleChange={changeHandle}
            urlChange={changeUrl} imageChange={changeImg}
            onRemove={handleRemove}
          />
        </Box>
      ))}
      {casterData.casters.length !== 6 && <AddSection onClick={handleAdd}/>}
    </Box>
  )
}