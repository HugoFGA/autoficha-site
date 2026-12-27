"""Create the silent, illustrative AutoFicha website demonstration."""
from pathlib import Path
import math
import subprocess
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
WIDTH, HEIGHT, FPS, SECONDS = 540, 960, 24, 20
FONT = '/System/Library/Fonts/Supplemental/Arial.ttf'
BOLD = '/System/Library/Fonts/Supplemental/Arial Bold.ttf'
fonts = {(size, bold): ImageFont.truetype(BOLD if bold else FONT, size) for size in (15,17,19,21,23,26,29,32,35,43) for bold in (False,True)}
icon = Image.open(ROOT / 'assets/icon.png').convert('RGBA').resize((43,43))

def text(draw, xy, value, size=21, fill='#173d33', bold=False):
    draw.text(xy, value, font=fonts[size,bold], fill=fill, stroke_width=0)

def card(draw, rect, fill='#ffffff', outline='#d9e7da', radius=18):
    draw.rounded_rectangle(rect, radius=radius, fill=fill, outline=outline, width=2)

def scene_frame(scene, phase):
    img=Image.new('RGB',(WIDTH,HEIGHT),'#eaf2e8'); d=ImageDraw.Draw(img)
    d.rounded_rectangle((8,8,532,952),radius=42,fill='#f7faf5',outline='#1c4035',width=7)
    d.rounded_rectangle((14,14,526,102),radius=37,fill='#153c31')
    d.rectangle((14,65,526,101),fill='#153c31')
    img.paste(icon,(35,38),icon)
    text(d,(88,43),'AutoFicha',29,'#ffffff',True)
    text(d,(368,48),'SIMULAÇÃO',15,'#c4e895',True)
    d.ellipse((471,46,477,52),fill='#d8e9df');d.ellipse((483,46,489,52),fill='#d8e9df');d.ellipse((495,46,501,52),fill='#d8e9df')
    tabs=[('Tracker Uber',24,175),('BYD Família',183,344),('Bugre',352,506)]
    for i,(label,x,x2) in enumerate(tabs):
        card(d,(x,122,x2,168), '#bee858' if i==(1 if scene==1 else 2 if scene==3 else 0) else '#edf4ed', '#bfd6be', 14)
        text(d,(x+10,135),label,17,'#173d33',True)
    if scene==0:
        text(d,(32,198),'Seu veículo em dia',29,bold=True)
        text(d,(32,242),'Tudo o que importa em um só lugar.',19,'#638276')
        card(d,(28,290,512,399)); text(d,(48,309),'Óleo do motor',23,bold=True);text(d,(48,349),'5W-30  •  próxima: 08/2027',19,'#536d62')
        card(d,(28,418,512,527)); text(d,(48,437),'KM atual',23,bold=True);text(d,(48,477),'42.500 km',26,'#286c52',True)
        card(d,(28,546,512,655));text(d,(48,565),'OBDII',23,bold=True);text(d,(48,605),'Conecte e acompanhe sensores',19,'#536d62')
        card(d,(28,674,512,783),'#eff7df','#d1e4b5');text(d,(48,694),'Motorista Profissional',23,bold=True);text(d,(48,735),'Calcule se a corrida vale a pena',19,'#536d62')
    elif scene==1:
        text(d,(32,198),'OBDII conectado',29,bold=True)
        text(d,(32,242),'BYD Família  •  ELM327',19,'#638276')
        connected=phase>=1.1
        card(d,(28,292,512,398),'#e6f5df','#badbb6');d.ellipse((49,320,67,338),fill='#44a95d' if connected else '#dda73c');text(d,(80,309),'Adaptador conectado' if connected else 'Conectando...',23,'#216340',True);text(d,(80,350),'Sensores em tempo real' if connected else 'Buscando sensores compatíveis',19,'#668575')
        for i,(name,value) in enumerate([('Tensão do módulo','13,8 V'),('Acelerador','12 %'),('Temperatura ambiente','26 °C')]):
            y=418+i*103;card(d,(28,y,512,y+88));text(d,(46,y+27),name,19);text(d,(356,y+27),value if phase>=1.3+i*.25 else '—',21,'#286c52',True)
        text(d,(34,766),'Disponibilidade varia por veículo.',17,'#768d7f')
    elif scene==2:
        text(d,(32,198),'Motorista Profissional',29,bold=True)
        text(d,(32,242),'Análise de uma oferta de corrida',19,'#638276')
        card(d,(28,290,512,532));text(d,(49,312),'Oferta de corrida',23,bold=True);text(d,(49,354),'R$ 32,40',43,'#173d33',True);text(d,(49,417),'Distância total   12 km',21,'#536d62');text(d,(49,458),'Tempo total       28 min',21,'#536d62')
        if phase>=.85:
            # Reveal the analysis banner as an overlay, as it appears during use.
            banner=Image.new('RGBA',(WIDTH,HEIGHT));bd=ImageDraw.Draw(banner)
            card(bd,(28,554,512,744),'#d5f19c','#9fc963');text(bd,(48,573),'●   CORRIDA INTERESSANTE',21,'#234e24',True);text(bd,(49,619),'R$ 2,70/km    •    R$ 69,43/h',23,'#173d33',True);text(bd,(49,671),'Combustível estimado: R$ 7,20',19,'#365d3c')
            for x,color in ((450,'#e3aa9a'),(470,'#ead184'),(490,'#36934e')):bd.ellipse((x-6,578,x+6,590),fill=color)
            shift=max(0,int((1-min(1,(phase-.85)/.5))*45));img=Image.alpha_composite(img.convert('RGBA'),Image.new('RGBA',img.size)).convert('RGBA');img.alpha_composite(banner,(0,shift));img=img.convert('RGB');d=ImageDraw.Draw(img)
        text(d,(34,769),'A decisão de aceitar é do motorista.',17,'#768d7f')
    else:
        text(d,(32,198),'Alertas de manutenção',29,bold=True)
        text(d,(32,242),'Bugre  •  seus cuidados em dia',19,'#638276')
        card(d,(28,295,512,507),'#fff4dc','#e8cb7f');text(d,(49,315),'!   TROCA DE ÓLEO',26,'#805519',True);text(d,(49,363),'Prazo de manutenção atingido',21,'#705637');text(d,(49,401),'Última troca: 10/06/2026',19,'#705637');text(d,(49,441),'Próxima: 10/12/2026',19,'#705637')
        card(d,(28,530,512,616));text(d,(49,559),'Prorrogar por 1 dia',21,'#6c5420',True)
        card(d,(28,634,512,720),'#c8eb86','#9fc963');text(d,(200,663),'Realizado',21,'#234e24',True)
        text(d,(34,762),'Registre o serviço e preserve o histórico.',17,'#768d7f')
    d.rounded_rectangle((207,888,333,895),radius=4,fill='#b1c4b5')
    # A touch indicator animates near the end of each step.
    touch=phase-3.6
    if 0<=touch<.85:
        alpha=int(190*(1-touch/.85));overlay=Image.new('RGBA',img.size);od=ImageDraw.Draw(overlay)
        x,y=[(275,145),(420,145),(430,145),(235,676)][scene];r=12+int(touch*30)
        od.ellipse((x-r,y-r,x+r,y+r),outline=(55,111,65,alpha),width=5)
        od.ellipse((x-7,y-7,x+7,y+7),fill=(55,111,65,alpha//2));img=Image.alpha_composite(img.convert('RGBA'),overlay).convert('RGB')
    return img

def frame(number):
    t=number/FPS
    scene=min(3,int(t//5));phase=t%5
    current=scene_frame(scene,phase)
    if phase<.45:
        previous=scene_frame((scene-1)%4,4.9)
        mix=phase/.45
        return Image.blend(previous,current,mix*mix*(3-2*mix))
    return current

def main():
    output=ROOT/'assets/autoficha-demo.mp4'
    cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{WIDTH}x{HEIGHT}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-preset','medium','-crf','25','-pix_fmt','yuv420p','-movflags','+faststart',str(output)]
    process=subprocess.Popen(cmd,stdin=subprocess.PIPE)
    for i in range(FPS*SECONDS):
        image=frame(i)
        if i==FPS:image.save(ROOT/'assets/autoficha-demo-poster.jpg',quality=88,optimize=True)
        process.stdin.write(image.tobytes())
    process.stdin.close()
    if process.wait():raise RuntimeError('Video encoding failed')
    print(output,output.stat().st_size)

if __name__=='__main__':main()
