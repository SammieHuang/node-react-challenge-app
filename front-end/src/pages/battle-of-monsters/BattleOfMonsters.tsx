import { useState, useEffect } from "react"
import { useSelector } from "react-redux"
import { useAppDispatch } from "../../app/hooks"
import { MonsterBattleCard } from "../../components/monster-battle-card/MonsterBattleCard"
import { MonstersList } from "../../components/monsters-list/MonstersList"
import { Title } from "../../components/title/Title"
import { fetchMonstersData } from "../../reducers/monsters/monsters.actions"
import { startBattle, resetBattle } from "../../reducers/battles/battle.action"
import { selectMonsters, selectSelectedMonster } from "../../reducers/monsters/monsters.selectors"
import { BattleSection, PageContainer, StartBattleButton } from "./BattleOfMonsters.styled";
import { WinnerDisplay } from "../../components/winner-display/WinnerDisplay";
import type { Monster } from "../../models/interfaces/monster.interface"

const BattleOfMonsters = () => {
    const [winner, setWinner] = useState<string | undefined>()

    const dispatch = useAppDispatch()

    const monsters = useSelector(selectMonsters)
    const playerMonsters = monsters.slice(0,5 )
    const computerMonster = monsters[5]
    
    const selectedMonster = useSelector(selectSelectedMonster)

    useEffect(() => {
        dispatch(fetchMonstersData())
    }, [dispatch]);

    useEffect(() => {
        setWinner('')
    },[selectedMonster])

    const handleStartBattleClick = async () => {
        if (computerMonster && selectedMonster) {
            dispatch(startBattle({ monsterAId: computerMonster.id, monsterBId: selectedMonster.id }))
            .unwrap()
            .then((result) => {
                const winnerId = result.winner;
                const winnedMonster = [selectedMonster, computerMonster].filter(monster => monster.id === winnerId)[0]
                
                setWinner(winnedMonster.name)
            })
            .catch((error) => {
                console.error(error)
            })
       }
    }

    return (
        <PageContainer>
            <Title>Battle of Monsters</Title>
            <MonstersList monsters={playerMonsters} />
            <WinnerDisplay text={winner} />
            <BattleSection>
                <MonsterBattleCard title={selectedMonster?.name || "Player"} monster={selectedMonster}></MonsterBattleCard>
                <StartBattleButton data-testid="start-battle-button"  disabled={selectedMonster === null} onClick={handleStartBattleClick}>Start Battle</StartBattleButton>
                <MonsterBattleCard title={computerMonster?.name || "Computer"} monster={computerMonster}></MonsterBattleCard>
            </BattleSection>
        </PageContainer>
    )
}

export { BattleOfMonsters }