import styled from 'styled-components';
import { ReactComponent as Male } from '../assets/genders/male.svg';
import { ReactComponent as Female } from '../assets/genders/female.svg';
import { ReactComponent as Genderless } from '../assets/genders/genderless.svg';

// TODO: Refactor the Card component
const GENDER_ICONS = {
  male: <Male width={20} height={20} fill="#33b3c8" />,
  female: <Female width={24} height={24} fill="pink" />,
  genderless: <Genderless width={24} height={24} fill="#999" />,
  unknown: <Genderless width={24} height={24} fill="#999" />
};

const STATUS_COLORS = {
  Alive: '#83bf46',
  Dead: '#ff5152',
  unknown: '#968c9d'
};

/* eslint-disable react/jsx-no-bind */
export function Card({ character, onClickHandler }) {
  const { status, name, species, type, gender, image } = character;

  return (
    <StyledCard onClick={() => onClickHandler(character)}>
      <CardImg src={image} alt={name} />
      <CardInfo>
        <CardTitle name={name} gender={gender} />
        <CardStatus status={status} species={species} type={type} />
      </CardInfo>
    </StyledCard>
  );
}

export const CardTitle = ({ name, gender, className }) => (
  <CardTitleContainer className={className}>
    <StyledCardTitle className="card-title">{name}</StyledCardTitle>
    <IconContainer>{GENDER_ICONS[gender?.toLowerCase()]}</IconContainer>
  </CardTitleContainer>
);

export const CardStatus = ({ status, species, type, className }) => (
  <CardStatusContainer className={className}>
    <StyledCardStatus status={status}>{status}</StyledCardStatus>
    &nbsp;- {species}
    {type && <CardType>{type}</CardType>}
  </CardStatusContainer>
);

const CardStatusContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
`;
const IconContainer = styled.div`
  display: flex;
`;
const CardTitleContainer = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 10px;
`;
const CardImg = styled.img`
  border-radius: 10px 10px 0 0;
`;
const CardInfo = styled.div`
  display: flex;
  flex-direction: column;
  color: #fff;
  padding: 20px;
`;

const StyledCardStatus = styled.span`
  display: flex;
  align-items: center;
  &::before {
    content: '';
    display: block;
    margin-right: 8px;
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background-color: ${(p) =>
      STATUS_COLORS[p.status] || STATUS_COLORS.unknown};
  }
`;

const CardType = styled.p`
  margin-top: 10px;
  width: 100%;
  color: #999;
  font-size: 14px;
`;

const StyledCardTitle = styled.h2`
  margin-right: 8px;
  transition: color 0.3s;
  font-size: 24px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const StyledCard = styled.div`
  display: flex;
  width: 100%;
  max-width: 400px;
  flex-direction: column;
  background: #263750;
  border-radius: 10px;
  transition: 0.3s;
  &:hover {
    cursor: pointer;
    transform: scale(1.01);
    box-shadow: 5px 5px 8px rgba(0, 0, 0, 0.2);
  }
  &:hover .card-title {
    color: #83bf46;
  }
`;
