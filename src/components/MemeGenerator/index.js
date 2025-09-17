import {useState} from 'react'
import {
  MemeContainer,
  MemeForm,
  Input,
  Select,
  Button,
  MemeDisplay,
  MemeText,
  Label,
  Heading,
} from './styledComponents'

export const fontSizesOptionsList = [
  { optionId: '8', displayText: '8' },
  { optionId: '12', displayText: '12' },
  { optionId: '16', displayText: '16' },
  { optionId: '20', displayText: '20' },
  { optionId: '24', displayText: '24' },
  { optionId: '28', displayText: '28' },
  { optionId: '32', displayText: '32' },
];


const MemeGenerator = () => {
  const [imageUrl, setImageUrl] = useState('')
  const [topText, setTopText] = useState('')
  const [bottomText, setBottomText] = useState('')
  const [fontSize, setFontSize] = useState(fontSizesOptionsList[0].optionId)
  const [memeData, setMemeData] = useState(null)

  const handleSubmit = event => {
    event.preventDefault()
    if (imageUrl && topText && bottomText && fontSize) {
      setMemeData({imageUrl, topText, bottomText, fontSize})
    }
  }

  return (
    <MemeContainer>
      <Heading>Meme Generator</Heading>
      <MemeForm onSubmit={handleSubmit}>
        <Label htmlFor="imageUrl">Image URL</Label>
        <Input
          id="imageUrl"
          type="text"
          value={imageUrl}
          onChange={e => setImageUrl(e.target.value)}
        />

        <Label htmlFor="topText">Top Text</Label>
        <Input
          id="topText"
          type="text"
          value={topText}
          onChange={e => setTopText(e.target.value)}
        />

        <Label htmlFor="bottomText">Bottom Text</Label>
        <Input
          id="bottomText"
          type="text"
          value={bottomText}
          onChange={e => setBottomText(e.target.value)}
        />

        <Label htmlFor="fontSize">Font Size</Label>
        <Select
          id="fontSize"
          value={fontSize}
          onChange={e => setFontSize(e.target.value)}
        >
          {fontSizesOptionsList.map(option => (
            <option key={option.optionId} value={option.optionId}>
              {option.displayText}
            </option>
          ))}
        </Select>

        <Button type="submit">Generate</Button>
      </MemeForm>

      {memeData && (
        <MemeDisplay data-testid="meme" bgImage={memeData.imageUrl}>
          <MemeText fontSize={memeData.fontSize} position="top">
            {memeData.topText}
          </MemeText>
          <MemeText fontSize={memeData.fontSize} position="bottom">
            {memeData.bottomText}
          </MemeText>
        </MemeDisplay>
      )}
    </MemeContainer>
  )
}

export default MemeGenerator
