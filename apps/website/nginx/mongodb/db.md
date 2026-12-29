db.createUser({user: "MukeshROMINGO",pwd: "<PASSWORD>",roles: [{ role: "userAdminAnyDatabase", db: "romingo-db" }],});

use romingo-db
db.createUser({ user: "MukeshROMINGO", pwd: "<PASSWORD>", roles: [ { role: "readWrite", db: "romingo-db" } ]})

mongosh -u MukeshFCT -p '<PASSWORD>' --authenticationDatabase fctrips-db

mongosh -u MukeshFCTRIPS -p '<PASSWORD>' --authenticationDatabase admin

MukeshFCTRIPS
<PASSWORD>
roles: [ { role: 'root', db: 'admin' } ],

mongodb://MukeshROMINGO:<PASSWORD>@localhost:27018/romingo-db/?authSource=romingo-db
