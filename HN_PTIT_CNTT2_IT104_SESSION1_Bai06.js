let createUser = (nameUser,age,role) => {

    let user = {
    name: nameUser,
    age: age || 18,
    role: role || "user"
}
    console.log(user);
}
createUser("DEV");
