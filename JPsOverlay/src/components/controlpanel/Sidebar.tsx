import React from 'react';
import { SupportedGame } from '../../types';
import { Box, Button, Typography } from '@mui/material';

import { FaGithub } from "react-icons/fa";

interface SidebarProps {
  page: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
}

export function Sidebar({
  page,
  setPage,
}: SidebarProps): React.JSX.Element {

  const handleSetPage = (newPage: number) => {
    if (newPage == page) return;
    setPage(newPage)
  }

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', m: 0.7}}>
      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5 }}>
        <Button variant='nav' color={page == 0 ? 'active' : undefined} onClick={() => handleSetPage(0)}>Setup</Button>
        <Button variant='nav' color={page == 1 ? 'active' : undefined} onClick={() => handleSetPage(1)}>Match</Button>
        <Button variant='nav' color={page == 2 ? 'active' : undefined} onClick={() => handleSetPage(2)}>Rosters</Button>
        <Button variant='nav' color={page == 3 ? 'active' : undefined} onClick={() => handleSetPage(3)}>Colours</Button>
        <Button variant='nav' color={page == 4 ? 'active' : undefined} onClick={() => handleSetPage(4)}>Control</Button>
        <Button variant='nav' color={page == 5 ? 'active' : undefined} onClick={() => handleSetPage(5)}>Casters</Button>
      </Box>

      <Box 
        component="a"
        href="https://github.com/PledgeJ"
        target="_blank"
        rel="noopener noreferrer"
        sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 0.7, color: 'var(--colour-text-main)',
          '&:hover': {
            color: '#5266a1',
          },
        }}
      >
        <FaGithub />
        <Typography>Github</Typography>
      </Box>
    </Box>
  )
}
