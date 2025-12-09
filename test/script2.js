const users = {
  fullname: "Reksmey",
  age: 25,
  major: "IT",
  position: "Manager",
  specialized: [
    "Web Design",
    "iOS App Development",
    "Spring Framework",
    "DevOps",
    "Managment & Leadership",
    "Project Mentor",
  ],
  remark: "R & D Department",
  status: true,
};
console.log(users);
const jsonString = JSON.stringify(users);
console.log(jsonString);
console.log(JSON.parse(jsonString));

async function fetchApis() {
  try {
    const response = await fetch("https://api.escuelajs.co/api/v1/products");
    if (!response) {
      throw new Error("Failed to fetch product.");
    }
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
fetchApis();
