import { Monster } from "../../models/interfaces/monster.interface"
import {
    BattleMonsterCard,
    BattleMonsterTitle,
    BattleMonsterImage,
    BattleMonsterDivider,
    BattleMonsterCardWrapper,
    BattleMonsterStatsContainer,
    ProgressBar,
    BattleMonsterStatsLabel
} from "./MonsterBattleCard.styled"

type MonsterCardProps = {
    monster?: Monster | null
    title : string
}

const MonsterBattleCard: React.FC<MonsterCardProps> = ({ title, monster }) => {
    return (
        <BattleMonsterCard centralized>
            <BattleMonsterCardWrapper>
                {monster ? 
                
            <>
                <BattleMonsterImage elevation={5} >
                    <img
                        src={monster.imageUrl}
                        alt={monster.name}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit:'cover'
                        }}
                    />
                </BattleMonsterImage >
                <BattleMonsterTitle>{title!}</BattleMonsterTitle>
                <BattleMonsterDivider />
                <BattleMonsterStatsContainer >
                    {monster && ['hp', 'attack', 'defense', 'speed'].map((stat) => {
                        const label = stat[0].toUpperCase() + stat.slice(1);
                        return (
                            <li key={stat}>
                                <BattleMonsterStatsLabel>
                                    {label}
                                </BattleMonsterStatsLabel>
                            <ProgressBar variant="determinate" value={monster[stat as keyof Monster] as number} />
                        </li>)
                    }
                    )}

                </BattleMonsterStatsContainer>
                    </>
                    :
                                      
                    <div
                        style={{
                            width: '100%',
                            height: '100%',
                            display: "flex",
                            justifyContent: 'center',
                            alignItems:'center'
                        }}
                    >
                        <h2>Pick a Monster to Start a Battle</h2>
                        
                    </div>
                }
            </BattleMonsterCardWrapper>
        </BattleMonsterCard>
    )
}

export { MonsterBattleCard }