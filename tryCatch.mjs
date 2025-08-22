import { central, db1, db2, db3, vault } from "./databases.mjs";

async function getUserData(id) {
  const dbs = {
    db1: db1,
    db2: db2,
    db3: db3
  };

   return   central(id)
  .then(dbValue=>
    dbs(dbValue)(id).then((basicInfo) => ({dbValue, basicInfo}))
   ) .then(({dbValue,basicInfo})=>vault(id).then((personalInfo)=>({id,...basicInfo,...personalInfo}))
)
   .catch ((err)=> console.error(`Error -${err.message}`))


   
}

getUserData(5).then((res)=>console.log(res));