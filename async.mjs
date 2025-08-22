// Importing database functions. DO NOT MODIFY THIS LINE.
import { central, db1, db2, db3, vault } from "./databases.mjs";

async function getUserData(id) {
  const dbs = {
    db1: db1,
    db2: db2,
    db3: db3
  };



try{
  if(isNaN(id) || id==undefined) throw new Error(`incorrect ID Input`);

    const centralReturn = await central(id);

  const basicInfo = await dbs[centralReturn](id);

     const secureInfo = await vault(id);

  return{id, ...basicInfo, ...secureInfo};


}catch (err){
  console.error(`Error - ${err.message}`)
}

}

// getUserData(2);

getUserData(2).then((res)=>console.log(res));

(async function(){

    let res = await getUserData(3)

    console.log(res);

})()






// async function getUserData(id) {

//   const dbs = {

//     db1: db1,

//     db2: db2,

//     db3: db3,

//   };

 

//   try {

//     if (isNaN(id) || id == undefined) throw new Error(`Incorrect ID Input`);
//     const centralReturn = await central(id);

//     const basicInfo = await dbs[centralReturn](id);

//     const secureInfo = await vault(id);

//     return { id, ...basicInfo, ...secureInfo };

//   } catch (err) {

//     console.error(` Error - ${err.message}`);

//     process.exit(1);

//   }

// }



































// export async function getUserData(id) {
//   // Step 1: validate ID
//   if (typeof id !== "number") {
//     return Promise.reject(new Error("Invalid Input -- Not a Number"));
//   }
//   if (id < 1 || id > 10) {
//     return Promise.reject(new Error(`Invalid user id: ${id}`));
//   }

//   const dbs = { db1, db2, db3 };

//   try {
//     // Step 2: which DB stores this user?
//     const dbName = await central(id);
//     const fetchFn = dbs[dbName];
//     if (!fetchFn) {
//       return Promise.reject(new Error(`Unknown database: ${dbName}`));
//     }

//     // Step 3: fetch basic info
//     let basicInfo;
//     try {
//       basicInfo = await fetchFn(id);
//     } catch {
//       return Promise.reject(new Error(`${dbName} failed`));
//     }

//     // Step 4: fetch extra info from vault
//     const extraInfo = await vault(id);

//     // Step 5: combine into the final object
//     return {
//       id,
//       name: extraInfo.name,
//       username: basicInfo.username,
//       email: extraInfo.email,
//       address: extraInfo.address,
//       phone: extraInfo.phone,
//       website: basicInfo.website,
//       company: basicInfo.company
//     };
//   } catch (err) {
//     return Promise.reject(err);
//   }
// }