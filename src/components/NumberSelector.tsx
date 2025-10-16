import styled from "styled-components";
interface IProps {
  selectedNumber: number | null;
  setSelectedNumber: (value: number) => void;
  error: string;
  setError: (error:string) => void;
}

const NumberSelector = ({
  selectedNumber,
  setSelectedNumber,
  error,
  setError,
}: IProps) => {
  const Numbers = [1, 2, 3, 4, 5, 6];


  const numberSelectHandler = (value:number) => {
    setSelectedNumber(value);
    setError("")
  }
  return (
    <NumberSelectorContainer>
      <p className="error">{error}</p>
      <div className="flex">
        {Numbers.map((value, i) => (
          <Box
            $isSelected={value === selectedNumber}
            key={i}
            onClick={()=>numberSelectHandler(value)}
          >
            {value}
          </Box>
        ))}
      </div>
      <p>Select Number</p>
    </NumberSelectorContainer>
  );
};

export default NumberSelector;
const Box = styled.div<{ $isSelected: boolean }>`
  width: 72px;
  height: 72px;
  border: 1px solid black;
  font-weight: 700;
  font-size: 24px;
  display: grid;
  place-items: center;
  background-color: ${(props) => (props.$isSelected ? "black" : "white")};
  color: ${(props) => (!props.$isSelected ? "black" : "white")};
  margin: 15px 0;
`;
const NumberSelectorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  .flex {
    display: flex;
    gap: 24px;
  }
  p {
    font-weight: 700;
    font-size: 24px;
  }
  .error {
    font-weight: 400;
    font-size: 24px;
    color: #ff0c0c;
  }
`;
