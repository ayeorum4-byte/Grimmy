import os,zipfile
S='/home/claude/v4/'
head=open(S+'out_head.html',encoding='utf8').read()
body=open(S+'out_body.html',encoding='utf8').read()
js=open(S+'out.js',encoding='utf8').read()
lib=open(S+'src/astronomy.min.js',encoding='utf8').read()
html=head+body+'\n<script>\n'+lib+'\n</script>\n<script>\n'+js+'\n</script>\n</body>\n</html>\n'
html=html.replace('lua, tarô, calendário, biblioteca, receitas, rituais, estoque e diário.','lua, tarô, baralho cigano, deusas, roda do ano, numerologia, calendário, biblioteca, receitas, rituais, estoque e diário.')
os.makedirs(S+'dist/netlify',exist_ok=True)
open(S+'dist/index.html','w',encoding='utf8').write(html)
open(S+'dist/netlify/index.html','w',encoding='utf8').write(html)
with zipfile.ZipFile(S+'dist/grimorio-netlify.zip','w',zipfile.ZIP_DEFLATED) as z: z.write(S+'dist/netlify/index.html','index.html')
print(len(html))
