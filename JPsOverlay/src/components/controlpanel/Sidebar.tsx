import React from 'react';
import { Box, Button, Typography } from '@mui/material';

import { FaGithub } from "react-icons/fa";
import { MenuTab } from '../../types/menu_tab';

interface SidebarProps {
  page: MenuTab;
  setPage: React.Dispatch<React.SetStateAction<MenuTab>>;
}

export function Sidebar({
  page,
  setPage,
}: SidebarProps): React.JSX.Element {

  const handleSetPage = (newPage: MenuTab) => {
    if (newPage == page) return;
    setPage(newPage)
  }

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', m: 0.7}}>
      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5 }}>
        <Button variant='nav' color={page =="SETUP" ? 'active' : undefined} onClick={() => handleSetPage("SETUP")}>Setup</Button>
        <Button variant='nav' color={page == "MATCH" ? 'active' : undefined} onClick={() => handleSetPage("MATCH")}>Match</Button>
        <Button variant='nav' color={page == "CONTROL" ? 'active' : undefined} onClick={() => handleSetPage("CONTROL")}>Control</Button>
        <Button variant='nav' color={page == "ROSTERS" ? 'active' : undefined} onClick={() => handleSetPage("ROSTERS")}>Rosters</Button>
        <Button variant='nav' color={page == "CASTERS" ? 'active' : undefined} onClick={() => handleSetPage("CASTERS")}>Casters</Button>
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
