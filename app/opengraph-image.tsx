import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Sakib Ziad | AI Product Manager'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export default function Image() {
  return new ImageResponse(
    <div style={{display:'flex',flexDirection:'column',justifyContent:'space-between',width:'100%',height:'100%',background:'#f7f4ed',color:'#163f35',padding:68}}>
      <div style={{display:'flex',justifyContent:'space-between',fontSize:32,borderBottom:'2px solid #9daea8',paddingBottom:26}}>
        <span>Sakib Ziad.</span><span>AI Product Manager</span>
      </div>
      <div style={{fontSize:86,letterSpacing:-4,lineHeight:1.06,maxWidth:980}}>I design AI tools for the work that happens after a sale.</div>
      <div style={{fontSize:29}}>sakibziad.my</div>
    </div>,size)
}
