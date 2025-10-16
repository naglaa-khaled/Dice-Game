import styled from "styled-components";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  isOutline?: boolean;
}
const Button = ({ text, isOutline=false, ...rest }: ButtonProps) => {
  return isOutline ? (
    <OutlineButton {...rest}>{text}</OutlineButton>
  ) : (
    <ButtonStyle {...rest}>{text}</ButtonStyle>
  );
};

export default Button;
const ButtonStyle = styled.button`
  min-width: 220px;
  color: white;
  border-radius: 5px;
  padding: 10px 18px;
  background-color: black;
  border: none;
  cursor: pointer;
  border: 1px solid transparent;
  transition: 0.4s background ease;

  &:hover {
    background-color: white;
    border: 1px solid black;
    color: black;
    transition: 0.3s background ease;
  }
`;
const OutlineButton = styled(ButtonStyle)`
  color: black;
  background-color: white;
  border: 1px solid black;
  &:hover {
    background-color: black;
    border: 1px solid transparent;
    color: white;
    transition: 0.3s background ease;
  }
`;
