// Task 2: todosDone (Easy)
// Count how many todos of a user are done.
//
// - Fetch API + "/todos?userId=1".
// - Use filter to find the todos with completed equal to true.
// - Log "Done: " and the number of done todos, " of " and the total number of todos.
//
// Expected result:
// Done: 11 of 20

const API = "https://jsonplaceholder.typicode.com";

// your code

async function todosDone(){
    const response = await fetch(API + "/todos?userId=1");
    const toDo = await response.json()

    const doneToDO = toDo.filter((t) => t.completed === true);
    console.log("Done: " + doneToDO.length)
    console.log("of " + toDo.length)
}

todosDone()