/* eslint-disable import/no-unused-modules */
import { useState, useEffect, useRef, useCallback } from 'react';
import styled, { css } from 'styled-components';
import { useData } from '../providers';

const STATUS_OPTIONS = ['Alive', 'Dead', 'unknown'];
const GENDER_OPTIONS = ['Female', 'Male', 'Genderless', 'unknown'];
const SPECIES_OPTIONS = [
  'Human',
  'Alien',
  'Humanoid',
  'Poopybutthole',
  'Mythological Creature',
  'Robot',
  'Cronenberg',
  'Disease',
  'Animal',
  'Vampire',
  'unknown'
];

const THEME = {
  mainBg: '#263750',
  activeBg: '#334466',
  accentGreen: '#83bf46',
  accentRed: '#ff5152',
  placeholder: '#b3b3b3',
  text: '#f5f5f5',
  listSelection: '#83BF4633'
};

const FieldStyles = css`
  height: 40px;
  border: 1px solid ${THEME.accentGreen};
  border-radius: 8px;
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  font-weight: 400;
  transition: 0.2s;
  box-sizing: border-box;
  position: relative;
  display: flex;
  align-items: center;
`;

const SharedClearButton = styled.span`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: ${THEME.placeholder};
  cursor: pointer;
  font-size: 20px;
  line-height: 1;
  z-index: 10;
  &:hover {
    color: ${THEME.accentGreen};
  }
`;

const ArrowIcon = styled.div`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  pointer-events: none;
`;

const CustomSelect = ({ label, value, options, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (selectRef.current && !selectRef.current.contains(e.target))
        setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClick);

    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleToggle = useCallback(() => setIsOpen((prev) => !prev), []);
  const handleClear = useCallback(
    (e) => {
      e.stopPropagation();
      onChange('');
    },
    [onChange]
  );
  const handleOptionClick = useCallback(
    (e) => {
      onChange(e.currentTarget.getAttribute('data-value'));
      setIsOpen(false);
    },
    [onChange]
  );

  return (
    <SelectContainer ref={selectRef}>
      <SelectHeader isActive={isOpen || value} onClick={handleToggle}>
        <span className="value-text">{value || label}</span>
        {isOpen ? (
          <ArrowIcon>
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
              <path
                d="M1 5L5 1L9 5"
                stroke={THEME.placeholder}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </ArrowIcon>
        ) : value ? (
          <SharedClearButton onClick={handleClear}>&times;</SharedClearButton>
        ) : (
          <ArrowIcon>
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
              <path
                d="M1 1L5 5L9 1"
                stroke={THEME.placeholder}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </ArrowIcon>
        )}
      </SelectHeader>
      {isOpen && (
        <OptionsList>
          {options.map((opt) => (
            <Option
              key={opt}
              data-value={opt}
              isSelected={value === opt}
              onClick={handleOptionClick}
            >
              {opt}
            </Option>
          ))}
        </OptionsList>
      )}
    </SelectContainer>
  );
};

