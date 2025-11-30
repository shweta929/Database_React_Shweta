npm init -y

npm i express

----------------------------------
use cdac2025;
db;
show collections;
db.createCollection("users");
db.users.insert([
    {"name" : "john" , "email" : "john@gmail.com" , "password" : 1234},
    {"name" : "smith" , "email" : "smith@gmail.com" , "password" : 1235},
    {"name" : "mark" , "email" : "mark@gmail.com" , "password" : 4567},
    {"name" : "bark" , "email" : "bark@gmail.com" , "password" : 1456}
]);
db.users.find().pretty();
db.users.find({
    "name" : "mark"
}).pretty();

db.users.find({
    "password" : {$gt : 1234}
}).pretty();

db.users.update({
    "name" : "bark"
},{
    "name" : "max" , "password" : 9987
});

db.users.remove({
    "name" : "max"
});

npm install mongoose

npm start