function createUser(name, age = 18, role = "user") {
  return {
    name: name,
    age: age,
    role: role,
  };
}

const user1 = createUser("Alice", 25, "admin");
const user2 = createUser("Bob"); 

console.log(user1); 
console.log(user2); 