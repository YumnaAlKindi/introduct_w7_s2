// Task 7: commentsOfPost (Medium)
// Load a nested address and read the data.
//
// - Fetch API + "/posts/1/comments". This address gives the comments of post 1.
// - Log the number of comments.
// - Log the email of the first comment.
//
// Expected result:
// 5
// Eliseo@gardner.biz

const API = "https://jsonplaceholder.typicode.com";

// your code

async function commentsOfPosts(){
    const response = await fetch(API + "/posts/1/comments")
    const data = await response.json()

    console.log(data.length)
    console.log(data[0].email)
}
commentsOfPosts()