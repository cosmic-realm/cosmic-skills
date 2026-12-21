'use strict';
const path=require('node:path');
const {root,build,verify,sbom,temp}=require('./build');
const {validate}=require('./policy');
const [cmd,arg,...extra]=process.argv.slice(2);
try{
  if(extra.length)throw Error('unexpected arguments');
  const out=path.resolve(arg||'release-candidate');
  let result;
  if(cmd==='validate'||cmd==='plan'){if(arg)throw Error('unexpected argument');result=validate(root);}
  else if(cmd==='build')result=build(out);
  else if(cmd==='verify')result=verify(out);
  else if(cmd==='sbom'){if(arg)throw Error('unexpected argument');result={runtime:sbom(true),development:sbom(false)};}
  else if(cmd==='smoke'){
    const smoke=require('./smoke');
    if(arg)result=smoke(out);else result=temp(dir=>{const target=path.join(dir,'candidate');build(target);return smoke(target);});
  }else throw Error('expected validate, plan, build, verify, sbom or smoke; publication is disabled');
  console.log(JSON.stringify(result,null,2));
}catch(e){console.error(e.message);process.exitCode=1;}
