const response = {
                data: {
                    id: 1,
                    title: "Destructuring in JavaScript",
                    author: {
                        name: "Dev",
                        email: "Dev@gmail.com",
                    },
                },
            };

let {data} = response;
console.log(`Title ${data.title}`);
console.log(`Author ${data.author}`);

let {name,email} = response.data.author;

console.log(`NameAuthor ${name}`);
console.log(`EmailAuthor ${email}`);
