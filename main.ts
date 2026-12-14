import{readdirSync as R,readFileSync as F,writeFileSync as W}from'fs'
let i=process.env.MAKEFUN_INPUT_DIR||'/input',o=process.env.MAKEFUN_OUTPUT_DIR||'/output',f=R(i)[0]
W(o+'/'+f.replace(/in$/,'out'),F(i+'/'+f,'utf8').split('\n').slice(1).filter(x=>x).map(s=>s.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n'))
