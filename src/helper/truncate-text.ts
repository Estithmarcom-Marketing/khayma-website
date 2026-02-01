export default function truncateText(text: string, char: number){
  if(text.length <= char) return text
  return text.slice(0, char) + "..."
}
