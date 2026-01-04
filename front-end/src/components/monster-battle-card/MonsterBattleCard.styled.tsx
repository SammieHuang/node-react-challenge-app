import styled from "@emotion/styled"
import { Card, LinearProgress, linearProgressClasses, Typography,Paper,Divider, Box } from "@mui/material"
import { colors } from "../../constants/colors"

export const BattleMonsterCard = styled(Card, { shouldForwardProp: (prop) => prop !== "centralized" })<{ centralized?: boolean; }>(({ centralized }) => ({
    width: 'calc(307px - 22px)',
    height: '415px',
    background: colors.white,
    boxShadow: '-2px 3px 10px rgba(0, 0, 0, 0.25)',
    borderRadius: '7px',
    display: centralized ? 'flex' : 'auto',
    alignItems: centralized ? 'center' : 'auto',
    justifyContent: centralized ? 'center' : 'auto',
    flexDirection: 'column',
    boxSizing: 'border-box',
    padding:'7px'
}))
  
export const BattleMonsterTitle = styled(Typography)(() => ({
    fontFamily: 'Roboto',
    fontStyle: 'normal',
    fontWeight: '400',
    fontSize: '25px',
    color: colors.black,
}))

export const ProgressBar = styled(LinearProgress)(() => ({
    height: 8,
    borderRadius: 15,
    [`&.${linearProgressClasses.colorPrimary}`]: {
        backgroundColor: colors.progressBarBackground,
    },
    [`& .${linearProgressClasses.bar}`]: {
        borderRadius: 15,
        backgroundColor: colors.progressColor,
    },
    width: '100%',
    marginTop: '5px'
}));

export const BattleMonsterImage = styled(Paper)(() => ({
    height: '200px',
    width: '100%',
    borderRadius: '7px',
    overflow:'hidden'
}))

export const BattleMonsterDivider = styled(Divider)(() => ({
    width: '100%',
}))

export const BattleMonsterCardWrapper = styled(Box)(() => ({
    background: colors.white,
    display: 'flex',
    alignItems: 'start',
    justifyContent: 'start',
    flexDirection: 'column',
    gap: '3px',
    height: '100%',
    width:'100%'
}))

export const BattleMonsterStatsContainer = styled(Box)(() => ({
    width:'100%',
    background: colors.white,
    display: 'flex',
    alignItems: 'start',
    justifyContent: 'start',
    flexDirection: 'column',
    '& li': {
        listStyle: 'none',
        width: '100%',
        margin: 0,
        padding: 0,
        marginBottom: '5px',
    },
}))

export const BattleMonsterStatsLabel = styled(Typography)(() => ({
    fontFamily: 'Roboto',
    fontStyle: 'normal',
    fontWeight: '400',
    fontSize: '12px',
    color: colors.black,
}))