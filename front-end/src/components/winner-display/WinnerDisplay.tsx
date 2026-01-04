import { WinnerDisplayContainer, WinnerText } from "./WinnerDisplay.styled"

type Props = {
    text?: string;
}

const WinnerDisplay: React.FC<Props> = ({ text }) => (
    <WinnerDisplayContainer>
        <WinnerText>
            {
                text ? `${text} wins!`
                    :
                'Click Start Battle to find the winner!'
            }
        </WinnerText>
    </WinnerDisplayContainer>
)

export { WinnerDisplay }