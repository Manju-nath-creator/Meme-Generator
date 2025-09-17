import styled from 'styled-components'

export const MemeContainer = styled.div`
  padding: 20px;
  max-width: 600px;
  margin: auto;
`

export const Heading = styled.h1`
  font-size: 32px;
  text-align: center;
  margin-bottom: 20px;
`

export const MemeForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export const Label = styled.label`
  font-size: 14px;
  margin-bottom: 4px;
`

export const Input = styled.input`
  padding: 8px;
  font-size: 14px;
`

export const Select = styled.select`
  padding: 8px;
  font-size: 14px;
`

export const Button = styled.button`
  padding: 10px;
  background-color: #007bff;
  color: white;
  border: none;
  cursor: pointer;
`

export const MemeDisplay = styled.div`
  margin-top: 20px;
  width: 100%;
  height: 400px;
  background-image: url(${props => props.bgImage});
  background-size: cover;
  background-position: center;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`

export const MemeText = styled.p`
  font-size: ${props => props.fontSize}px;
  font-weight: bold;
  color: white;
  text-align: center;
  text-shadow: 2px 2px 4px black;
  padding: 10px;
  ${props =>
    props.position === 'top'
      ? 'align-self: flex-start;'
      : 'align-self: flex-end;'}
`