export function SearchFilters() {
  const { setApiURL, setActivePage } = useData();
  const [name, setName] = useState('');
  const [status, setStatus] = useState('');
  const [gender, setGender] = useState('');
  const [type, setType] = useState('');
  const [species, setSpecies] = useState('');

  const onNameChange = useCallback((e) => setName(e.target.value), []);
  const onTypeChange = useCallback((e) => setType(e.target.value), []);
  const clearName = useCallback(() => setName(''), []);
  const clearType = useCallback(() => setType(''), []);

  const handleApply = useCallback(() => {
    const params = new URLSearchParams();
    if (name) params.append('name', name);
    if (status) params.append('status', status);
    if (gender) params.append('gender', gender);
    if (type) params.append('type', type);
    if (species) params.append('species', species);
    setApiURL(
      `https://rickandmortyapi.com/api/character/?${params.toString()}`
    );
    setActivePage(0);
  }, [name, status, gender, type, species, setApiURL, setActivePage]);

  const handleReset = useCallback(() => {
    setName('');
    setStatus('');
    setGender('');
    setType('');
    setSpecies('');
    window.history.pushState({}, '', window.location.pathname);
    setActivePage(0);
    setApiURL('https://rickandmortyapi.com/api/character/');
  }, [setApiURL, setActivePage]);

  return (
    <FiltersGrid>
      <CustomSelect
        label="Status"
        value={status}
        options={STATUS_OPTIONS}
        onChange={setStatus}
      />
      <CustomSelect
        label="Gender"
        value={gender}
        options={GENDER_OPTIONS}
        onChange={setGender}
      />
      <CustomSelect
        label="Species"
        value={species}
        options={SPECIES_OPTIONS}
        onChange={setSpecies}
      />

      <InputWrapper hasValue={!!name}>
        <input placeholder="Name" value={name} onChange={onNameChange} />
        {name && (
          <SharedClearButton onClick={clearName}>&times;</SharedClearButton>
        )}
      </InputWrapper>

      <InputWrapper hasValue={!!type}>
        <input placeholder="Type" value={type} onChange={onTypeChange} />
        {type && (
          <SharedClearButton onClick={clearType}>&times;</SharedClearButton>
        )}
      </InputWrapper>

      <ButtonsBlock>
        <ApplyBtn onClick={handleApply}>Apply</ApplyBtn>
        <ResetBtn onClick={handleReset}>Reset</ResetBtn>
      </ButtonsBlock>
    </FiltersGrid>
  );
}

const FiltersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 180px);
  gap: 10px;
  @media (max-width: 950px) {
    grid-template-columns: repeat(3, 150px);
  }
  @media (max-width: 530px) {
    grid-template-columns: 240px;
  }
`;

const SelectContainer = styled.div`
  position: relative;
  width: 100%;
`;

const SelectHeader = styled.div`
  ${FieldStyles}
  background: ${(p) => (p.isActive ? THEME.activeBg : THEME.mainBg)};
  padding: 0 40px 0 15px;
  cursor: pointer;
  &:hover {
    background: ${THEME.activeBg};
  }
  .value-text {
    color: ${(p) => (p.isActive ? THEME.text : THEME.placeholder)};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const InputWrapper = styled.div`
  ${FieldStyles}
  background: ${(p) => (p.hasValue ? THEME.activeBg : THEME.mainBg)};
  &:hover,
  &:focus-within {
    background: ${THEME.activeBg};
  }
  input {
    width: 100%;
    background: transparent;
    border: none;
    outline: none;
    padding: 0 40px 0 15px;
    color: ${THEME.text};
    font-family: inherit;
    font-size: inherit;
    text-overflow: ellipsis;
    &::placeholder {
      color: ${THEME.placeholder};
    }
  }
`;

const OptionsList = styled.div`
  position: absolute;
  top: 45px;
  width: 100%;
  background: #fff;
  border-radius: 8px;
  z-index: 100;
  max-height: 220px;
  overflow-y: auto;
`;

const Option = styled.div`
  padding: 8px 15px;
  min-height: 40px;
  display: flex;
  align-items: center;
  color: #333;
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  font-weight: ${(p) => (p.isSelected ? '700' : '400')};
  background: ${(p) => (p.isSelected ? THEME.listSelection : 'transparent')};
  cursor: pointer;
  white-space: normal;
  word-wrap: break-word;
  &:hover {
    background: ${THEME.listSelection};
  }
`;

const ButtonsBlock = styled.div`
  display: flex;
  gap: 10px;
  width: 100%;
  @media (max-width: 530px) {
    flex-direction: column;
  }
`;

const ApplyBtn = styled.button`
  ${FieldStyles}
  width: calc(50% - 5px);
  justify-content: center;
  background: transparent;
  color: ${THEME.accentGreen};
  @media (max-width: 530px) {
    width: 100%;
  }
  &:hover {
    background: ${THEME.accentGreen};
    color: #fff;
  }
`;

const ResetBtn = styled(ApplyBtn)`
  border-color: ${THEME.accentRed};
  color: ${THEME.accentRed};
  &:hover {
    background: ${THEME.accentRed};
  }
`;
